import { useState } from "react";
import axios from "axios";

export default function AddJewelry() {
  const [productName, setProductName] = useState("");
  const [materialType, setMaterialType] = useState("");
  const [metalPurity, setMetalPurity] = useState("");
  const [certification, setCertification] = useState("");
  const [weight, setWeight] = useState("");
  const [stock, setStock] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState([null, null, null,null,null]);
  const [category, setCategory] = useState("");
  const [subCategory, setSubCategory] = useState("");
  const [loading, setLoading] = useState(false);

  const jewelryCategories = {
    Necklaces: ["Chain", "Pendant", "Locket", "Choker"],
    Earrings: ["Stud", "Hoop", "Drop/Dangle", "Chandelier", "Ear cuff"],
    Rings: ["Engagement ring", "Wedding band", "Cocktail ring", "Stackable ring"],
    Bracelets: ["Bangle", "Cuff", "Charm bracelet", "Tennis bracelet"],
    Anklets: ["Anklet"],
    "Brooches & Pins": [],
    "Nose Rings / Nose Pins": [],
    "Hair Jewellery": ["Maang tikka", "Hairpins", "Headbands"],
    "Body Jewellery": ["Belly chain", "Toe ring", "Body piercing"],
  };

  const handleImageChange = (index, file) => {
    const updated = [...images];
    updated[index] = file;
    setImages(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!productName || !category || !materialType || !metalPurity || !weight || !sellingPrice) {
      alert("Please fill all mandatory fields");
      return;
    }

    if (images.filter((img) => img !== null).length < 5) {
      alert("Upload 5 images");
      return;
    }

    setLoading(true);

     const formData = new FormData();

  // Append all text fields
  formData.append("jewelryName", productName);
  formData.append("category", category);
  formData.append("subcategory", subCategory);
  formData.append("materialType", materialType);
  formData.append("metalPurity", metalPurity);
  formData.append("weight", weight);
  formData.append("sellingPrice", sellingPrice);
  formData.append("offerPrice", offerPrice);
  formData.append("stockQuantity", stock);
  formData.append("description", description);
  formData.append("certification", certification);

    
    images.forEach((img) => {
    if (img) formData.append("productImageList", img);
    });


    try {
      await axios.post("http://localhost:8081/auth/uploadProduct", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        "userId": "10" 
      }
    });
      alert("Jewelry added successfully!");
    } catch (err) {
      console.error(err);
      alert("Error while adding jewelry");
    }

    setLoading(false);
  };

  return (
    <div className="mx-auto bg-white rounded-lg">
      <h2 className="text-2xl font-bold text-black">Add Jewelry Product</h2>

      {/* Product Name + Material */}
      <div className="flex justify-between">
        <div>
          <label className="block mb-1 font-semibold text-black">Product Name</label>
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold text-black">Material Type</label>
          <select
            value={materialType}
            onChange={(e) => setMaterialType(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          >
            <option value="">Select</option>
            <option value="Gold">Gold</option>
            <option value="Silver">Silver</option>
            <option value="Platinum">Platinum</option>
          </select>
        </div>
      </div>

      {/* Category + Subcategory */}
      <div className="flex justify-between">
        <div>
          <label className="block mb-1 font-semibold text-black">Category</label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setSubCategory("");
            }}
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          >
            <option value="">Select</option>
            {Object.keys(jewelryCategories).map((key) => (
              <option key={key} value={key}>{key}</option>
            ))}
          </select>
        </div>

        {category && jewelryCategories[category].length > 0 && (
          <div>
            <label className="block mb-1 font-semibold text-black">Subcategory</label>
            <select
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-2 text-black"
            >
              {jewelryCategories[category].map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Images */}
      <label className="block mb-1 font-semibold text-black">Images (3 required)</label>
      {images.map((img, index) => (
        <input
          key={index}
          type="file"
          accept="image/*"
          onChange={(e) => handleImageChange(index, e.target.files[0])}
          className="w-full border border-gray-300 rounded-lg p-2 text-black"
        />
      ))}

      {/* Other details */}
      <div className="flex justify-between">
        <div>
          <label className="block mb-1 font-semibold text-black">Metal Purity</label>
          <select
            value={metalPurity}
            onChange={(e) => setMetalPurity(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          >
            <option value="">Select</option>
            <option value="14">14K</option>
            <option value="18">18K</option>
            <option value="22">22K</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold text-black">Certification</label>
          <select
            value={certification}
            onChange={(e) => setCertification(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          >
            <option value="">Select</option>
            <option value="BIS">BIS</option>
            <option value="PGI">PGI</option>
            <option value="LBMA">LBMA</option>
          </select>
        </div>
      </div>

      {/* Weight + Stock */}
      <div className="flex justify-between">
        <div>
          <label className="block mb-1 font-semibold text-black">Weight</label>
          <input
            type="text"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold text-black">Stock</label>
          <input
            type="text"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          />
        </div>
      </div>

      {/* Prices */}
      <div className="flex justify-between">
        <div>
          <label className="block mb-1 font-semibold text-black">Selling Price</label>
          <input
            value={sellingPrice}
            onChange={(e) => setSellingPrice(e.target.value)}
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          />
        </div>

        <div>
          <label className="block mb-1 font-semibold text-black">Offer Price</label>
          <input
            type="text"
            value={offerPrice}
            onChange={(e) => setOfferPrice(e.target.value)}
            className="w-full border border-gray-300 rounded-lg p-2 text-black"
          />
        </div>
      </div>

      {/* Description */}
      <label className="block mb-1 font-semibold text-black">Description</label>
      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border border-gray-300 rounded-lg p-2 text-black resize-none"
        rows={3}
      />

      {/* Submit */}
      <button
        type="submit"
        onClick={handleSubmit}
        disabled={loading}
        className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
      >
        {loading ? "Saving..." : "Add Jewelry"}
      </button>
    </div>
  );
}
