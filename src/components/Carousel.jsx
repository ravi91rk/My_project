import { useState, useEffect } from "react";

const images = [
  "/assets/Zumba1.png",
  "/assets/Zumba2.png",
  "/assets/Zumba3.png",
  "/assets/Zumba4.png",
  "/assets/Zumba5.png",
];


export default function Carousel() {
  const [current, setCurrent] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
    <div className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-2xl shadow-lg" style={{ width: "600px", height: "600px" }}>
      <div
        className="flex transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((src, index) => (
        <img
        key={index}
        src={images[current]}
        alt={`Slide ${current + 1}`}
        className="w-full h-full flex-shrink-0"
        style={{ width: "600px", height: "600px" }}
        />
        ))}
      </div>

      {/* Dots */}
      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full ${
              current === index ? "bg-white" : "bg-gray-400"
            }`}
          ></button>
        ))}
      </div>
    </div>
    </>
  );
}