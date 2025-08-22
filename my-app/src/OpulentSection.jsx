import { motion } from "framer-motion";
import boyImage from "../src/assets/boy3.png"; 
import bgImage from "../src/assets/bg-pattern.jpg"; 

export default function OpulentSection() {
  return (
    <section
      className="relative w-full py-16 bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="relative z-10 max-w-7xl mx-auto flex items-end justify-center px-6">
       
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
          className="flex justify-center w-full"
        >
          <img
            src={boyImage}
            alt="Opulent Living"
            className="w-64 sm:w-80 lg:w-96 object-contain drop-shadow-xl relative -mb-16"
          />
        </motion.div>
      </div>
    </section>
  );
}
