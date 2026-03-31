import Product from "../models/product.model.js";
import { redis } from "../lib/redis.js";
import cloudinary from "../lib/cloudinary.js";

const updateFeaturedProductsCache = async () => {
  try {
    const featuredProducts = await Product.find({ isFeatured: true })
      .limit(10)
      .lean();
    await redis.set("featuredProducts", JSON.stringify(featuredProducts));
  } catch (error) {
    console.error("Error updating featured products cache:", error);
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error fetching products", error });
  }
};

export const createProduct = async (req, res) => {
  try {
    const { name, description, price, category, imageUrl, stock } = req.body;

    if (
      !name ||
      !description ||
      price == null ||
      !category ||
      !imageUrl ||
      stock == null
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    let cloudinary_response = await cloudinary.uploader.upload(imageUrl, {
      folder: "products",
    });

    const newProduct = new Product({
      name,
      description,
      price,
      category,
      imageUrl: cloudinary_response.secure_url || "",
      stock,
    });

    try {
      const savedProduct = await newProduct.save();
      res
        .status(201)
        .json({ message: "product created successfully", savedProduct });
    } catch (error) {
      res.status(500).json({ message: "Error creating product", error });
    }
  } catch (error) {
    res.status(500).json({ message: "server error", error });
    console.log(error);
  }
};

export const getFeaturedProducts = async (req, res) => {
  try {
    let featuredProducts = await redis.get("featuredProducts");
    if (featuredProducts) {
      console.log("Serving featured products from cache");
      return res.json(JSON.parse(featuredProducts));
    }
    featuredProducts = await Product.find({ isFeatured: true })
      .limit(10)
      .lean();

    if (!featuredProducts || featuredProducts.length === 0) {
      return res.status(404).json({ message: "No featured products found" });
    }
    await redis.set(
      "featuredProducts",
      JSON.stringify(featuredProducts),
      "EX",
      3600
    );
    res.json(featuredProducts);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching featured products", error });
  }
};

export const deleteProduct = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    // remove the product image from cloudinary
    if (product.imageUrl) {
      try {
        const publicId = product.imageUrl
          .split("/")
          .slice(-2)
          .join("/")
          .split(".")[0];
        await cloudinary.uploader.destroy(publicId);
      } catch (error) {
        throw new Error(
          "Error deleting product image from cloudinary: " + error.message
        );
      }
    }

    // remove the product from the database
    await Product.findByIdAndDelete(id);

    res.json({ message: "Product and associated image deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error });
  }
};

export const getRecommendedProducts = async (req, res) => {
  try {
    const products = await Product.aggregate([
      { $sample: { size: 4 } },
      { $project: { _id: 1, name: 1, price: 1, imageUrl: 1, description: 1 } },
    ]);
    res.json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching recommended products", error });
  }
};

export const getProductsByCategory = async (req, res) => {
  const { category } = req.params;
  try {
    const products = await Product.find({ category }).lean();
    if (!products || products.length === 0) {
      return res
        .status(404)
        .json({ message: "No products found for this category" });
    }
    res.json(products);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching products by category", error });
  }
};

export const updateFeaturedStatus = async (req, res) => {
  const { id } = req.params;
  try {
    const product = await Product.findById(id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    product.isFeatured = !product.isFeatured;
    const updatedProduct = await product.save();
    await updateFeaturedProductsCache();
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: "Error updating featured status", error });
  }
};

// export const getProductById = (req, res) => {
//   const { id } = req.params;
//   res.send(`Get product with ID: ${id}`);
// };

// export const updateProduct = (req, res) => {
//   const { id } = req.params;
//   const { name, price } = req.body;
//   res.send(
//     `Update product with ID: ${id}, new name: ${name}, new price: ${price}`
//   );
// };
