import React, { useEffect } from "react";
import CategoryItem from "../components/CategoryItem";
import { useProductStore } from "../stores/useProduct.Store";
import FeaturedProduct from "../components/FeaturedProduct";

const categories = [
  { href: "/jeans", name: "Jeans", imageUrl: "/jean.jpg" },
  { href: "/bags", name: "Bags", imageUrl: "/bags.jpg" },
  { href: "/glasses", name: "Glasses", imageUrl: "/glasses.jpg" },
  { href: "/jackets", name: "Jacket", imageUrl: "/jacket.jpg" },
  { href: "/shoes", name: "Shoes", imageUrl: "/shoes.jpg" },
  { href: "/suits", name: "Suits", imageUrl: "/suit.jpg" },
  { href: "/t-shirts", name: "T-Shirts", imageUrl: "/tshirt.jpg" },
];

const HomePage = () => {
  const { fetchFeaturedProducts, products, loading } = useProductStore();

  useEffect(() => {
    fetchFeaturedProducts();
  }, [fetchFeaturedProducts]);

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-center text-5xl sm:text-6xl font-bold text-emerald-400 mb-4">
          Explore Our Categories
        </h1>
        <p className="text-center text-xl text-gray-300 mb-12">
          Discover the latest trends in eco-freindly fashion
        </p>

        {/* Items */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:p-20">
          {categories.map((category) => (
            <CategoryItem key={category.name} category={category} />
          ))}
        </div>

        {!loading && products?.length > 0 && (
          <FeaturedProduct featuredProducts={products} />
        )}
      </div>
    </div>
  );
};

export default HomePage;
