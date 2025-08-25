import React, { useState, useEffect } from "react";
import bgImage from "../../assets/background-nav/bgimage1.webp";

const Hero = () => {
  const [darkMode, setDarkMode] = useState(false);

  // Dark/Light mode toggle
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div
      className="relative bg-no-repeat bg-cover bg-center transition-colors duration-500"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 dark:bg-black/70"></div>

      {/* Dark/Light Mode Toggle */}
      <div className="absolute top-4 right-4 z-50">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-4 py-2 rounded-full shadow-md bg-yellow-400 dark:bg-gray-800 text-black dark:text-white hover:scale-105 transition-transform"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 px-4 sm:px-8 md:px-20 lg:px-32 py-24 sm:py-32 md:py-40 text-center md:text-left">
        <h2
          className="tracking-wide mt-10 text-yellow-400 font-semibold text-base sm:text-lg md:text-xl lg:text-2xl mb-4"
          data-aos="fade-down"
          data-aos-delay="100"
        >
          News and Journals
        </h2>

        <h3
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-tight text-white dark:text-gray-100 drop-shadow-lg"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          Planning to transition to a new career?
        </h3>

        <p
          className="mt-6 text-sm sm:text-base md:text-lg lg:text-xl text-gray-200 dark:text-gray-300 max-w-2xl mx-auto md:mx-0"
          data-aos="fade-up"
          data-aos-delay="500"
        >
          Discover the latest insights, strategies, and success stories to help
          you make a confident career move in today’s fast-changing world.
        </p>

        {/* CTA Buttons */}
        <div
          className="mt-8 flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start"
          data-aos="fade-up"
          data-aos-delay="700"
        >
          <button className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-full hover:bg-yellow-500 transition shadow-md">
            Get Started
          </button>
          <button className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-black transition shadow-md">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
