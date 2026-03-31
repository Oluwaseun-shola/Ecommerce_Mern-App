import Product from "../models/product.model.js";

export const addToCart = async (req, res) => {
  try {
    const { productId } = req.body;
    const user = req.user;

    const existingItem = user.cartItems.find(
      (item) => item.productId.toString() === productId
    );

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      user.cartItems.push({ productId });
    }

    await user.save();

    res.json({ message: "Product added to cart successfully" });
  } catch (error) {
    console.error("Error adding to cart:", error);
    res
      .status(500)
      .json({ message: "Failed to add product to cart", error: error.message });
  }
};

export const removeAllFromCart = async (req, res) => {
  try {
    const productId = req.body?.productId;
    const user = req.user;

    if (productId) {
      user.cartItems = user.cartItems.filter(
        (item) => item.productId.toString() !== productId
      );
    } else {
      user.cartItems = [];
    }
    await user.save();
    res.json({ message: "Product(s) removed from cart successfully" });
  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({
      message: "Failed to remove product(s) from cart",
      error: error.message,
    });
  }
};

export const updateQuantity = async (req, res) => {
  try {
    const { id: productId } = req.params;
    const { quantity } = req.body;
    const user = req.user;

    const existingItem = user.cartItems.find(
      (item) => item.productId.toString() === productId.toString()
    );

    if (existingItem) {
      if (quantity == 0) {
        user.cartItems = user.cartItems.filter(
          (item) => item.productId.toString() !== productId
        );
      } else {
        existingItem.quantity = quantity;
      }
      await user.save();
      res.json({
        message: "Cart updated successfully",
        cartItems: user.cartItems,
      });
    } else {
      res.status(404).json({ message: "Product not found in cart" });
    }
  } catch (error) {
    console.error("Error updating cart:", error);
    res
      .status(500)
      .json({ message: "Failed to update cart", error: error.message });
  }
};

export const getCartProducts = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Extract product IDs
    const productIds = req.user.cartItems.map((item) => item.productId);

    // Get matching products
    const products = await Product.find({
      _id: { $in: productIds },
    });

    // Attach quantity to each product
    const cartProducts = products.map((product) => {
      const cartItem = req.user.cartItems.find(
        (item) => item.productId.toString() === product._id.toString()
      );

      return {
        ...product.toJSON(),
        quantity: cartItem ? cartItem.quantity : 0,
      };
    });

    // ✅ SEND RESPONSE
    res.status(200).json({
      cartItems: cartProducts,
    });
  } catch (error) {
    console.error("Error fetching cart products:", error);
    res.status(500).json({
      message: "Failed to fetch cart products",
      error: error.message,
    });
  }
};
