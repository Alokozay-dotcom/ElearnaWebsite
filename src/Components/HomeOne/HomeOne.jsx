import React from "react";
import bgImageFixed from "../../assets/home1/homebg.avif";
import leftSideImage from "../../assets/home1/leftimage.webp";
import { Link } from "react-router-dom";
// import plusImage from "../../assets/home1/15+.webp";

// import plusImage2 from "../../assets/home1/1500.avif";
import greenCircle from "../../assets/home1/greencircle.svg";
// import redcircle from "../../assets/home1/redcircle.svg";
import leaf from "../../assets/home1/lefe.svg";
import BImage from "../../assets/home1/B.svg";
import shopia from "../../assets/home1/shopia.svg";
import AegImage from "../../assets/home1/aeg.svg";
import carla from "../../assets/home1/carla.svg";
import creative from "../../assets/home1/webdevelopment.svg";
import finance from "../../assets/home1/finance.svg";
import itImage from "../../assets/home1/it.svg";
import DigitalImage from "../../assets/home1/Digita.svg";
import webDesign from "../../assets/home1/webdevelopment.svg";
import content from "../../assets/home1/content.svg";
import { motion as Motion } from "framer-motion";
import womencomputer from "../../assets/home1/womencomputer.webp";
import video from "../../assets/home1/video1.mp4";
import ring from "../../assets/home1/ring.svg";
import womenGraphicImage from "../../assets/home1/womenwithgraphic.webp";
import instructor from "../../assets/home1/instructor.webp";
import AllCourses from "../AllCourses/AllCourses";
import stars from "../../assets/home1/stars.svg";
import womencoach from "../../assets/home1/womencouch.webp";
import manwomen from "../../assets/home1/manwomen.webp";
import nineImage from "../../assets/home1/49.webp";
import thinkImage from "../../assets/home1/72.webp";
import fiftyPlusImage from "../../assets/home1/50.avif";
import headman from "../../assets/home1/headman.webp";
import headwomen from "../../assets/home1/headwomen.webp";
// import redBigCircle from "../../assets/home1/redhalfcircle.svg";
const animationData = [
  { image: leaf },
  { image: BImage },
  { image: shopia },
  { image: AegImage },
  { image: carla },
];

const cardData = [
  { image: itImage, title: "Creative web design", courses: "8 Courses" },
  { image: finance, title: "Finance accounting", courses: "10 Courses" },
  { image: creative, title: "IT and software", courses: "5 Courses" },
  { image: DigitalImage, title: `Digital Marketing`, courses: "4 Courses" },
  { image: webDesign, title: "Web Development", courses: "8 Courses" },
  { image: content, title: "Content writing", courses: "3 Courses" },
];

const onlineCoursesData = [
  {
    image: instructor,
    title: "Management",
    description: "Crisis management and problem-solving strategies",
    starsimage: stars,
    views: "4.88 (210)",
    lessons: "12 Lessons",
    enrolled: "25k Enrolled",
  },
  {
    image: womenGraphicImage,
    title: "Design",
    description: "Advanced photoshop techniques for designers",
    starsimage: stars,
    views: "5.00 (1.2K)",
    lessons: "12 Lessons",
    enrolled: "25k Enrolled",
  },
  {
    image: womencoach,
    title: "Finance",
    description: "Operations management and process improvement",
    starsimage: stars,
    views: "5.00 (812)",
    lessons: "12 Lessons",
    enrolled: "25k Enrolled",
  },
  {
    image: manwomen,
    title: "Development",
    description: "Database integration with MongoDB",
    starsimage: stars,
    views: "5.00 (812)",
    lessons: "12 Lessons",
    enrolled: "25k",
  },
  {
    image: nineImage,
    title: "Management",
    description: "Risk management and business continuity",
    starsimage: stars,
    views: "5.00 (812)",
    lessons: "8 Lessons",
    enrolled: "8k Enrolled",
  },
  {
    image: thinkImage,
    title: "Development",
    description: "Full-stack development with the MERN stack",
    starsimage: stars,
    views: "5.00 (812)",
    lessons: "12 Lessons",
    enrolled: "25k Enrolled",
  },
];

const HomeOne = () => {
  return (
    <>
      <div
        className="grid grid-cols-1 lg:grid-cols-2 items-center 
             bg-cyan-950 dark:bg-black text-white dark:text-gray-100
             mt-10 px-6 lg:px-12 py-20 bg-no-repeat bg-cover bg-center"
        data-aos="fade-down"
        data-aos-delay="300"
        style={{ backgroundImage: `url(${bgImageFixed})` }}
      >
        {/* Left side with stacked images */}
        <div className="relative flex items-center justify-center w-full h-full">
          {/* Main Image */}
          <img
            src={leftSideImage}
            alt="left side"
            className="w-72 sm:w-96 lg:w-[500px] relative z-10 rounded-2xl shadow-lg"
          />

          {/* Decorative Image */}
          <img
            src={greenCircle}
            alt="green circle"
            className="absolute top-6 left-6 sm:top-10 sm:left-10 w-12 sm:w-20 lg:w-24 animate-pulse"
          />
        </div>

        {/* Right side text */}
        <div className="text-center lg:text-left mt-10 lg:mt-0 space-y-6">
          <h1 className="font-semibold text-lg uppercase tracking-wide">
            Online learning
          </h1>
          <h2 className="font-bold text-3xl sm:text-4xl lg:text-6xl leading-snug">
            More than <span className="text-yellow-300">25,000+</span> education
            courses online
          </h2>
          <p className="text-gray-200 max-w-md mx-auto lg:mx-0">
            Lorem ipsum dolor sit amet consectetur. Gravida enim risus
            sollicitudin mauris tincidunt commodo ornare.
          </p>
          <button
            className="px-8 py-3 rounded-lg bg-yellow-400 text-black font-semibold
                 shadow-md hover:bg-yellow-500 hover:shadow-lg
                 transition-all duration-300 ease-in-out"
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Animated Logos Section */}

      {/* Animated Logos Section */}
      <div className="px-6 lg:px-12 py-5 bg-gr overflow-hidden">
        <h1 className="text-center mb-5">
          Learn from 350+ leading universities and companies with us.
        </h1>

        <div className="relative w-full overflow-hidden">
          <Motion.div
            className="flex"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 20,
              ease: "linear",
            }}
          >
            {/* Duplicate the array to avoid gaps */}
            {[...animationData, ...animationData].map((animatdata, index) => (
              <div key={index} className="flex-shrink-0 p-4">
                <img
                  src={animatdata.image}
                  alt="animationImages"
                  className="w-24 h-24 object-contain"
                />
              </div>
            ))}
          </Motion.div>
        </div>
      </div>

      {/* Top Categories Heading */}
      <div className="tracking-wide  " data-aos="fade-up" data-aos-delay="300">
        <h2 className="text-center mt-4">TOP CATEGORIES</h2>
        <h3 className="font-semibold mt-3 text-4xl text-center">
          Discover leading categories to <br /> elevate your journey
        </h3>
      </div>

      {/* Animated Cards Section */}
      <div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 justify-center gap-6 px-6 lg:px-12 py-20 dark:bg-black"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        {cardData.map((card, index) => (
          <Motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.8, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
              type: "spring",
              stiffness: 100,
            }}
            whileHover={{
              scale: 1.05,
              boxShadow: "0px 8px 20px rgba(0,0,0,0.2)",
            }}
            className="cursor-pointer border rounded-xl dark:border-2 dark:border-green-500 p-5 bg-white dark:bg-gray-900 shadow-md transition-all duration-300"
          >
            <div className="flex flex-col items-center space-y-3 text-center">
              <img
                src={card.image}
                alt={card.title}
                className="w-24 h-24 p-2  border-2 rounded-full bg-gray-100 dark:bg-gray-400"
              />
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                {card.title}
              </h2>
              <h3 className="text-gray-600 dark:text-gray-300">
                {card.courses}
              </h3>
            </div>
          </Motion.div>
        ))}
      </div>

      {/* Quick Access & Develop Skills Section */}
      <section
        className="px-6 lg:px-12 py-10 dark:text-white dark:bg-black bg-white"
        data-aos="fade-up"
        data-aos-delay="300"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left Card */}
          <div className="flex flex-col md:flex-row items-center bg-gray-100 dark:bg-gray-900 dark:border-2 dark:border-green-500 rounded-xl overflow-hidden">
            <div className="p-6 md:w-1/2 flex flex-col justify-center space-y-4">
              <h2 className="text-2xl font-semibold">
                Quick access to the popular courses
              </h2>
              <button className="px-5 py-2 rounded-md bg-yellow-400 text-black font-semibold transition-all duration-300 hover:bg-yellow-500 hover:scale-95">
                View Courses
              </button>
            </div>
            <div className="md:w-1/2">
              <img
                src={womencomputer}
                alt="Student learning"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right Card */}
          <div className="flex flex-col md:flex-row items-center bg-gray-50 dark:bg-gray-900 dark:border-2 dark:border-green-500 rounded-xl overflow-hidden">
            <div className="p-6 md:w-1/2 flex flex-col justify-center space-y-4">
              <h2 className="text-2xl font-semibold">
                Develop your skills online!
              </h2>
              <button className="px-5 py-2 rounded-md bg-yellow-400 text-black font-semibold transition-all duration-300 hover:bg-yellow-500 hover:scale-95">
                Apply now
              </button>
            </div>
            <div className="relative md:w-1/2">
              <video
                src={video}
                autoPlay
                controls
                className="w-full h-full object-cover rounded-xl"
              />
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-3">
                <img src={ring} alt="ring" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Top Online Courses Section */}
      <div className="px-6 lg:px-12 py-20 bg-gray-100 dark:bg-black dark:text-white">
        <h2 className="text-2xl font-semibold mb-6">Online learning</h2>

        {/* Course Filters */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <h4 className="text-lg font-medium">Top online courses</h4>
          <ul className="flex flex-wrap gap-4 md:gap-10 text-sm">
            {[
              "All courses",
              "Design",
              "Development",
              "Management",
              "Finance",
            ].map((item, idx) => (
              <li key={idx}>
                <Link
                  to="/homeone"
                  className="hover:text-yellow-400 transition-colors duration-300"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {onlineCoursesData.map((course, index) => (
            <div
              key={index}
              className="group dark:border-2 dark:border-green-500 bg-white dark:bg-gray-900 rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition-transform duration-300 hover:scale-105"
            >
              <div className="overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-4 space-y-2">
                <h2 className="text-lg font-semibold">{course.title}</h2>
                <p className="text-gray-600 dark:text-gray-300">
                  {course.description}
                </p>
                <div className="relative h-12">
                  <div className="flex items-center gap-2 text-sm">
                    <img src={course.starsimage} alt="rating" />
                    <span>{course.views}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300 mt-2 transition-opacity duration-300 group-hover:opacity-0 group-hover:invisible">
                    <span>{course.lessons}</span>
                    <span>{course.enrolled}</span>
                  </div>
                  <button className="absolute inset-0 w-full h-full bg-yellow-500 rounded-xl opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-300">
                    <Link
                      to="/"
                      className="w-full h-full block text-center text-black font-semibold"
                    >
                      Course Details
                    </Link>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <h3 className="bg-black dark:bg-gray-800 text-white rounded-lg py-2 px-4 inline-block">
            We assist you in finding the ideal tutor at no cost.{" "}
            <a href="#" className="text-yellow-400 underline">
              Browse all available courses
            </a>
          </h3>
        </div>
      </div>

      {/* Hero / Features Section */}
      <section
        className="py-20 px-6 lg:px-12 dark:bg-black bg-white"
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Section - Images */}
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative ml-0 lg:ml-20">
              <img
                src={headwomen}
                alt="Woman studying online"
                className="rounded-xl shadow-lg w-[280px] h-auto object-cover relative z-10 lg:ml-16"
              />
              <img
                src={headman}
                alt="Man presenting online"
                className="rounded-xl shadow-lg w-[200px] h-auto object-cover absolute -bottom-12 -left-10"
              />
              <div className="absolute -top-6 -left-6 z-20">
                <img
                  src={fiftyPlusImage}
                  alt="50+ free courses badge"
                  className="w-[200px] h-auto"
                />
              </div>
            </div>
          </div>

          {/* Right Section - Content */}
          <div className="space-y-6">
            <h4 className="uppercase dark:text-white text-sm font-semibold text-gray-500">
              What we offer
            </h4>
            <h2 className="text-3xl lg:text-4xl font-bold leading-snug">
              Personalized learning for your ambitions
            </h2>
            <p className="text-gray-600 dark:text-white">
              Lorem ipsum dolor sit amet consectetur. Pellentesque id quam
              mauris mus. Vitae diam dolor lacus amet integer ut.
            </p>

            {/* Features List */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 mt-6 text-gray-700 dark:text-gray-300">
              {[
                "Skill-based instruction",
                "Analytics and insights",
                "Global certification",
                "Customizable courses",
              ].map((feature, idx) => (
                <p key={idx} className="font-medium">
                  • {feature}
                </p>
              ))}
            </div>

            {/* Call to Action */}
            <div className="bg-gray-100 dark:bg-gray-900 dark:border-2 dark:border-green-600 p-6 mt-10 rounded-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  Still have questions?
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                  Lorem ipsum dolor sit amet conse ipsum blandit etiam aliquam.
                </p>
              </div>
              <button className="px-6 py-2 bg-[#062d27] text-white rounded-md hover:scale-95 transition-transform duration-300">
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <div className="w-full px-4 py-10 md:px-10 lg:px-20 dark:bg-black dark:text-white bg-white">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h3 className="text-sm md:text-base font-semibold text-gray-600 dark:text-white">
              Our Testimonials
            </h3>
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-snug text-gray-900 dark:text-white">
              Trusted by our <br className="hidden sm:block" /> successful
              students
            </h1>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold">70M</h2>
              <div className="border-l-2 h-10 border-gray-600 mx-2" />
              <div className="text-xs leading-tight text-gray-600 dark:text-white">
                <p>SUCCESSFUL</p>
                <p>STUDENTS</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <h2 className="text-3xl font-bold">25k</h2>
              <div className="border-l-2 h-10 border-gray-600 mx-2" />
              <div className="text-xs leading-tight text-gray-600 dark:text-white">
                <p>GLOBAL JOB</p>
                <p>PLACEMENTS</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="mt-12 flex flex-col lg:flex-row items-center lg:items-start gap-10">
          {/* Image */}
          <div className="w-full sm:w-80 lg:w-[28rem]">
            <img
              src={womencoach}
              alt="Testimonial"
              className="w-full h-full rounded-xl object-cover shadow-lg"
            />
          </div>

          {/* Text Box */}
          <div className="w-full lg:w-[30rem] space-y-4 text-gray-900 dark:text-white">
            <p className="text-sm sm:text-base leading-relaxed">
              "Lorem ipsum dolor sit amet consectetur. Adipiscing eget risus
              tempus facilisis scelerisque vitae consectetur vitae. Amet
              faucibus venenatis donec mattis. Morbi placerat eleifend malesuada
              sed semper quis."
            </p>
            <h3 className="text-lg font-semibold">Linda Graddark</h3>
            <p className="text-sm">Co-assistant manager</p>

            {/* Arrows */}
            <div className="flex gap-4 mt-6">
              <button className="w-10 h-10 border rounded-full hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-300 flex items-center justify-center">
                ←
              </button>
              <button className="w-10 h-10 border rounded-full hover:bg-yellow-400 hover:text-black hover:border-yellow-400 transition-all duration-300 flex items-center justify-center">
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeOne;
