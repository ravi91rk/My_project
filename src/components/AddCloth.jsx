import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function AddJewelryForm() {
  const colors = ["Red", "Blue", "Green", "Yellow", "Black", "White", "Gray"];
  const [selectedColors, setSelectedColors] = useState([]);
  const sizes = ["S", "M", "L", "XL"];
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [images, setImages] = useState([null, null, null,null,null]);
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [productName, setProductName] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const clothingCategories = {
    Tops: ["T-Shirt", "Polo Shirt", "Dress Shirt", "Hoodie & Sweatshirt", "Jacket & Coat"],
    Bottoms: ["Jeans", "Chinos", "Shorts", "Trouser"],
    "Ethnic / Traditional Wear": ["Kurta", "Sherwani", "Pathani Suit"],
    Activewear: ["Track Pant", "Sport T-Shirt", "Gym Short"],
    Accessories: ["Belt", "Caps & Hats", "Sock", "Wallet"],
  };

  const toggleDropdown = () => setIsOpen(!isOpen);

  const handleCheckboxChange = (color) => {
    if (selectedColors.includes(color)) {
      setSelectedColors(selectedColors.filter((c) => c !== color));
    } else {
      setSelectedColors([...selectedColors, color]);
    }
  };


  const handleImageChange = (index, file) => {
    const newImages = [...images];
    newImages[index] = file;
    setImages(newImages);
  };

  const handleCheckboxSize = (size) => {
    if (selectedSizes.includes(size)) {
      setSelectedSizes(selectedSizes.filter((s) => s !== size));
    } else {
      setSelectedSizes([...selectedSizes, size]);
    }
  };

  const handleSubmit = async () => {
  if (!productName || !category) {
    alert("Please fill required fields");
    return;
  }
  if (!subCategory) {
  alert("Please select a subcategory");
  return;
}

  const formData = new FormData();

  // Text Fields
  formData.append("clothName", productName);
  formData.append("clothMaterialType", materialType);
  formData.append("clothCategory", category);
  formData.append("clothSubCategory", subCategory);
  formData.append("clothSellingPrice", price);
  formData.append("clothStock", stock);
  formData.append("clothDescription", description);
  formData.append("clothOfferPrice", offerPrice);
  

  // Colors (array)
  selectedColors.forEach(color => {
    formData.append("clothColors", color);
  });

  // Sizes (array)
  selectedSizes.forEach(size => {
    formData.append("clothSize", size);
  });

   // Images (file list)
  images.forEach((img) => {
    if (img) formData.append("productImageList", img);
    });

   try {
      const res = await axios.post(
        "http://localhost:8081/auth/uploadClothProduct",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            userId: "10",
          },
        }
      );

      if (res.status === 200) {
        alert("Cloth added successfully!");
      } else {
        alert("Something went wrong on backend");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to upload product");
    }
  };

   
   
  return (
    <div className="mx-auto bg-white rounded-lg max-w-5xl h-[80vh]  pt-0 pr-4 pl-4 overflow-y-auto">
      <h2 className="text-3xl font-bold text-black mb-1 text-center">Add Cloth</h2>

      {/* Product Name & Material */}
      <div className="flex flex-wrap  mb-1">
        <div className="flex-1 min-w-[250px]">
          <label className="block mb-1 font-semibold text-black">Product Name</label>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full border mb-1 border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
            placeholder="Enter product name"
          />
        </div>
        <div className="flex-1 min-w-[250px]">
          <label className="block mb-2 font-semibold text-black">Material Type</label>
          <input
            type="text"
            value={materialType}
            onChange={(e) => setMaterialType(e.target.value)}
            className="w-full border border-gray-300 text-black rounded-lg px-2 py-1  focus:outline-none focus:ring focus:ring-blue-400"
            placeholder="Enter material type"
          />
        </div>
      </div>

{/* Category & Subcategory */}
<div className="flex flex-wrap mb-1">
  <div className="flex-1 min-w-[250px]">
    <label className="block mb-2 font-semibold text-black">Category</label>
    <select
      value={category}
      onChange={(e) => {
        setCategory(e.target.value);
        setSubCategory(""); // reset on category change
      }}
      className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
    >
      <option value="">Select category</option>
      {Object.keys(clothingCategories).map((key, index) => (
        <option key={index} value={key}>
          {key}
        </option>
      ))}
    </select>
  </div>

  {category && (
    <div className="flex-1 min-w-[250px]">
      <label className="block mb-2 font-semibold text-black">Subcategory</label>
      <select
        value={subCategory}
        onChange={(e) => setSubCategory(e.target.value)}
        className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
      >
        <option value="">Select subcategory</option>
        {clothingCategories[category].map((item, index) => (
          <option key={index} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  )}
</div>


      {/* Product Images */}
      <div className="mb-1">
        <label className="block mb-2 font-semibold text-black">Product Images (Min 5)</label>
        <div className="flex flex-wrap justify-content gap-4">
          {images.map((img, index) => (
            <input
              key={index}
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(index, e.target.files[0])}
              className="border border-gray-300 text-black rounded-lg px-2 py-1  w-full sm:w-1/3"
            />
          ))}
        </div>
      </div>

      {/* Colors & Sizes */}
      <div className="flex flex-wrap gap-1 mb-1">
        <div className="flex-1 min-w-[250px] relative" ref={dropdownRef}>
          <label className="block mb-2 font-semibold text-black">Colors</label>
          <div
            className="border rounded-lg px-2 py-1 text-black cursor-pointer"
            onClick={toggleDropdown}
          >
            {selectedColors.length > 0 ? selectedColors.join(", ") : "Select colors"}
          </div>
          {isOpen && (
            <div className="absolute mt-1 w-full border  rounded-lg bg-white shadow-lg z-10 max-h-50 overflow-auto">
              {colors.map((color) => (
                <label
                  key={color}
                  className="flex items-center text-black gap-2 p-2 hover:bg-gray-100 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={selectedColors.includes(color)}
                    onChange={() => handleCheckboxChange(color)}
                    className="form-checkbox"
                  />
                  {color}
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-[250px]">
          <label className="block mb-1 font-semibold text-black">Size</label>
          <div className="flex flex-wrap gap-6">
            {sizes.map((size) => (
              <label key={size} className="flex text-black items-center gap-2">
                <input
                  type="checkbox"
                  value={size}
                  checked={selectedSizes.includes(size)}
                  onChange={() => handleCheckboxSize(size)}
                  className="form-checkbox"
                />
                {size}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Stock & Price */}
      <div className="flex flex-wrap mb-1">
        <div className="flex-1 min-w-[250px]">
          <label className="block mb-2 font-semibold text-black">Stock</label>
          <input
            type="text"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-2 py-1  focus:outline-none focus:ring focus:ring-blue-400"
            placeholder="Enter stock quantity"
          />
        </div>
        <div className="flex-1 min-w-[250px]">
          <label className="block mb-2 font-semibold text-black">Selling Price</label>
          <input
            type="text"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-2 py-1  focus:outline-none focus:ring focus:ring-blue-400"
            placeholder="Enter selling price"
          />
        </div>
        <div className="flex-1 min-w-[250px]">
          <label className="block mb-2 font-semibold text-black">Offer Price</label>
          <input
            type="text"
            value={offerPrice}
            onChange={(e) => setOfferPrice(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-2 py-1  focus:outline-none focus:ring focus:ring-blue-400"
            placeholder="Enter selling price"
          />
        </div>
      
      </div>

      {/* Description */}
      <div className="mb-6">
        <label className="block mb-2 font-semibold text-black">Description</label>
        <textarea
          placeholder="Enter product description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring focus:ring-blue-400 resize-none"
          rows={3}
        />
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <button className="flex-1 bg-slate-600 text-white py-2 rounded-lg hover:bg-slate-700 transition">
          Reset
        </button>
        <button onClick={handleSubmit} className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition">
          Add Jewelry
        </button>
      </div>
    </div>
  );
}
