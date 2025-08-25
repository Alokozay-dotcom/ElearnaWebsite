import React from "react";
import redCircle from "../../assets/AboutOne/redcircle.svg";
import womenImage from "../../assets/AboutOne/womancomputer.jpg";
import videoFile from "../../assets/AboutOne/videoAbout.mp4";

const PersonalizeLearning = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 px-6 lg:px-12 py-20 bg-white dark:bg-black">
      {/* Left Section - Media */}
      <div className="relative flex justify-center items-center">
        {/* Background Red Circle */}
        <img
          src={redCircle}
          alt="Red Circle"
          className="w-64 h-64 object-contain animate-pulse opacity-80"
        />

        {/* Video in center */}
        <video
          src={videoFile}
          loop
          autoPlay
          muted
          controls
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
                     h-[380px] w-72 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700"
        />

        {/* Woman image floating on side */}
        <img
          src={womenImage}
          alt="Woman using computer"
          className="absolute bottom-0 right-[-50px] w-48 h-64 object-cover rounded-xl shadow-lg hidden lg:block"
        />
      </div>

      {/* Right Section - Content */}
      <div className="lg:ml-12">
        <h4 className="uppercase text-sm font-semibold text-gray-500 dark:text-gray-400 tracking-wide">
          What we offer
        </h4>
        <h2 className="text-3xl lg:text-4xl font-bold leading-snug mt-3 text-gray-900 dark:text-white">
          Personalized learning for your ambitions
        </h2>
        <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur. Pellentesque id quam mauris
          mus. Vitae diam dolor lacus amet integer ut.
        </p>

        {/* Features List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 mt-6 text-gray-800 dark:text-white">
          <p className="font-semibold">• Skill-based instruction</p>
          <p className="font-semibold">• Analytics and insights</p>
          <p className="font-semibold">• Global certification</p>
          <p className="font-semibold">• Customizable courses</p>
        </div>

        {/* Call to Action */}
        <div
          className="bg-gray-100 dark:bg-gray-900 dark:border dark:border-green-500 
                        p-6 mt-10 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between 
                        gap-4 shadow-lg"
        >
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Still have questions?
            </h3>
            <p className="text-gray-600 text-sm dark:text-gray-400 mt-1">
              Lorem ipsum dolor sit amet conse ipsum blandit etiam aliquam.
            </p>
          </div>
          <button
            className="px-6 py-2 bg-[#062d27] text-white rounded-md hover:scale-95 transition-transform duration-300 
                             dark:bg-green-500 dark:text-black font-medium"
          >
            Get Started
          </button>
        </div>
      </div>
    </section>
  );
};

export default PersonalizeLearning;
