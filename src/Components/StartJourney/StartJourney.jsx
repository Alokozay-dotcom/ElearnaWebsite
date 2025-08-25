import React from "react";
import bgImage from "../../assets/journeyimage/startjourney.webp";

const StartJourney = () => {
  return (
    <section
      className="relative py-16 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden bg-gray-300 bg-cover bg-center dark:bg-black dark:border dark:border-green-500 dark:rounded-md"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0 bg-black/40 dark:bg-black/60 rounded-md"></div>

      {/* Centered container to prevent overflow */}
      <div className="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-8 text-center lg:text-left">
        {/* Text */}
        <div className="flex-1">
          <h1
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-snug"
            data-aos="fade-right"
            data-aos-delay="100"
          >
            Are you ready to start <br /> your journey?
          </h1>
        </div>

        {/* Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto justify-center lg:justify-start mt-4"
          data-aos="fade-left"
          data-aos-delay="300"
        >
          <button className="w-full sm:w-60 h-14 border border-white rounded text-white font-semibold shadow-lg transform transition-transform duration-300 hover:scale-95">
            Browse Courses
          </button>
          <button className="w-full sm:w-60 h-14 bg-yellow-400 rounded text-black font-semibold shadow-lg transform transition-transform duration-300 hover:scale-95">
            Become an Instructor
          </button>
        </div>
      </div>
    </section>
  );
};

export default StartJourney;
