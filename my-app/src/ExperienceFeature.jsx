import { motion } from "framer-motion";
import { Diamond } from "lucide-react";

const features = [
  "Elevated living",
  "Floating Pavilion",
  "Greenery Garden",
  "Tree House",
  "Jogging Track & Bike Lane",
  "Multisport Court",
  "Yoga Lawn",
  "Amphitheatre",
  "Meandering Walkway",
  "Event Lawn",
  "Step Garden",
  "Gro o Seating",
  "Fashion Event Lawn",
  "Jacuzzi",
];

const cards = [
  { id: 1, img: "../src/assets/feature1.jpeg", title: features[0] },
  { id: 2, img: "../src/assets/feature2.jpeg", title: features[1] },
  { id: 3, img: "../src/assets/feature3.jpeg", title: features[2] },
  { id: 4, img: "../src/assets/feature4.jpeg", title: features[3] },
  { id: 5, img: "../src/assets/feature5.webp", title: features[4] },
  { id: 6, img: "../src/assets/feature6.jpeg", title: features[5] },
  { id: 7, img: "../src/assets/feature7.jpeg", title: features[6] },
  { id: 8, img: "../src/assets/feature8.jpg", title: features[7] },
  { id: 9, img: "../src/assets/feature9.jpeg", title: features[8] },
  { id: 10, img: "../src/assets/feature10.jpeg", title: features[9] },
  { id: 11, img: "../src/assets/feature11.jpeg", title: features[10] },
  { id: 12, img: "../src/assets/feature12.jpeg", title: features[11] },
  { id: 13, img: "../src/assets/feature13.jpeg", title: features[12] },
  { id: 14, img: "../src/assets/feature14.jpeg", title: features[13] },
];


const animations = [
  { y: 50, opacity: 0 },
  { x: -50, opacity: 0 },
  { x: 50, opacity: 0 },
  { scale: 0.8, opacity: 0 },
];

export default function ExperienceFeatures() {
  return (
    <section className="relative w-full bg-gradient-to-b from-[#1E2938] to-[#0F172A] py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-center text-3xl md:text-5xl font-bold mb-12 text-transparent bg-clip-text bg-gradient-to-r from-[#D8C369] to-[#E4D28D]">
          Experience
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={animations[idx % animations.length]}
              whileInView={{ x: 0, y: 0, scale: 1, opacity: 1 }}
              viewport={{ once: false, amount: 0.2 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative group rounded-2xl overflow-hidden shadow-lg cursor-pointer"
            >
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
              />

              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition duration-500"></div>

              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-500">
                <div className="text-center px-4">
                  <div className="flex items-center justify-center mb-2">
                    <Diamond className="w-6 h-6 text-transparent bg-clip-text bg-gradient-to-r from-[#D8C369] to-[#E4D28D]" />
                  </div>
                  <p className="text-lg font-medium text-white">
                    {card.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
