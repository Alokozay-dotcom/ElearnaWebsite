import React from "react";
import career from "../../assets/CardsImages/career.webp";
import career2 from "../../assets/CardsImages/career2.webp";
import development from "../../assets/CardsImages/development.webp";
import teaching from "../../assets/CardsImages/teaching.webp";
import development2 from "../../assets/CardsImages/development2.webp";
import manteaching from "../../assets/CardsImages/manteaching.webp";
import { TiArrowRight } from "react-icons/ti";
import { Link } from "react-router-dom";

const cardData = [
  {
    image: career,
    title: "Career",
    description: "Improve knowledge retention with visual learning",
    date: "July 4, 2025",
  },
  {
    image: development,
    title: "Development",
    description: "Master online learning with proven strategies",
    date: "July 4, 2025",
  },
  {
    image: teaching,
    title: "Teaching",
    description: "How to enhance your learning experience today",
    date: "July 4, 2025",
  },
  {
    image: career2,
    title: "Career",
    description: "The evolution of teaching tools in the 21st century",
    date: "July 4, 2025",
  },
  {
    image: development2,
    title: "Development",
    description: "The role of parental involvement in academic achievement",
    date: "July 4, 2025",
  },
  {
    image: manteaching,
    title: "Teaching",
    description: "The role of technology in modern classroom",
    date: "July 4, 2025",
  },
];

const Cards = () => {
  return (
    <>
      {/* Card Grid */}
      <div className="mt-12 px-4 sm:px-8 lg:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {cardData.map((data, index) => (
          <div
            key={index}
            className="group dark:border dark:border-green-500 relative bg-white dark:bg-gray-900 rounded-2xl shadow-md overflow-hidden border border-gray-100  transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl"
            data-aos="fade-up"
            data-aos-delay={`${index * 100}`} // stagger animation
          >
            {/* Image */}
            <div className="overflow-hidden">
              <img
                className="w-full h-56 sm:h-64 md:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
                src={data.image}
                alt={data.title}
              />
            </div>

            {/* Card Body */}
            <div className="p-6 flex flex-col h-full">
              <p className="text-xs uppercase tracking-widest text-blue-600 dark:text-yellow-400 font-bold">
                {data.title}
              </p>
              <p className="mt-3 text-gray-800 dark:text-gray-200 font-medium text-base leading-relaxed">
                {data.description}
              </p>
              <h2 className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                {data.date}
              </h2>
            </div>
          </div>
        ))}
      </div>

      {/* Next Section */}
      <div
        className="mt-14 mb-12 flex items-center justify-center gap-3"
        data-aos="fade-up"
        data-aos-delay="600"
      >
        <h3 className="tracking-widest font-semibold uppercase text-gray-700 dark:text-gray-200">
          Next
        </h3>
        <Link
          to="/"
          className="flex items-center gap-1 text-lg font-semibold text-blue-600 dark:text-blue-400 hover:underline"
        >
          <TiArrowRight className="text-2xl" />
        </Link>
      </div>
    </>
  );
};

export default Cards;
