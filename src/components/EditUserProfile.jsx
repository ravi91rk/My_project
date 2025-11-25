import { useState,useEffect } from "react";
import axios from "axios";

export default function EditProfile({ user, onClose, onUpdate }) {
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [gender, setGender] = useState("Male");
  const [userType, setUserType] = useState("User");
  const [shopName, setShopName] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");
  const [shopType, setShopType] = useState(user.shopType ?? "cloth");
  const [loading, setLoading] = useState(false);

   const editUserProfile = async () => {
    if (!fullName) {
      alert("Please fill in all fields!");
      return;
    }
    const token = localStorage.getItem("token");
    const payload = {
    firstName: fullName,
    gender: gender,
    address: address,
    shopName: shopName,
    userRole: userType,
    phoneNumber: mobile,
    businessType: shopType,
    shopInCity: city,
    };
    try {
      setLoading(true);
      const response = await axios.post(
      "http://localhost:8080/profile/addProfile",
      payload,
      {
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json",
        }
      }
    );
      alert("Profile updated successfully!");
      if (response.data.success && response.data.statusCode === 200) 
      {
      onUpdate(response.data.data);  // send updated profile back to parent
      onClose();
      }
    } catch (error) {
      //console.error(error);
      const serverMsg = error.response?.data?.data;

     
    } finally {
      setLoading(false);
    }
  };
  // fill form when user changes / component mounts
  useEffect(() => {
    if (user) {
      setFullName(user.name || "");
      setEmail(user.email || "");
      setMobile(user.mobile || "");
      setGender(user.gender || "Male");
      setUserType(user.role || "User");
      setShopName(user.shopName || "");
      setCity(user.city || "");
      setAddress(user.address || "");
    }
  }, [user]);
  useEffect(() => {
      document.body.style.overflow = "hidden";
      return () => document.body.style.overflow = "auto";
    }, []);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-opacity-60 z-50" > 
      {/* Modal container */}
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-6 relative overflow-y-auto h-[60vh]">
        {/* Close Button */}
       <div className="flex items-center justify-between mb-6 relative">
            {/* Centered Title */}
            <h2 className="text-2xl font-bold text-black mx-auto">Edit Profile</h2>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute right-0 text-gray-600 hover:text-black text-2xl font-bold"
            >
              ✕
            </button>
        </div>
        <div className="flex justify-between gap-4">
          {/* Full Name */}
          <div className="mb-4 flex-1">
            <label className="block text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400 text-black"
            />
          </div>

          {/* Email */}
          <div className="mb-4 flex-1">
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              disabled
              //onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400 text-black"
            />
          </div>
        </div>
        <div className="flex justify-between gap-4">
          {/* Mobile Number */}
          <div className="mb-4 flex-1">
            <label className="block text-gray-700 mb-1">Mobile Number</label>
            <input
              type="tel"
              placeholder="Enter your mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
            />
          </div>

          {/* Gender */}
          <div className="mb-4 flex-1">
            <label className="block text-gray-700 mb-1">Gender</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full border text-black border-gray-300 rounded-lg p-2 focus:outline-none focus:ring focus:ring-blue-400"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>
        {/* User Type */}
        <div className="flex justify-between gap-4">
          <div className="mb-4 flex-1">
            <label className="block text-gray-700 mb-1">User Type</label>
            <select
              value={userType}
              onChange={(e) => setUserType(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-2 py-1  focus:outline-none focus:ring focus:ring-blue-400 text-black"
            >
              <option value="User">User</option>
              <option value="Retailer">Retailer</option>
            </select>
          </div>
            {/* Shop Type (Cloth / Jewelry) → Visible only when Retailer */}
            {userType === "Retailer" && (
              <div className="mb-4 flex-1">
                <label className="block text-gray-700 mb-1">Business Type</label>
                <select
                  value={shopType}
                  onChange={(e) => setShopType(e.target.value)}
                  className="w-full border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400 text-black"
                >
                  <option value="cloth">Cloth</option>
                  <option value="jewelry">Jewelry</option>
                </select>
              </div>
            )}   
        </div>
        {/* Retailer fields */}
        {userType === "Retailer" && (
          <>
            <div className="flex justify-between gap-4">
              {/* Shop Name */}
              <div className="mb-4 flex-1">
                <label className="block text-gray-700 mb-1">Shop Name</label>
                <input
                  type="text"
                  placeholder="Enter your shop name"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
                />
              </div>

              {/* City */}
              <div className="mb-4 flex-1">
                <label className="block text-gray-700 mb-1">City</label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
                  defaultValue="">
                  <option value="" disabled>
                    Shop in city
                  </option>
                  <option value="Delhi">Delhi</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Kolkata">Kolkata</option>
                </select>
              </div>
            </div>
          </>
        )}
        {/* Address */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1">Address</label>
          <textarea
            placeholder="Enter your address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-gray-300 rounded-lg text-black p-2 focus:outline-none focus:ring focus:ring-blue-400 resize-none"
            rows={3}
          />
        </div>

       <div className="flex gap-4 mt-4">
          <button 
          onClick={editUserProfile}
          className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Update
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-gray-300 text-black py-2 rounded-lg hover:bg-gray-400 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
