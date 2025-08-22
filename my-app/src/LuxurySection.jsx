import { Gem } from "lucide-react";
import { motion } from "framer-motion";
import luxuryImg from "../src/assets/luxury.jpg"; 

export default function LuxurySection() {
  return (
    <section className="w-full bg-[#1E2938] relative overflow-hidden">
      
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-[#ffffff22] to-transparent"></div>

      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center relative z-10">
        
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="text-white"
        >
          <h1 className="text-2xl md:text-4xl font-semibold leading-snug mb-6">
            Experience unparalleled
            <br />
            luxury with a global icon
            <br />
            now enriching Eastern India.
          </h1>
          <p className="text-gray-300 leading-relaxed text-base md:text-lg mb-8">
            Residences sets new benchmarks in quality, aesthetics, and customer
            satisfaction by blending the global prestige and style of Fashion TV
            into luxury living. It offers exceptional experiences for those who
            value fashion and an opulent lifestyle, inviting you to a realm where
            fashion and home converge, beautifully inspiring and enhancing the
            lives of discerning individuals and businesses.
          </p>

          
          <div className="relative">
            <Gem
              className="w-10 h-10"
              style={{
                stroke: "url(#diamond-gradient)",
                strokeWidth: 1.5,
              }}
            />
           
            <svg width="0" height="0">
              <defs>
                <linearGradient id="diamond-gradient" x1="0" y1="0" x2="1" y2="1">
                  <stop stopColor="#D8C369" offset="0%" />
                  <stop stopColor="#D8C369" offset="100%" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        </motion.div>

        
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src={luxuryImg}
            alt="Luxury"
            className="rounded-2xl shadow-lg w-full max-w-xl md:max-w-2xl object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
