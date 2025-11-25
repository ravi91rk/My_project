import React, { useState, useEffect } from "react";
import axios from "axios";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import ClothCart from "./ClothCart";

const ClothGrid = ({ setSelectedProduct }) => {
  const [products, setProducts] = useState([]);
  const [liked, setLiked] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [category, setCategory] = useState("");

  const toggleLike = (index, e) => {
    e.stopPropagation();
    setLiked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let url = "http://localhost:8081/auth/fetchClothProduct";

        if (category) {
          url = `http://localhost:8081/auth/fetchClothByCategory?category=${category}`;
        }

        const response = await axios.get(url);
        setProducts(response.data.data || []);
      } catch (err) {
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  if (loading) return <div className="text-center py-8 text-lg">Loading products...</div>;
  if (error) return <div className="text-center py-8 text-red-500 text-lg">{error}</div>;

  return (
    <div className="bg-gray-100 py-6 px-3">
      <div className="flex justify-center mb-6">
        <ClothCart onCategorySelect={(cat) => setCategory(cat)} />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {products.map((product, index) => (
          <div
            key={index}
            onClick={() => setSelectedProduct(product)}
            className="bg-white rounded-lg shadow hover:shadow-lg transition duration-200 cursor-pointer relative p-3"
          >
            <button
              onClick={(e) => toggleLike(index, e)}
              className="absolute top-3 right-3 bg-white rounded-full p-1 shadow"
            >
              {liked[index] ? (
                <HeartSolid className="w-6 h-6 text-red-500" />
              ) : (
                <HeartOutline className="w-6 h-6 text-gray-600" />
              )}
            </button>

            <div className="w-full h-40 flex justify-center items-center bg-gray-50 rounded">
              <img src={product.image} className="object-contain h-36" alt="" />
            </div>

            <div className="mt-2">
              <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 h-10">
                {product.clothName}
              </h3>
              <p className="text-gray-500 text-xs line-clamp-1 mt-1">
                {product.clothDescription}
              </p>

              <div className="mt-2 flex items-center gap-2">
                <span className="text-blue-700 font-bold text-base">
                  ₹{product.clothOfferPrice}
                </span>

                <span className="text-gray-500 line-through text-sm">
                  ₹{product.clothSellingPrice}
                </span>

                <span className="text-green-600 text-sm font-semibold">
                  {Math.round(
                    ((product.clothSellingPrice - product.clothOfferPrice) /
                      product.clothSellingPrice) *
                      100
                  )}% off
                </span>
              </div>

              <div className="mt-1 inline-flex items-center bg-green-600 text-white text-xs px-2 py-0.5 rounded">
                4.2 ★
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClothGrid;
