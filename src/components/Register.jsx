import { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function RegisterPopup({ onClose }) {
  const [userType, setUserType] = useState("User");
  const [gender, setGender] = useState("Male");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-transparent z-50">
      {/* Modal container */}
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-lg p-6 relative overflow-y-auto max-h-[90vh]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-2xl font-bold"
        >
          ✕
        </button>

        {/* Title */}
        <h2 className="text-2xl font-bold text-center mb-6 text-black">
          Register
        </h2>

        {/* User Type */}
        <div className="mb-4">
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

        <div className="flex justify-between gap-4">
          {/* Full Name */}
          <div className="mb-4 flex-1">
            <label className="block text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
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
              className="w-full border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400 text-black"
            />
          </div>
        </div>

        <div className="flex justify-between gap-4">
  {/* Password */}
  <div className="mb-4 flex-1 relative">
    <label className="block text-gray-700 mb-1">Password</label>
    <div className="relative">
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
      >
        {showPassword ? (
          <AiOutlineEyeInvisible size={20} />
        ) : (
          <AiOutlineEye size={20} />
        )}
      </button>
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter your password"
        className="w-full border text-black border-gray-300 rounded-lg px-2 py-1 pl-2 focus:outline-none focus:ring focus:ring-blue-400"
      />
    </div>
  </div>

  {/* Confirm Password */}
  <div className="mb-4 flex-1 relative">
    <label className="block text-gray-700 mb-1">Confirm Password</label>
    <div className="relative">
      <button
        type="button"
        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
      >
        {showConfirmPassword ? (
          <AiOutlineEyeInvisible size={20} />
        ) : (
          <AiOutlineEye size={20} />
        )}
      </button>
      <input
        type={showConfirmPassword ? "text" : "password"}
        placeholder="Confirm your password"
        className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 pl-2 focus:outline-none focus:ring focus:ring-blue-400"
      />
    </div>
  </div>
</div>


        <div className="flex justify-between gap-4">
          {/* Mobile Number */}
          <div className="mb-4 flex-1">
            <label className="block text-gray-700 mb-1">Mobile Number</label>
            <input
              type="tel"
              placeholder="Enter your mobile number"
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
                  className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
                />
              </div>

              {/* City */}
              <div className="mb-4 flex-1">
                <label className="block text-gray-700 mb-1">City</label>
                <select
                  className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
                  defaultValue=""
                >
                  <option value="" disabled>
                    Select your city
                  </option>
                  <option value="Delhi">Delhi</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Bangalore">Bangalore</option>
                  <option value="Chennai">Chennai</option>
                  <option value="Kolkata">Kolkata</option>
                </select>
              </div>
            </div>

            {/* Address */}
            <div className="mb-4">
              <label className="block text-gray-700 mb-1">Address</label>
              <textarea
                placeholder="Enter your address"
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring focus:ring-blue-400 resize-none"
                rows={3}
              />
            </div>
          </>
        )}

        {/* Submit Button */}
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
          Register
        </button>
      </div>
    </div>
  );
}
