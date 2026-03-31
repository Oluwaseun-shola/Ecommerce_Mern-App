import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

const EmptyCart = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center h-full text-center p-6 w-full"
    >
      <ShoppingCart size={108} className="text-gray-400 mb-4" />
      <h2 className="text-2xl font-semibold mb-2">Your Cart is Empty</h2>
      <p className="text-gray-400 mb-6">
        Looks like you haven't added anything to your cart yet.
      </p>
      <a href="/">
        <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md transition duration-300 ease-in-out cursor-pointer">
          Shop Now
        </button>
      </a>
    </motion.div>
  );
};

export default EmptyCart;
