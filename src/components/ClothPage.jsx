import React, { useState, useEffect } from "react";
import axios from "axios";
import { HeartIcon as HeartOutline } from "@heroicons/react/24/outline";
import { HeartIcon as HeartSolid } from "@heroicons/react/24/solid";

export default function ClothDetails({ product, onBack, onSelectRelated }) {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [liked, setLiked] = useState(false);
  const [relatedProducts, setRelatedProducts] = useState([]);

  const images = [
    product.image,
    product.image1,
    product.image2,
    product.image3,
    product.image4,
  ].filter(Boolean);

  useEffect(() => {
    const fetchRelated = async () => {
      try {
        const res = await axios.get(
          `http://localhost:8081/auth/fetchClothByCategory?category=${product.clothCategory}`
        );
        setRelatedProducts(res.data.data || []);
      } catch (error) {
        console.log("Error fetching related:", error);
      }
    };

    fetchRelated();
  }, [product]);

  return (
    <div className="p-4 max-w-7xl mx-auto">
      <button
        onClick={onBack}
        className="mb-4 px-4 py-1 bg-gray-200 rounded hover:bg-gray-300"
      >
        ⬅ Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="w-full h-96 bg-gray-100 flex justify-center items-center rounded-lg">
            <img src={selectedImage} className="h-full object-contain" />
          </div>

          <div className="flex gap-3 mt-3 overflow-x-auto">
            {images.map((img, index) => (
              <img
                key={index}
                src={img}
                onClick={() => setSelectedImage(img)}
                className={`h-20 w-20 rounded border cursor-pointer object-contain ${
                  selectedImage === img ? "border-blue-500" : "border-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl font-semibold">{product.clothName}</h1>

          <button onClick={() => setLiked(!liked)} className="p-1">
            {liked ? (
              <HeartSolid className="w-7 h-7 text-red-500" />
            ) : (
              <HeartOutline className="w-7 h-7 text-gray-700" />
            )}
          </button>

          <div className="flex items-center gap-3 text-lg">
            <span className="text-blue-700 font-bold text-2xl">
              ₹{product.clothOfferPrice}
            </span>
            <span className="line-through text-gray-500 text-lg">
              ₹{product.clothSellingPrice}
            </span>
            <span className="text-green-600 font-semibold text-lg">
              {Math.round(
                ((product.clothSellingPrice - product.clothOfferPrice) /
                  product.clothSellingPrice) *
                  100
              )}% off
            </span>
          </div>

          <p className="text-gray-500">{product.clothDescription}</p>
          <p className="text-sm">
            <strong>Color:</strong> {product.clothColors}
          </p>
          <p className="text-sm">
            <strong>Sizes:</strong> {product.clothSize}
          </p>
          <p className="text-green-600 font-semibold">
            In Stock: {product.clothStock}
          </p>
        </div>
      </div>

      <h2 className="text-xl font-semibold mt-10">Similar Products</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 mt-4">
        {relatedProducts
          .filter((item) => item.clothName !== product.clothName)
          .map((item, index) => (
            <div
              key={index}
              onClick={() => onSelectRelated(item)}
              className="bg-white p-3 rounded-lg shadow cursor-pointer hover:shadow-lg"
            >
              <img src={item.image} className="h-40 w-full object-contain" />
              <p className="mt-2 text-sm font-semibold line-clamp-2">
                {item.clothName}
              </p>
              <p className="text-blue-700 font-bold">₹{item.clothOfferPrice}</p>
            </div>
          ))}
      </div>
    </div>
  );
}
