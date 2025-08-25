import React from "react";
import storyImage from "../../assets/AboutOne/discussionImage.jpg";
import starsImage from "../../assets/AboutOne/manstars.jpg";
import storyLandingData from "./storyData";

const OurStory = () => {
  return (
    <>
      {/* Main Section */}
      <section
        className="bg-cyan-50 dark:bg-black px-6 py-20 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        {/* Left side images */}
        <div className="relative flex justify-center lg:justify-start">
          <img
            src={storyImage}
            alt="Discussion"
            className="w-full max-w-[500px] rounded-2xl shadow-lg object-cover"
          />
          <img
            src={starsImage}
            alt="Man with stars"
            className="absolute -bottom-10 left-1/2 -translate-x-1/2 
            w-[220px] sm:w-[260px] md:w-[300px] rounded-2xl shadow-xl 
            hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Right side content */}
        <div className="text-center lg:text-left">
          <h2 className="text-sm sm:text-base md:text-lg dark:text-yellow-400 text-cyan-600 font-semibold uppercase tracking-wide">
            Our Story
          </h2>

          <h3 className="font-bold dark:text-white text-gray-900 text-3xl sm:text-4xl lg:text-5xl mt-3 leading-snug">
            Limitless learning and <br /> more possibilities
          </h3>

          <p className="mt-5 text-gray-600 dark:text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
            We believe in education that inspires growth, builds confidence, and
            opens opportunities. Our journey started with a mission to create
            accessible learning for everyone, and today we empower thousands of
            learners across the globe.
          </p>

          {/* Stats section */}
          <div className="mt-10 flex flex-wrap justify-center lg:justify-start gap-8 text-center">
            <div>
              <span className="text-4xl sm:text-5xl font-bold text-yellow-500">
                1.3K
              </span>
              <p className="uppercase text-sm mt-1 text-gray-700 dark:text-gray-300">
                Finished Seasons
              </p>
            </div>

            <div className="hidden sm:block border-l-2 border-yellow-500" />

            <div>
              <span className="text-4xl sm:text-5xl font-bold text-yellow-500">
                7.8K
              </span>
              <p className="uppercase text-sm mt-1 text-gray-700 dark:text-gray-300">
                Enrolled Students
              </p>
            </div>

            <div className="hidden sm:block border-l-2 border-yellow-500" />

            <div>
              <span className="text-4xl sm:text-5xl font-bold text-yellow-500">
                100%
              </span>
              <p className="uppercase text-sm mt-1 text-gray-700 dark:text-gray-300">
                Job Placement
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Section */}
      <section className="px-4 mt-20">
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 bg-gray-900 dark:bg-black text-white py-14 px-6 lg:px-12 rounded-2xl shadow-lg"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          {storyLandingData.map((item, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-800 dark:hover:bg-gray-950 transition duration-300"
            >
              <img
                src={item.image}
                alt={item.heading}
                className="w-12 h-12 flex-shrink-0 rounded-lg shadow-md"
              />
              <div>
                <h3 className="font-semibold text-lg">{item.heading}</h3>
                <p className="text-sm text-gray-300 mt-1 leading-relaxed">
                  {item.paragraph}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default OurStory;
