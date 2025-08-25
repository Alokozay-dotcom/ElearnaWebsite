import React from "react";
import womanCircle from "../../assets/AboutOne/mencircle.jpg";
import manStars from "../../assets/AboutOne/manstars.jpg";

const Instructor = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-6 lg:px-12 py-20 bg-white dark:bg-black">
      {/* Left Content */}
      <div className="space-y-6">
        <h1 className="font-bold text-3xl lg:text-4xl text-gray-900 dark:text-white text-center lg:text-left">
          Become an Instructor
        </h1>
        <p className="leading-relaxed text-gray-600 dark:text-gray-300 text-center lg:text-left max-w-xl mx-auto lg:mx-0">
          Lorem ipsum dolor sit amet consectetur. Sed ultricies fames
          scelerisque urna quis semper amet. Nisl tincidunt tortor nullam est
          nec commodo orci dictum in. Lorem consectetur donec purus sagittis.
        </p>
        <div className="flex justify-center lg:justify-start">
          <button
            className="px-6 py-3 bg-[#062d27] text-white rounded-md font-medium shadow-md 
                             transition-transform duration-300 hover:scale-95
                             dark:bg-green-500 dark:text-black dark:border dark:border-green-400"
          >
            Start Teaching Today
          </button>
        </div>
      </div>

      {/* Right Images */}
      <div className="relative flex justify-center items-center">
        {/* Main Image */}
        <img
          src={womanCircle}
          alt="Woman Circle"
          className="w-full max-w-[500px] rounded-xl shadow-xl border border-gray-200 dark:border-green-500"
        />
        {/* Overlay Image */}
        <img
          src={manStars}
          alt="Man with Stars"
          className="absolute bottom-[-20px] right-10 w-40 h-40 rounded-full shadow-lg border-4 border-white dark:border-green-500"
        />
      </div>
    </section>
  );
};

export default Instructor;
