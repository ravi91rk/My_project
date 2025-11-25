import { useRef } from "react";

export default function JewelrySlider({ onCategorySelect }) {
  const scrollRef = useRef(null);

  // 🖼️ Your categories with image paths
  const categories = [
    { name: "Jeans", image: "/assets/cloth/Jeans.webp" },
    { name: "Belt", image: "/assets/cloth/Belt.webp" },
    { name: "Gym Shorts", image: "/assets/cloth/Gymshort.jpg" },
    { name: "Hoodie", image: "/assets/cloth/Hoodies.avif" },
    { name: "Jacket", image: "/assets/cloth/Jackets.webp" },
    { name: "Kurta", image: "/assets/cloth/Kurta.jpg" },
    { name: "Top", image: "/assets/cloth/Top.jpg" },
    { name: "Trackpant", image: "/assets/cloth/Trackpant.webp" },
    { name: "Trouser", image: "/assets/cloth/Trousers.jpg" },
  ];

  
  const scroll = (direction) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -200 : 200,
        behavior: "smooth",
      });
    }
  };
  

  return (
    <>
    <div className="relative w-full max-w-6xl mx-auto">
      {/* Left scroll button */}
      {/*<button
      <button
        onClick={() => scroll("left")}
        className="absolute left-0 top-1/2 -translate-y-1/2 bg-white border rounded-full shadow-md p-1 z-10 hover:bg-gray-100"
      >
        ◀
      
      </button>

      {/* Category list */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth px-8 py-4"
      >
        {categories.map((cat, i) => (
          <div
            key={i}
            onClick={() => onCategorySelect(cat.name)} //Send selected category to parent
            className="flex-shrink-0 w-30 h-28 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer flex flex-col items-center justify-center"
          >
            {/* Image */}
            <img
              src={cat.image}
              alt={cat.name}
              className="w-17 h-17 object-cover rounded-full mb-2"
            />
            {/* Name */}
            <span className="text-xs font-medium text-gray-800 text-center">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
      {/* Right scroll button */}
      <button
        onClick={() => scroll("right")}
        className="absolute right-0 top-1/2 -translate-y-1/2 bg-white border rounded-full shadow-md p-1 z-10 hover:bg-gray-100"
      >
      </button>
    </div>
    </>
  );
}
