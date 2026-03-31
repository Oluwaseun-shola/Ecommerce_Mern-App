import React from "react";
import { useCartStore } from "../stores/useCartStores.js";
import { motion } from "framer-motion";
import { Minus, Plus, Trash } from "lucide-react";

const CartItem = ({ item }) => {
  const { updateItemQuantity, removeItemFromCart } = useCartStore();
  return (
    <div className="rounded-lg border p-4 shadow-sm border-gray-700 bg-gray-900 md:p-6">
      <div className="space-y-4 md:flex md:items-center md:justify-between md:gap-6 md:space-y-0 ">
        <div className="shrink-0 md:order-1">
          <img
            src={item.imageUrl}
            alt={item.name}
            className="h-20 md:h-32 w-20 md:w-32 rounded object-cover"
          />
        </div>
        <label className="sr-only">Choose Quantity:</label>
        <div className="flex items-center justify-between md:order-3 md:justify-end">
          <button
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gray-400 text-gray-400 transition hover:bg-gray-700 hover:text-white cursor-pointer"
            onClick={() => updateItemQuantity(item._id, item.quantity - 1)}
          >
            <Minus className="text-gray-400" />
          </button>
          <span className="mx-2 text-sm font-medium">{item.quantity}</span>
          <button
            className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gray-400 text-gray-400 transition hover:bg-gray-700 hover:text-white cursor-pointer"
            onClick={() => updateItemQuantity(item._id, item.quantity + 1)}
          >
            <Plus />
          </button>
        </div>
        <div className="text-end md:order-4 md:w-32">
          <p className="text-base font-bold text-emerald-400">
            &#8358;{item.price}
          </p>
        </div>

        <div className="w-full min-w-0 flex-1 space-y-4 md:order-2 md:max-w-md ">
          <p className="text-base font-medium hover:text-emerald-400 hover:underline">
            {item.name}
          </p>
          <p className="text-sm text-gray-400">{item.description}</p>
          <Trash onClick={() => removeItemFromCart(item._id)} size={18} className="text-red-700 cursor-pointer rounded hover:bg-gray-700"/>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
