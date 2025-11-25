// BannerCard.jsx (previously BannerSlider.jsx)
import React, { useState, useEffect } from "react";

const banners = [
  { image: "/assets/Zumba1.png", title: "Zumba Class Special!", subtitle: "Enroll now & get 50% off" },
  { image: "/assets/Zumba2.png", title: "Summer Fitness Offer", subtitle: "Limited time only!" },
];

const BannerCard = () => { // <-- Renamed here
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full sm:w-11/12 md:w-4/5 xl:w-5/6 h-64 sm:h-76 overflow-hidden rounded-xl shadow-lg" >
      {banners.map((banner, index) => (
        <div
          key={index}
          className={`absolute inset-0 w-full h-full bg-cover bg-center transition-opacity duration-1000}
            ${index === currentIndex ? "opacity-100" : "opacity-0"}`}
          style={{ backgroundImage: `url(${banner.image})` }}
        >
          <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-center text-center px-4">
            <h2 className="text-white text-xl sm:text-3xl font-bold">{banner.title}</h2>
            <p className="text-white text-sm sm:text-lg mt-2">{banner.subtitle}</p>
          </div>
        </div>
      ))}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {banners.map((_, index) => (
          <button
            key={index}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentIndex === index ? "bg-white" : "bg-white/50"
            }`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default BannerCard; // <-- export with new name
