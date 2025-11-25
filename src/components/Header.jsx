import { useState, useRef, useEffect } from "react";
import axios from "axios";
import LoginModal from "./Login";
import { FiSearch, FiUser,FiLock } from "react-icons/fi";
import { ChevronDown, MapPin, LogOut } from "lucide-react";
import { Heart } from "lucide-react";
import EditProfile from "./EditUserProfile";
import ResetPasswordPopup from "./ResetUserPassword";


export default function Header({ activeTab, onTabChange }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Select City");

  const dropdownRef = useRef(null);
  const userMenuRef = useRef(null);
  // Add near the top with other useState calls
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);



  const cities = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Pune", "Kolkata", "Hyderabad"];
  const tabs = ["Home", "Clothes", "Jewelry"];


  // ============================================
  // ✅ VALIDATE TOKEN & FETCH USER ON PAGE LOAD
  // ============================================
  const validateUser = async () => {
    const token = localStorage.getItem("token");

    if (!token) return;

    try {
      const response = await axios.get("http://localhost:8080/users/currentUser", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.data.success) {
        setUser(response.data.data);
        localStorage.setItem("user", JSON.stringify(response.data.data));
      }
    } catch (err) {
      console.error("Token validation failed");
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
    }
  };

  // Run token validation on mount
  useEffect(() => {
    validateUser();
  }, []);


  // ============================================
  // Handle Outside Click
  // ============================================
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Close city dropdown
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }

      // Close user menu
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  // ============================================
  // LOGOUT
  // ============================================
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setShowUserMenu(false);
    // 🔥 Reset tab to Home page
    onTabChange("Home");

  // 🔥 Refresh UI cleanly
  window.location.reload();
  };


  return (
    <header className="bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 text-white px-4 py-4 flex justify-between items-center">
      
      {/* Logo */}
      <div className="text-xl font-bold cursor-pointer">
        <h2>DanceNfit</h2>
      </div>

      <div className="flex items-center space-x-8">

        {/* Search Bar */}
        <div className="flex items-center bg-white rounded-full px-4 py-1 w-80 shadow-md mx-4">
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-grow bg-transparent text-gray-800 outline-none"
          />
          <FiSearch className="text-gray-600 text-xl cursor-pointer hover:text-blue-600 transition" />
        </div>

        {/* City Dropdown */}
        <div ref={dropdownRef} className="relative inline-block text-left">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-sm text-gray-800 font-medium px-3 py-1 rounded-full transition"
          >
            <MapPin className="h-4 w-4 text-gray-600" />
            <span>{selectedCity}</span>
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
          </button>

          {isOpen && (
            <div className="absolute w-36 bg-white shadow-xl border rounded-lg mt-2 z-10">
              {cities.map((city, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setSelectedCity(city);
                    setIsOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-gray-100 ${
                    city === selectedCity ? "bg-gray-100 font-semibold" : ""
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-6 items-center">

          {/* Normal Tabs */}
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => onTabChange(tab)}
              className={`font-medium hover:text-gray-200 transition ${
                activeTab === tab ? "border-b-2 border-white pb-1" : ""
              }`}
            >
              {tab}
            </button>
          ))}

          {/* ❤️ Liked Products */}
          {user && (
            <button
              onClick={() => onTabChange("Liked")}
              className="relative flex items-center text-white hover:text-gray-200 transition"
            >
              <Heart className="w-6 h-6" />

              {/* Badge (optional) */}
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {user?.likedCount || 0}
              </span>
            </button>
          )}

        </nav>

        {/* Login / User Menu */}
        <div className="relative" ref={userMenuRef}>
          {!user ? (
            <button
              onClick={() => setIsLoginOpen(true)}
              className="bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition"
            >
              Sign In
            </button>
          ) : (
            <div>
              <button
                onClick={(e) => {e.stopPropagation();   // ⭐ Prevent dropdown from closing
              setShowUserMenu(!showUserMenu);}}
              className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-100 transition">
                <FiUser />
                <span>{user.name}</span>
                <ChevronDown className={`h-4 w-4 transition-transform ${showUserMenu ? "rotate-180" : ""}`} />
              </button>

                {showUserMenu && (
                <div
                  className="absolute right-0 mt-2 bg-white text-gray-800 rounded-md shadow-lg w-44 py-2 z-50"
                  onClick={(e) => e.stopPropagation()} > 
                    {/* Edit Profile */}
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        setIsEditOpen(true); 
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                    >
                      <FiUser className="w-4 h-4" /> Edit Profile
                    </button>
                    {/* Reset Password */}
                    <button
                      onClick={() => {
                        setShowUserMenu(false);
                        setIsPasswordModalOpen(true);    // <-- open modal
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                    >
                       <FiLock className="w-4 h-4" />Reset Password
                    </button>
                    {/* Logout */}
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 text-red-600"
                    >
                      <LogOut className="w-4 h-4" /> Logout
                    </button>
                  </div>
                )}
            </div>
          )}
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onLoginSuccess={(userData) => {
          setUser(userData);
          setIsLoginOpen(false);
        }}
      />
      {/* Edit User Popup */}
      {isEditOpen && user && (
        <EditProfile
          user={user}
          onClose={() => setIsEditOpen(false)}
          onUpdate={(updatedUser) => {
            setUser(updatedUser);                      // update header UI immediately
            localStorage.setItem("user", JSON.stringify(updatedUser));
            setIsEditOpen(false);
          }}
        />
      )}

      {/* Reset Password Modal */}
      {isPasswordModalOpen && (
        <ResetPasswordPopup onClose={() => setIsPasswordModalOpen(false)} />
      )}
    </header>
  );
}
