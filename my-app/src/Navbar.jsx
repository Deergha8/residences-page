import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import logo from "../src/assets/logo.png";

export default function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-[#172030] via-gray-800 to-gray-900 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
        {/* Logo Only */}
        <div className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className="h-28 w-full rounded-full shadow-2xl"
          />
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          {/* Call Now Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-white/10 border border-white/20 px-5 py-2.5 rounded-xl shadow-md hover:bg-white/20 transition"
          >
            {/* Gradient Icon */}
            <Phone
              className="w-5 h-5"
              style={{
                stroke: "url(#gold-gradient)",
                strokeWidth: 2,
              }}
            />
            {/* Gradient text */}
            <span className="hidden sm:inline bg-clip-text text-transparent bg-gradient-to-r from-[#CC9728] to-[#DCD57E] font-semibold">
              Call Now
            </span>
            {/* Define the gradient for the icon */}
            <svg width="0" height="0">
              <defs>
                <linearGradient id="gold-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#CC9728" offset="0%" />
                  <stop stopColor="#DCD57E" offset="100%" />
                </linearGradient>
              </defs>
            </svg>
          </motion.button>

          {/* Register Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 rounded-xl font-semibold shadow-lg bg-white/10 border border-white/20 hover:bg-white/20 transition"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#CC9728] to-[#DCD57E]">
              Register
            </span>
          </motion.button>
        </div>
      </div>
    </nav>
  );
}
