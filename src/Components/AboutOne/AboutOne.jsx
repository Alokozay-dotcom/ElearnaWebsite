import React from "react";
import backgroundImage from "../../assets/AboutOne/homebg.avif";

const AboutOne = () => {
  return (
    <>
      <section
        className="relative mt-5  bg-cyan-800 w-full min-h-screen flex items-center justify-center px-6 lg:px-12 
        bg-cover bg-center bg-no-repeat 
        dark:bg-black"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/50 dark:bg-black/70" />

        {/* Content */}
        <div
          className="relative z-10 text-center max-w-3xl mx-auto"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <h2 className="text-lg sm:text-xl md:text-2xl text-yellow-400 tracking-widest uppercase font-bold mb-4">
            About Us
          </h2>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-snug">
            You’re sincerely <br />
            <span className="text-yellow-400">determined to grow</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-gray-200 dark:text-gray-300 max-w-2xl mx-auto">
            We are committed to helping you unlock your true potential with the
            right guidance, modern learning techniques, and endless growth
            opportunities. Join us and be part of a community that thrives
            together.
          </p>

          {/* Buttons */}
          <div className="mt-8 mb-3 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-yellow-400 text-black font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-95 transition duration-300">
              Explore More
            </button>
            <button className="px-6 py-3 border border-white text-white font-semibold rounded-xl shadow-md hover:bg-white hover:text-black hover:scale-95 transition duration-300">
              Join Us
            </button>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutOne;
