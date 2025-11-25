import React from "react";

export default function ShopNamesSlider() {
  const shops = [
    "Gold & Gems",
    "Sparkle Jewelry",
    "Elegant Rings",
    "Diamond House",
    "Royal Bracelets",
    "Pearl Paradise",
    "Shiny Anklets",
  ];

  return (
    <div className="w-200 h-60 overflow-hidden relative bg-gradient-to-r from-pink-400 via-purple-500 to-blue-500 rounded-xl shadow-xl">
      {/* Scroll container */}
      <div className="animate-scroll flex flex-col">
        {/* Repeat the shops array twice for smooth infinite scroll */}
        {[...shops, ...shops].map((shop, index) => (
          <div
            key={index}
            className="h-15 flex items-center justify-center text-white font-bold text-2xl px-6"
          >
            {shop}
          </div>
        ))}
      </div>

      {/* CSS Keyframes */}
      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-${shops.length * 5}rem);
          }
        }
        .animate-scroll {
          animation: scroll ${shops.length * 2.5}s linear infinite;
        }
      `}</style>
    </div>
  );
}
