import React, { useState, useEffect } from "react";
import axios from "axios";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";
import JewelryCart from "./JewelryCart";  


const ProductGrid = ({ setSelectedProduct }) => {
  const [products, setProducts] = useState([]);
  const [liked, setLiked] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Selected category from JewelryCart
    const [category, setCategory] = useState("");
  // -------------------------------
  // Like button toggle
  // -------------------------------
  const toggleLike = (index, e) => {
    e.stopPropagation();
    setLiked((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  // --------------------------------
  // Fetch products from backend
  // --------------------------------
  useEffect(() => {
    const fetchProducts = async () => {
      try {
       
        let url = "http://localhost:8081/auth/fetchAllProduct";

        // Apply category filter only when user selects one
        
        console.log("s",category);
        if (category) {
          url = `http://localhost:8081/auth/fetchJeweleryProduct?category=${category}`;
        }
        console.log("Selected url:", url);
        const response = await axios.get(url);

        // ApiResponse.data contains product list
        setProducts(response.data.data || []);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Failed to fetch products.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [category]);

  // -------------------------------
  // Loading & Error Conditions
  // -------------------------------
  if (loading)
    return <div className="text-center py-8 text-lg">Loading products...</div>;

  if (error)
    return <div className="text-center py-8 text-red-500 text-lg">{error}</div>;

  // -------------------------------
  // Main UI Render
  // -------------------------------
  return (
    <div className="bg-gray-100 py-8 px-4">
      <div className="flex justify-center mt-6">
         <JewelryCart onCategorySelect={(cat) => setCategory(cat)} />
      </div>
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((product, index) => (
          <div
            key={index}
            onClick={() => setSelectedProduct(product)}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col relative cursor-pointer"
          >
            {/* -------------------------------
                Product Main Image (One Image)
            -------------------------------- */}
            <img
              src={product.image}
              alt={product.jewelryName}
              className="w-full h-48 object-contain p-4 bg-gray-50"
            />

            {/* -------------------------------
                Like Button (Top Right)
            -------------------------------- */}
            <button
              onClick={(e) => toggleLike(index, e)}
              className="absolute top-2 right-2 bg-white rounded-full p-1 shadow-md hover:scale-110 transform transition"
            >
              {liked[index] ? (
                <HeartSolid className="w-6 h-6 text-red-500" />
              ) : (
                <HeartOutline className="w-6 h-6 text-gray-400" />
              )}
            </button>

            {/* -------------------------------
                Product Details
            -------------------------------- */}
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-md font-semibold text-gray-800">
                {product.jewelryName}
              </h3>

              <p className="text-gray-600 text-sm mt-1 flex-grow">
                {product.description}
              </p>
              
              {/* -------------------------------
                  Price Section (Flipkart Style)
              -------------------------------- */}
              <div className="mt-2 flex items-center space-x-2">
                {/* Offer Price */}
                <span className="text-blue-600 font-bold text-lg">
                  ₹{product.offerPrice}
                </span>

                {/* Selling Price (Crossed) */}
                <span className="text-gray-500 line-through">
                  ₹{product.sellingPrice}
                </span>

                {/* Discount Percentage */}
                <span className="text-green-600 font-semibold text-sm">
                  {Math.round(
                    ((product.sellingPrice - product.offerPrice) / product.sellingPrice) * 100
                  )}% OFF
                </span>
              </div>

            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default ProductGrid;
