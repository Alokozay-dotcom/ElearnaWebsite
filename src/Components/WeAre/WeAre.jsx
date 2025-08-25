import React from "react";
import weAreCardData from "./WeAreData";

const WeAre = () => {
  return (
    <section
      className="px-6 lg:px-12 py-24 bg-white dark:bg-black dark:text-white"
      data-aos="fade-up"
      data-aos-delay="300"
    >
      {/* Section Heading */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-base uppercase tracking-wider text-gray-600 dark:text-gray-400">
          Why We Are
        </h1>
        <p className="font-semibold text-2xl sm:text-3xl mt-4 leading-relaxed text-gray-900 dark:text-white">
          We believe in our good education and development system <br />
          and we know how to work together to reach <br />
          greater success
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {weAreCardData.map((item, index) => (
          <div
            key={index}
            className="group bg-white dark:bg-gray-900 rounded-2xl shadow-md hover:shadow-2xl border border-gray-100 dark:border-green-500 
                       transition-all duration-500 hover:-translate-y-2 p-6 flex flex-col justify-between relative overflow-hidden"
          >
            <div>
              <h2 className="font-bold text-4xl text-blue-700 dark:text-green-400">
                {item.number}
              </h2>
              <h3 className="mt-4 font-semibold text-lg dark:text-white">
                {item.heading}
              </h3>
              <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {item.paragraph}
              </p>
            </div>

            {/* Button on hover */}
            <button
              className="mt-6 bg-blue-600 dark:bg-green-500 px-5 py-2 text-white dark:text-black font-medium rounded-md 
                         opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 
                         transition-all duration-500"
            >
              Get Started
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WeAre;
