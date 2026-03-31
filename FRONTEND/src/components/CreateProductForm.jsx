import React, { useState } from "react";
import { motion } from "framer-motion";
import { PlusCircle, Upload, Loader } from "lucide-react";
import { useProductStore } from "../stores/useProduct.Store";

const categories = [
  "jeans",
  "bags",
  "glasses",
  "jackets",
  "shoes",
  "suits",
  "t-shirts",
];

const CreateProductForm = () => {
  const { loading, createProduct } = useProductStore();

  const [newProduct, setNewProducts] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
    imageUrl: null,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createProduct(newProduct);
    setNewProducts({
      name: "",
      description: "",
      price: "",
      category: "",
      stock: "",
      imageUrl: null,
    });
  };

  const handleChangeImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      // convrt to b64 file
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProducts({ ...newProduct, imageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div
      className="bg-gray-800 shadow-lg rounded-lg p-8 my-8 max-w-xl mx-auto"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="text-2xl font-semibold mb-6 text-emerald-300">
        Create New Product
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-300"
          >
            Product Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-focus:outline-none focus-ring-2 focus:ring-emerald-500 focus:boorder-emerald-500"
            placeholder="eg: Nike Jordan 4"
            value={newProduct.name}
            onChange={(e) =>
              setNewProducts({ ...newProduct, name: e.target.value })
            }
          />
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-300"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="comfy sneakers"
            required
            className="mt-2 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-focus:outline-none focus-ring-2 focus:ring-emerald-500 focus:boorder-emerald-500"
            value={newProduct.description}
            onChange={(e) =>
              setNewProducts({ ...newProduct, description: e.target.value })
            }
          />
        </div>

        <div>
          <label
            htmlFor="price"
            className="block text-sm font-medium text-gray-300"
          >
            Price
          </label>
          <input
            type="number"
            id="price"
            name="price"
            placeholder="20.00"
            step={0.01}
            required
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-focus:outline-none focus-ring-2 focus:ring-emerald-500 focus:boorder-emerald-500"
            value={newProduct.price}
            onChange={(e) =>
              setNewProducts({ ...newProduct, price: e.target.value })
            }
          />
        </div>

        <div>
          <label
            htmlFor="stcok"
            className="block text-sm font-medium text-gray-300"
          >
            Stock
          </label>
          <input
            type="number"
            id="stock"
            name="stock"
            placeholder="20"
            step={1}
            required
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-focus:outline-none focus-ring-2 focus:ring-emerald-500 focus:boorder-emerald-500"
            value={newProduct.stock}
            onChange={(e) =>
              setNewProducts({ ...newProduct, stock: e.target.value })
            }
          />
        </div>

        <div>
          <label
            htmlFor="category"
            className="block text-sm font-medium text-gray-300"
          >
            Category
          </label>
          <select
            id="category"
            name="category"
            required
            className="mt-1 block w-full bg-gray-700 border border-gray-600 rounded-md shadow-sm py-2 px-3 text-focus:outline-none focus-ring-2 focus:ring-emerald-500 focus:boorder-emerald-500"
            placeholder="eg: shoes"
            value={newProduct.category}
            onChange={(e) =>
              setNewProducts({ ...newProduct, category: e.target.value })
            }
          >
            <option value="select a category">Select a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center">
          <input
            type="file"
            name="image"
            id="image"
            onChange={(e) => handleChangeImage(e)}
            className="sr-only"
            accept="image/*"
          />
          <label
            htmlFor="image"
            className="cursor-pointer bg-gray-700 py-2 px-3 border border-gray-600 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-300 hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset focus:ring-emerald-500"
          >
            <Upload className="h-5 w-5 inline-block mr-2" />
            Upload Image
          </label>
          {newProduct.imageUrl && (
            <span className="ml-3 text-sm text-gray-400">image uploaded</span>
          )}
        </div>

        <button
          type="submit"
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader
                className="mr-2 h-5 w-5 animate-spin"
                aria-hidden="true"
              />
              Loading...
            </>
          ) : (
            <>
              <PlusCircle className="mr-2 h-5 w-5" />
              Create Product
            </>
          )}
        </button>
      </form>
    </motion.div>
  );
};

export default CreateProductForm;
