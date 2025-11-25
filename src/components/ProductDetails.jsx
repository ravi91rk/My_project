import React from "react";
import { useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Zumba Fitness Shoes", description: "Lightweight shoes for Zumba and cardio workouts", price: "₹1,499", image: "/assets/product_pic/1.jpg" },
  { id: 2, name: "Premium Yoga Mat", description: "Eco-friendly, non-slip yoga mat for all exercises", price: "₹899", image: "/assets/product_pic/2.jpg" },
  { id: 3, name: "Adjustable Dumbbell Set", description: "Perfect for strength training at home", price: "₹2,299", image: "/assets/product_pic/3.jpg" },
  { id: 4, name: "Foldable Treadmill", description: "Compact treadmill for home Zumba and cardio", price: "₹15,999", image: "/assets/product_pic/4.jpg" },
  { id: 5, name: "Resistance Bands Set", description: "Set of 5 bands for stretching and strength exercises", price: "₹499", image: "/assets/product_pic/5.jpg" },
  { id: 6, name: "Fitness Tracker Watch", description: "Monitor steps, heart rate, and calories burned", price: "₹1,199", image: "/assets/product_pic/6.jpg" },
  { id: 7, name: "Yoga Blocks & Strap", description: "Supports proper posture and flexibility during exercises", price: "₹399", image: "/assets/product_pic/7.jpg" },
  { id: 8, name: "Gym Gloves for Zumba", description: "Breathable gloves for better grip during workouts", price: "₹299", image: "/assets/product_pic/8.jpg" },
  { id: 9, name: "Skipping Rope", description: "Adjustable rope for cardio and Zumba fitness", price: "₹199", image: "/assets/product_pic/9.jpg" },
  { id: 10, name: "Exercise Ball", description: "65cm anti-burst yoga and Zumba exercise ball", price: "₹799", image: "/assets/product_pic/10.jpg" },
];

const ProductDetails = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));

  if (!product) return <h2 className="text-center mt-10 text-gray-600">Product not found</h2>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 py-10">
      <div className="bg-white rounded-lg shadow-md p-6 max-w-md text-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-60 object-contain mb-4"
        />
        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-600 mb-3">{product.description}</p>
        <p className="text-blue-600 font-bold text-xl mb-4">{product.price}</p>
        <button className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductDetails;
