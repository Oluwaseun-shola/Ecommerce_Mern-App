import React, { useEffect } from "react";
import { useProductStore } from "../stores/useProduct.Store";
import ProductCard from "./ProductCard";


const PeopleAlsoBought = () => {
  const { fetchRecommendedProducts, recommendedProducts } = useProductStore();

  const recmmendedProducts = recommendedProducts;

  useEffect(() => {
    fetchRecommendedProducts();
  }, [fetchRecommendedProducts]);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-semibold mb-4 text-emerald-400">
        People Also Bought
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {recmmendedProducts.length === 0 ? (
          <p className="text-gray-500">No recommendations available.</p>
        ) : (
          recmmendedProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))
        )}
      </div>
    </div>
  );
};

export default PeopleAlsoBought;
