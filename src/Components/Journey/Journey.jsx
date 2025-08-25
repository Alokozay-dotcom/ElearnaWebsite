import React from "react";
import anyTime from "../../assets/home1/anything.svg";
import saveMoney from "../../assets/home1/savmoney.svg";
import flexible from "../../assets/home1/flexible.svg";
import unlimitted from "../../assets/home1/unlimited.svg";

const JourneyData = [
  {
    imgage: anyTime,
    heading: "Learn anything",
    paragraph: "Lorem ipsum dolor sit amet conse non quis id viverra id proin.",
  },
  {
    imgage: saveMoney,
    heading: "Save money",
    paragraph: "Lorem ipsum dolor sit amet conse non quis id viverra id proin.",
  },
  {
    imgage: flexible,
    heading: "Flexible courses",
    paragraph: "Lorem ipsum dolor sit amet conse non quis id viverra id proin.",
  },
  {
    imgage: unlimitted,
    heading: "Unlimited certificate",
    paragraph: "Lorem ipsum dolor sit amet conse non quis id viverra id proin.",
  },
];

const Journey = () => {
  return (
    <section className="dark:bg-black py-20 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Header */}
      <div
        data-aos="fade-up"
        data-aos-delay="300"
        className="max-w-4xl mx-auto text-center"
      >
        <h1 className="text-2xl sm:text-3xl font-semibold text-gray-900 dark:text-white">
          Why we are
        </h1>
        <h2 className="text-3xl sm:text-4xl font-bold mt-3 text-gray-800 dark:text-white">
          Elevate your professional journey
        </h2>
        <p className="mt-3 text-gray-500 dark:text-gray-300">
          Lorem ipsum dolor sit amet consectetur. Pellentesque id quam mauris
          mus.
          <br /> Vitae diam dolor lacus amet integer ut.
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-10 max-w-6xl mx-auto">
        {JourneyData.map((item, index) => (
          <div
            key={index}
            className="bg-white dark:bg-black dark:border dark:border-green-400 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 p-6 text-center flex flex-col items-center"
          >
            <img
              src={item.imgage}
              alt={item.heading || `Journey Image ${index + 1}`}
              className="w-20 h-20 object-contain mb-4 dark:bg-white dark:rounded-full p-2"
            />
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              {item.heading}
            </h3>
            <p className="text-sm mt-2 text-gray-600 dark:text-gray-300">
              {item.paragraph}
            </p>
          </div>
        ))}
      </div>

      {/* Call to Action Section */}
      <div className="max-w-4xl mx-auto mt-16 bg-yellow-500 dark:bg-black dark:border dark:border-green-500 rounded-lg p-6 grid grid-cols-1 sm:grid-cols-2 items-center gap-4">
        <h5 className="text-2xl sm:text-3xl font-bold text-black dark:text-white">
          Are you ready to start <br /> your journey?
        </h5>
        <div className="flex flex-col sm:flex-row gap-4 justify-center sm:justify-end">
          <button className="px-6 py-3 bg-black text-white dark:bg-yellow-500 dark:text-black rounded transition-transform duration-300 hover:scale-95">
            Browse Courses
          </button>
          <button className="px-6 py-3 bg-white text-black dark:bg-yellow-500 dark:text-black border border-black rounded transition-transform duration-300 hover:scale-95">
            Become A Teacher
          </button>
        </div>
      </div>
    </section>
  );
};

export default Journey;
