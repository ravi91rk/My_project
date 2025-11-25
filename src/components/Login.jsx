import { useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import axios from "axios";
import { FaFacebookF } from "react-icons/fa";
import UserRegister from "./UserRegister";
import ForgotPassword  from "./ForgotPassword";

export default function LoginModal({ isOpen, onClose, onLoginSuccess  }) {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isForgotOpen, setIsForgotOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [Error, setError] = useState("");
   const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError("");
    if(!email || !password){
      setError("Please fill in all fields!");
      return;
    }
    try {
      const formData = new URLSearchParams();
      formData.append("email", email);
      formData.append("password", password);
      const response = await axios.post("http://localhost:8081/auth/login", formData);
      const { success, message, statusCode, data } = response.data;
      setLoading(false);
        if (!success && statusCode === 401) 
        {
          setError("Invalid credentials");
        }
        else if (success && message === "Bearer" && statusCode === 200) 
        {
            
            // data contains only the JWT token
            const token = data;
            console.log("Received token:", token);
            localStorage.setItem("token", token);
            //localStorage.setItem("user", JSON.stringify(data.user));
            // Call token validation function
            const userData  = await validateTokenAndGetUser(token);
            if (!userData) 
            {
              setError("Invalid token! Please login again.");
              return;
            }
            // Save user in localStorage
            localStorage.setItem("user", JSON.stringify(userData));



            // ✅ Send user info back to Header
            if (onLoginSuccess) onLoginSuccess(userData);
            setError("");
            onClose();
        }
        else 
        {
          setError("Unexpected response from server");
        }
    } catch (err) {
      console.error("Login error:", err);
    }
    finally {
      setLoading(false);
    }
  }

  const validateTokenAndGetUser  = async (token) => 
  {
    try {
      const response = await axios.get(
        "http://localhost:8080/users/currentUser",
        {
        headers: { Authorization: `Bearer ${token}` }
        }
      );
      if (response.data.success) 
      {
              return response.data.data; // <-- user object
      } 
      else 
      {
        return null;
      }
    } 
    catch (err) {
      console.error("Token validation failed:", err);
      return false;
    }
  };

  useEffect(() => {
    if (isOpen || isRegisterOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }, [isOpen, isRegisterOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-lg w-90 relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-white pt-3 pr-4 pl-4 rounded-t-2xl flex justify-center items-center border-b relative">
          <h2 className="text-2xl font-bold text-black">Login</h2>
          <button className="absolute right-4 text-gray-600 hover:text-gray-900 text-xl" onClick={onClose}>✕</button>
        </div>
        <div className=" flex justify-center">
          {Error && (
              <p className="text-red-500 text-sm mt-1">{Error}</p>
            )}
        </div>


        {/* Form */}
        <div className="pr-6 pb-6 pl-6 space-y-4">
          <h3 className="text-sm font-medium mb-1 text-gray-700">
            Email / Phone
          </h3>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="w-full border border-gray-300 mb-1 text-black rounded-lg px-2 py-1  focus:outline-none focus:ring focus:ring-blue-400"
          />
          <h3 className="text-sm font-medium mb-1 text-gray-700">
            Password
          </h3>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter Password"
            className="w-full border border-gray-300 rounded-lg text-black mb-1 px-2 py-1  focus:outline-none focus:ring focus:ring-blue-400"
          />
          <div className="text-right mb-1">
              <a
              href="#"
              className="text-sm text-blue-600 hover:text-blue-800  cursor-pointer transition"
              onClick={(e) => {
                e.preventDefault();
                setIsForgotOpen(true);
              }}
            >
              Forgot Password?
            </a>
          </div>
          <button onClick={handleLogin} disabled={loading} className={`w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition ${
            loading
              ? "bg-gray-400 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}>
            {loading ? "Logging in..." : "Login"}
          </button>

         <div className="text-center">
              <p className="text-gray-600">
                Don’t have an account?{" "}
                <button
                  type="button"
                  className="text-blue-600 font-semibold hover:underline"
                  onClick={() => setIsRegisterOpen(true)}
                >
                  Sign up
                </button>
              </p>
            </div>

          {/* ✅ Register Modal */}
          {isRegisterOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm"
              onClick={() => setIsRegisterOpen(false)}
            >
              <div onClick={(e) => e.stopPropagation()}>
                <UserRegister onClose={() => setIsRegisterOpen(false)} />
              </div>
              <button
                onClick={() => setIsRegisterOpen(false)}
                className="absolute top-4 right-4 text-gray-600 hover:text-gray-900 text-xl"
              >
                ✕
              </button>
            </div>
          )}

          {/* ✅ Forgot Password Modal */}
          {isForgotOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm px-4"
            onClick={() => setIsForgotOpen(false)}
          >
            <div
              className="bg-white rounded-2xl w-full max-w-sm sm:max-w-md relative p-6 shadow-lg transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Forgot Password Component */}
              <ForgotPassword />

              {/* Close Button */}
              <button
                onClick={() => setIsForgotOpen(false)}
                className="absolute top-3 right-4 text-gray-600 hover:text-gray-900 text-xl"
              >
                ✕
              </button>
            </div>
          </div>
          )}
          {/* OR Separator */}
          <div className="flex items-center justify-center space-x-2 my-2">
            <span className="h-px w-1/3 bg-gray-300"></span>
            <span className="text-gray-500 text-sm">OR</span>
            <span className="h-px w-1/3 bg-gray-300"></span>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3">
            {/* Google */}
            <div className="flex items-center justify-center border border-gray-300 rounded-lg py-2 cursor-pointer hover:bg-gray-100 transition">
              <FcGoogle className="w-5 h-5 mr-2" />
              <span className="text-gray-700 font-medium">Login with Google</span>
            </div>

            {/* Facebook */}
            <div className="flex items-center justify-center border border-gray-300 rounded-lg py-2 cursor-pointer bg-blue-600 text-white hover:bg-blue-700 transition">
              <FaFacebookF className="w-5 h-5 mr-2" />
              <span className="font-medium">Login with Facebook</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
