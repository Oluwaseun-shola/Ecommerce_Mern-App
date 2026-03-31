import { ShoppingCart } from "lucide-react";
import { useUserStore } from "../stores/useUserStore";
import { useCartStore } from "../stores/useCartStores";
import { toast } from "react-hot-toast";
import React from "react";

const ProductCard = ({ product }) => {
  const { user } = useUserStore();
  const { addItemToCart } = useCartStore();

  const handleAddToCart = async () => {
    // Check if user is logged in
    if (!user) {
      toast.error("Please log in to add this product to your cart.", {
        id: "cart-error",
      });
      return;
    }
    // Add product to cart
    await addItemToCart(product);
  };

  return (
    <div className="flex flex-col w-64 overflow-hidden rounded-lg border border-gray-700 shadow-md ">
      {/* Image */}
      <div className="relative h-40 w-full overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Details */}
      <div className="px-4 py-3">
        <h5 className="text-base font-semibold text-white truncate">
          {product.name}
        </h5>

        <div className="mt-2 mb-3">
          <span className="font-bold text-emerald-600 text-lg">
            ${product.price}
          </span>
        </div>

        <button
          className="flex w-full items-center justify-center rounded-md bg-emerald-600 py-2 text-sm font-medium text-white hover:bg-emerald-700 transition cursor-pointer"
          onClick={handleAddToCart}
        >
          <ShoppingCart size={18} className="mr-2" />
          Add
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
