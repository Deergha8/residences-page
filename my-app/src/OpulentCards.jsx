import React, { useRef } from "react";
import Slider from "react-slick";
import { motion, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const cards = [
  { id: 1, img: "../src/assets/card1.jpg", title: "8 Acre offering" },
  { id: 2, img: "../src/assets/card2.jpg", title: "4 Towers in Phase I Towers (G+13) with interconnected green bridges" },
  { id: 3, img: "../src/assets/card3.png", title: "Featuring 3 & 4 BHK AC Homes" },
  { id: 4, img: "../src/assets/card4.jpg", title: "F Designed Residences with ample green" },
  { id: 5, img: "../src/assets/card5.png", title: "Interconnected Green Spaces* at Roof Level with curated experiences" },
  { id: 6, img: "../src/assets/card6.png", title: "Expansive Roof Top with designated Active & Passive Zones with exclusive experiences" },
  { id: 7, img: "../src/assets/card7.png", title: "Iconic Club featuring first of its kind 2 tier swimming pool featuring signature experiences" },
];

export default function OpulentCardsSlider() {
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: false, margin: "-10% 0px" });

  const settings = {
    dots: false,
    infinite: true,
    speed: 700,
    slidesToShow: 3, 
    slidesToScroll: 1,
    autoplay: false,
    arrows: false,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } }, 
      { breakpoint: 1024, settings: { slidesToShow: 2 } }, 
      { breakpoint: 640, settings: { slidesToShow: 1 } },  
    ],
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-gradient-to-b from-[#1E2938] to-[#0F172A] py-16 px-4 sm:px-6"
    >
      <div className="max-w-7xl mx-auto text-center">
       
        <h2 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#D8C369] to-[#E4D28D] mb-12">
          Opulent Living<br />Redefined
        </h2>

        <div className="relative">
          <Slider ref={sliderRef} {...settings}>
            {cards.map((card) => (
              <div key={card.id} className="px-3 lg:px-4">
                <motion.div
                  initial={false}
                  animate={inView ? { y: 0, opacity: 1 } : { y: 32, opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="bg-white/5 rounded-2xl overflow-hidden shadow-lg backdrop-blur-sm"
                >
                  {/* Image */}
                  <div className="relative overflow-hidden h-[18rem] md:h-[20rem] lg:h-[22rem]">
                    <motion.img
                      src={card.img}
                      alt={card.title}
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  
                  <div className="p-4 text-center">
                    <h3 className="text-base sm:text-lg font-semibold text-white">
                      {card.title}
                    </h3>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>

         
          <button
            onClick={() => sliderRef.current?.slickPrev()}
            className="absolute left-0 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-white text-black p-3 rounded-full shadow-lg hover:scale-105 transition z-10"
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={() => sliderRef.current?.slickNext()}
            className="absolute right-0 translate-x-1/2 top-1/2 -translate-y-1/2 bg-white text-black p-3 rounded-full shadow-lg hover:scale-105 transition z-10"
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
