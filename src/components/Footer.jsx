import { useState } from "react";
import { SiYoutube } from "react-icons/si";
import { BsInstagram } from "react-icons/bs";
import AddJewelry from "./AddCloth";

export default function Footer() {
  const [isAddOpen, setIsAddOpen] = useState(false); // modal state

  return (
    <>
      <footer className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center">
          {/* Left side */}
          <div className="text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} MyWebsite. All rights reserved.
          </div>

          {/* Right side - social icons + Add Jewelry button */}
          <div className="flex space-x-4 items-center">
            <a
              href="#"
              className="hover:text-gray-300 transition-colors"
              aria-label="Facebook"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.522-4.477-10-10-10S2 6.478 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987H7.898v-2.891h2.54V9.845c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.462h-1.26c-1.243 0-1.63.771-1.63 1.562v1.875h2.773l-.443 2.891h-2.33v6.987C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>

            <a
              href="#"
              className="hover:text-gray-300 transition-colors"
              aria-label="Twitter"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.34-1.6.57-2.46.68a4.301 4.301 0 0 0 1.88-2.37 8.59 8.59 0 0 1-2.72 1.03 4.28 4.28 0 0 0-7.3 3.9A12.16 12.16 0 0 1 3.16 4.5a4.28 4.28 0 0 0 1.32 5.72 4.25 4.25 0 0 1-1.94-.54v.06a4.28 4.28 0 0 0 3.43 4.2 4.28 4.28 0 0 1-1.93.07 4.28 4.28 0 0 0 3.99 2.97A8.58 8.58 0 0 1 2 19.54a12.11 12.11 0 0 0 6.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.37-.01-.56A8.72 8.72 0 0 0 24 4.56a8.54 8.54 0 0 1-2.54.7z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/fitwithme626"
              className="hover:text-pink-500 transition-colors"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <BsInstagram className="w-6 h-6" />
            </a>

            <a
              href="https://youtube.com/@its_nishukumari?si=UJEuNyPMrLG9heCa"
              className="hover:text-red-600 transition-colors"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <SiYoutube className="w-6 h-6" />
            </a>

            {/* ✅ Add Jewelry Button */}
            <button
              onClick={() => setIsAddOpen(true)}
              className="ml-4 bg-white text-orange-600 font-semibold px-4 py-1 rounded-full hover:bg-gray-100 transition"
            >
              + Add Jewelry
            </button>
          </div>
        </div>
      </footer>

      {/* ✅ Modal for AddJewelry */}
      {isAddOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50"
          onClick={() => setIsAddOpen(false)} // close when click outside
        >
          <div
            className="relative bg-white rounded-xl p-6 max-w-3xl w-full shadow-lg overflow-y-auto max-h-[90vh]"
            onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
          >
            {/* Close Button */}
            <button
              className="absolute top-2 right-4 text-gray-600 hover:text-red-500 text-2xl font-bold"
              onClick={() => setIsAddOpen(false)}
            >
              ✕
            </button>

            {/* AddJewelry Form */}
            <AddJewelry />
          </div>
        </div>
      )}
    </>
  );
}
