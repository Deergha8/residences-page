import React from "react";
import { Diamond } from "lucide-react";

export default function MapSection() {
  const legends = {
    "GROUND FLOOR": [
      "Main Gate",
      "Greenery Garden",
      "Service Access",
      "Retail Entrance",
      "Joging Track & Bike Lane",
      "Multisport Court (Tennis+Futsal)",
      "Tree House",
      "Floating Pavilion",
      "Butterfly Garden",
      "Yoga Lawn",
      "Amphitheatre",
      "Feature Deck",
      "Board Walk",
      "Pocket Seating",
      "Meandering Walkway",
      "Sunken Court",
      "Event Lawn",
    ],
    PODIUM: [
      "Feature Pavilion",
      "Audience Walkway",
      "Step Garden",
      "VIP Seating",
      "Water Feature",
      "Grotto Seat",
      "Fashion Event Lawn",
      "Fashion TV Sculpture",
      "Catwalk",
    ],
    "CLUB ROOF": [
      "Panoramic Jacuzzi",
      "Lap Pool",
      "Party Lawn",
      "Party Pavilion",
      "Social Dining",
      "Stair to Sky Pool",
      "Viewing Sky Pool",
      "Slider",
      "Leisure Pool",
      "Resting Cabana",
      "Pool Lounger",
    ],
  };

  return (
    <section className="w-full bg-[#0F172A] py-10 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-10">
        
        
        <div className="w-full lg:w-2/3">
          <img
            src="../src/assets/mapimgb.png" 
            alt="Project Map"
            className="w-full rounded-lg"
          />
        </div>

        
        <div className="w-full lg:w-1/3 flex flex-col items-center lg:items-start text-center lg:text-left">
          {/* Logo */}
          <img
            src="../src/assets/logo.png" 
            alt="Residences Logo"
            className="w-32 h-auto mb-4"
          />
          <h2 className="text-xl font-semibold bg-gradient-to-r from-[#D8C369] to-[#E4D28D] bg-clip-text text-transparent mb-6">
            RESIDENCES
          </h2>

          
          {Object.entries(legends).map(([title, items], idx) => (
            <div key={idx} className="mb-6 w-full">
              <h3 className="text-lg font-bold text-yellow-400 border-b border-yellow-600 mb-3 pb-1">
                {title}
              </h3>
              <ul className="space-y-2">
                {items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-300">
                    <Diamond size={16} className="text-yellow-400" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
