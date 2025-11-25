import { useState } from "react";
import Carousel from "./Carousel";
import ShopName from "./ShopName";
import BannerCard from "./BannerCard";
import ProductGrid from "./ProductGrid";
import JewelryCart from "./JewelryCart";
import ClothCart from "./ClothCart";
import ClothComponet from "./ClothComponet";

export default function Main() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleBack = () => setSelectedProduct(null);

  return (
    <div>
      {selectedProduct ? (
        <div className="bg-gray-100 py-8 px-4 flex justify-center items-center min-h-screen">
          <div className="bg-white rounded-lg shadow-md p-6 max-w-md w-full text-center relative">
            <button
              onClick={handleBack}
              className="absolute top-2 left-2 text-gray-600 hover:text-gray-900 font-semibold"
            >
              ← Back
            </button>

            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="w-full h-56 object-contain mb-4"
            />
            <h2 className="text-2xl font-bold mb-2">{selectedProduct.name}</h2>
            <p className="text-gray-600 mb-3">{selectedProduct.description}</p>
            <p className="text-blue-600 font-bold text-xl mb-4">{selectedProduct.price}</p>
            <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
              Add to Cart
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="flex justify-center mt-2">
            <BannerCard />
          </div>
          <div className="flex justify-center mt-6">
            <Carousel />
            <Carousel />
          </div> 
          <div className="bg-gray-50 flex flex-col items-center justify-center mt-4 mb-4">
            <ShopName />
          </div>
          <div >
            <ProductGrid setSelectedProduct={setSelectedProduct} />
          </div>
          <div>
            <ClothComponet />
          </div>
        </>
      )}
    </div>
   
  );
}
