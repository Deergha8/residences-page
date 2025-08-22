import { motion } from "framer-motion";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { User, Mail, Phone } from "lucide-react";
import heroImage from "../src/assets/heroimg.jpg";

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  return (
    <section
      ref={ref}
      className="relative w-full h-[90vh] flex flex-col justify-between bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
    
      <div className="absolute inset-0 bg-black/50"></div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4 mt-20"
      >
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white max-w-4xl mx-auto leading-snug">
          A{" "}
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#CC9728] to-[#DCD57E]">
            never-before
          </span>{" "}
          bespoke lifestyle experience
        </h1>
      </motion.div>

      <motion.form
  initial={{ opacity: 0, y: 40 }}
  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
  transition={{ duration: 1 }}
  className="relative z-10 max-w-6xl mx-auto w-full px-4 mb-8"
>
  <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-xl p-4 flex flex-col sm:flex-row gap-4 items-center">
    
    <div className="flex items-center gap-2 w-full sm:w-1/3 bg-gray-100 px-3 py-2 rounded-lg h-12">
      <User className="text-gray-500 w-5 h-5" />
      <input
        type="text"
        placeholder="Your Name"
        className="bg-transparent outline-none w-full text-gray-800 placeholder-gray-500"
      />
    </div>

    
    <div className="flex items-center gap-2 w-full sm:w-1/3 bg-gray-100 px-3 py-2 rounded-lg h-12">
      <Mail className="text-gray-500 w-5 h-5" />
      <input
        type="email"
        placeholder="Your Email"
        className="bg-transparent outline-none w-full text-gray-800 placeholder-gray-500"
      />
    </div>

   
    <div className="flex items-center gap-2 w-full sm:w-1/3 bg-gray-100 px-3 py-2 rounded-lg h-12">
      <Phone className="text-gray-500 w-5 h-5" />
      <input
        type="tel"
        placeholder="Your Phone"
        className="bg-transparent outline-none w-full text-gray-800 placeholder-gray-500"
      />
    </div>

    
    <button
      type="submit"
      className="flex items-center justify-center h-12 px-6 rounded-lg text-white font-semibold shadow-lg bg-gradient-to-r from-[#CC9728] to-[#DCD57E] hover:opacity-90 transition whitespace-nowrap"
    >
      Enquire Now
    </button>
  </div>
</motion.form>
    </section>
  );
}
