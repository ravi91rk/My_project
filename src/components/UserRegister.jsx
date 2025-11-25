import { useState } from "react";
import axios from "axios";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function RegisterPopup({ onClose }) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState("");

  const handleRegister = async () => {
    setEmailError(""); // clear any previous email error

    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill in all fields!");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      const response = await axios.post("http://localhost:8081/auth/register", {
        name: fullName,
        email,
        password,
      });

      if(response.data.message ==="ERROR" && response.data.data ==="Email already registered"){
        setEmailError("Email already registered");
      }
      else if(response.data.message ==="SUCCESS" && response.data.statusCode ===201)
     {   
        alert( "Registration successful!");
        onClose();
    }


      //alert(response.data.message || "Registration successful!");
      //onClose(); // ✅ close popup only after successful registration
    } catch (error) {
      //console.error(error);
      const serverMsg = error.response?.data?.data;

      // ✅ show specific error below email input
      if (serverMsg && serverMsg.includes("Email already registered")) {
        setEmailError("Email already registered");
      } else {
        console.log("Registration failed. Please try again."); // generic error
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    // Overlay (background)
    <div
      className="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50" >
      {/* Modal box */}
      <div
        className="bg-white rounded-2xl shadow-lg w-full max-w-sm p-6 relative overflow-y-auto max-h-[90vh]"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
      >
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

        {/* Full Name & Email */}
        <div className="flex justify-between">
          <div className="mb-2 flex-1">
            <label className="block text-gray-700 mb-1">Full Name
              <span className="text-red-500 text-lg ml-1">*</span>
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400 text-black"
            />
          </div>
        </div>

        <div className="flex justify-between">
          <div className="mb-2 flex-1">
            <label className="block text-gray-700 mb-1">Email
              <span className="text-red-500 text-lg ml-1">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className={`w-full border ${
                emailError ? "border-red-500" : "border-gray-300"
              } rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400 text-black`}
            />
            {emailError && (
              <p className="text-red-500 text-sm mt-1">{emailError}</p>
            )}
          </div>
        </div>

        {/* Password & Confirm Password */}
        <div className="flex justify-between">
          <div className="mb-2 flex-1 relative">
            <label className="block text-gray-700 mb-1">Password<span className="text-red-500 text-lg ml-1">*</span></label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (6+ characters)"
                className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
              />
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
            </div>
          </div>
        </div>
        <div className="flex justify-between gap-4">
           <div className="mb-2 flex-1 relative">
            <label className="block text-gray-700 mb-1">
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full border border-gray-300 text-black rounded-lg px-2 py-1 focus:outline-none focus:ring focus:ring-blue-400"
              />
              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(!showConfirmPassword)
                }
                className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? (
                  <AiOutlineEyeInvisible size={20} />
                ) : (
                  <AiOutlineEye size={20} />
                )}
              </button>
            </div>
          </div>
        </div>
        {/* Submit Button */}
        <button
          onClick={handleRegister}
          disabled={loading}
          className={`w-full py-2 rounded-lg transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </div>
    </div>
  );
}
