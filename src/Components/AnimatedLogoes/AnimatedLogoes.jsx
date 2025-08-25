import React from "react";
import leaf from "../../assets/home1/lefe.svg";
import BImage from "../../assets/home1/B.svg";
import shopia from "../../assets/home1/shopia.svg";
import AegImage from "../../assets/home1/aeg.svg";
import carla from "../../assets/home1/carla.svg";
import { motion as Motion } from "framer-motion";
const animationData = [
  { image: leaf },
  { image: BImage },
  { image: shopia },
  { image: AegImage },
  { image: carla },
];

const AnimatedLogoes = () => {
  return (
    <>
      {/* Animated Logos Section */}

      {/* Animated Logos Section */}
      <div className="px-6 dark:bg-black  pt-3 justify-center items-center mb-5 bg-cyan-950 text-white lg:px-12  bg-gr overflow-hidden">
        <h1 className="text-center mb-5">
          Learn from 350+ leading universities and companies with us.
        </h1>

        <div className="relative w-full overflow-hidden">
          <Motion.div
            className="flex"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            }}
          >
            {/* Duplicate the array to avoid gaps */}
            {[...animationData, ...animationData].map((animatdata, index) => (
              <div key={index} className="flex-shrink-0 p-4">
                <img
                  src={animatdata.image}
                  alt="animationImages"
                  className="w-24 h-24 object-contain"
                />
              </div>
            ))}
          </Motion.div>
        </div>
      </div>
    </>
  );
};

export default AnimatedLogoes;
