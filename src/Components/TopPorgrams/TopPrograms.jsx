import React from "react";
import { FaStar } from "react-icons/fa";
import singlePageImage from "../../assets/home1/singlepageapp.webp";
import manWomenImage from "../../assets/home1/womencouch.webp";
import womenImage from "../../assets/home1/72.webp";
import ImageFour from "../../assets/home1/49.webp";

const TopPrograms = () => {
  const courses = [
    {
      name: "Management",
      image: singlePageImage,
      desc: "Crisis management and problem-solving strategies",
      review: 4.88,
      reviews: "210",
      lessons: "6 Lessons",
      enroll: "8k Enrolled",
      price: "Free",
      hoverTitle: "Building single page applications with Angular",
      hoverLessons: "6 Lessons",
      hoverEnrolled: "12k Enrolled",
      hoverDesc:
        "Learn how to design highly responsive and scalable single-page apps.",
    },
    {
      name: "Design",
      image: manWomenImage,
      desc: "Advanced Photoshop techniques for designers",
      review: 5.0,
      reviews: "1.2k",
      lessons: "8 Lessons",
      enroll: "25k Enrolled",
      price: "$200",
      hoverTitle: "Master advanced Photoshop skills",
      hoverLessons: "8 Lessons",
      hoverEnrolled: "25k Enrolled",
      hoverDesc:
        "Enhance your designs with high-end retouching and creative effects.",
    },
    {
      name: "Finance",
      image: womenImage,
      desc: "Operations management and process improvement",
      review: 5.0,
      reviews: "812",
      lessons: "12 Lessons",
      enroll: "28k Enrolled",
      price: "$140",
      hoverTitle: "Operations management mastery",
      hoverLessons: "12 Lessons",
      hoverEnrolled: "28k Enrolled",
      hoverDesc:
        "Improve efficiency and processes with proven financial strategies.",
    },
    {
      name: "Coding",
      image: ImageFour,
      desc: "Full-stack web development fundamentals",
      review: 4.92,
      reviews: "930",
      lessons: "10 Lessons",
      enroll: "18k Enrolled",
      price: "$320",
      hoverTitle: "Full-stack web dev fundamentals",
      hoverLessons: "10 Lessons",
      hoverEnrolled: "18k Enrolled",
      hoverDesc:
        "Master both frontend and backend development for modern applications.",
    },
  ];

  return (
    <section className="w-full dark:bg-black px-6 lg:px-12 py-10 bg-[#e5f3f8]">
      {/* Title */}
      <div className="text-center mb-10">
        <h1 className="text-2xl font-semibold dark:text-white text-gray-900">
          TRENDING COURSES
        </h1>
        <p className="text-xl md:text-3xl font-bold mt-3">
          Explore our top programs
        </p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1  sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {courses.map((course, index) => (
          <div
            key={index}
            className="relative dark:border-2 dark:border-green-500  bg-white dark:bg-gray-900 rounded-xl shadow-md overflow-hidden group hover:shadow-2xl transition-all duration-500"
          >
            {/* Image */}
            <div className="relative overflow-hidden">
              <img
                src={course.image}
                alt={course.name}
                className="h-[250px] w-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute top-4 right-4 bg-blue-600 text-white text-sm sm:text-base font-bold px-3 py-1 rounded-full shadow-lg">
                {course.price}
              </span>
            </div>

            {/* Default Content */}
            <div className="p-5">
              <p className="uppercase font-medium text-gray-500 dark:text-gray-300">
                {course.name}
              </p>
              <h2 className="font-bold text-black dark:text-white mb-2 line-clamp-2">
                {course.desc}
              </h2>
              <div className="flex items-center gap-1 text-yellow-500 text-sm">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={
                      i < Math.round(course.review) ? "" : "text-gray-300"
                    }
                  />
                ))}
                <span className="text-gray-700 dark:text-white ml-1">
                  {course.review.toFixed(2)}
                </span>
                <span className="text-gray-400 dark:text-white">
                  ({course.reviews})
                </span>
              </div>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-white/95 dark:bg-black dark:text-white backdrop-blur-sm flex flex-col p-5 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
              <h3 className="font-bold text-lg mb-2">{course.hoverTitle}</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-3">
                {course.hoverDesc}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                {course.hoverLessons} • {course.hoverEnrolled}
              </p>
              <div className="mt-auto flex gap-3">
                <button className="flex-1 px-4 py-2 bg-yellow-500 text-black font-semibold rounded hover:bg-yellow-400 transition">
                  View Details
                </button>
                <button className="flex-1 px-4 py-2 bg-black dark:bg-yellow-400 text-white dark:text-black font-semibold rounded hover:bg-gray-800 transition">
                  Enroll
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopPrograms;
