import React, { useState } from "react";
import headPhoneImage from "../../assets/AboutOne/headphoneimage.svg";
import {
  IoArrowForwardCircleOutline,
  IoArrowBackCircleOutline,
} from "react-icons/io5";

const faqs = [
  {
    question: "How do I enroll in an online course?",
    answer:
      "Lorem ipsum dolor sit amet consectetur. Amet ornare sit leo tristique sollicitudin ipsum diam fames. A vel iaculis lorem risus sit et. Auctor ipsum amet nibh sagittis accumsan pretium pulvinar proin urna ac.",
  },
  {
    question: "Are there any prerequisites for enrolling in online courses?",
    answer:
      "You might need a computer and internet access. Specific courses may have additional requirements.",
  },
  {
    question: "What are the technical requirements for online learning?",
    answer:
      "A reliable internet connection, a modern web browser, and sometimes additional software.",
  },
  {
    question: "What if I encounter technical difficulties?",
    answer:
      "You can contact technical support or check the FAQ section for troubleshooting tips.",
  },
  {
    question: "Are there live classes, or can I learn at my own pace?",
    answer:
      "Some courses offer live classes, while others allow self-paced learning.",
  },
];

const roles = [
  { name: "Linda Grady", title: "Co-assistant manager" },
  { name: "Linda Grady", title: "Graphic Designer" },
  { name: "Linda Grady", title: "Product Manager" },
];

const JimAdams = () => {
  const [index, setIndex] = useState(0);
  const [openFAQIndex, setOpenFAQIndex] = useState(null);

  const handleNext = () => setIndex((prev) => (prev + 1) % roles.length);
  const handlePrev = () =>
    setIndex((prev) => (prev - 1 + roles.length) % roles.length);
  const toggleFAQ = (i) => setOpenFAQIndex(openFAQIndex === i ? null : i);

  return (
    <div className="bg-cyan-50 dark:bg-black py-20 px-6 lg:px-12">
      {/* Testimonial */}
      <div
        className="text-center max-w-3xl mx-auto"
        data-aos="fade-left"
        data-aos-delay="300"
      >
        <img src={headPhoneImage} alt="Headphones" className="mx-auto" />
        <p className="mt-10 text-xl font-semibold text-gray-800 dark:text-gray-200">
          “Lorem ipsum dolor sit amet consectetur. Adipiscing eget risus tempus
          facilisis scelerisque vitae consectetur vitae. Amet faucibus venenatis
          donec mattis. Morbi placerat eleifend malesuada sed semper quis.”
        </p>

        <h3 className="mt-12 text-2xl text-gray-900 dark:text-white">
          {roles[index].name}
        </h3>
        <h4 className="uppercase mt-3 text-gray-700 dark:text-gray-400">
          {roles[index].title}
        </h4>

        {/* Navigation Arrows */}
        <div className="flex justify-center items-center mt-10 gap-6">
          <IoArrowBackCircleOutline
            className="text-3xl text-gray-700 dark:text-gray-300 hover:scale-110 transition cursor-pointer"
            onClick={handlePrev}
          />
          <IoArrowForwardCircleOutline
            className="text-3xl text-gray-700 dark:text-gray-300 hover:scale-110 transition cursor-pointer"
            onClick={handleNext}
          />
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-xl mx-auto mt-20 bg-white dark:bg-gray-900 rounded-lg shadow-md p-6">
        {faqs.map((faq, i) => (
          <div
            key={i}
            className="border-b dark:border-b-2 dark:border-b-green-500  border-gray-200  py-4"
          >
            <button
              onClick={() => toggleFAQ(i)}
              className="flex  justify-between items-center w-full font-semibold text-gray-900 dark:text-gray-200 focus:outline-none"
            >
              <span>{faq.question}</span>
              <span className="text-2xl  font-bold select-none dark:border-b-2 dark:border-b-yellow-300 text-gray-700 dark:text-gray-300">
                {openFAQIndex === i ? "−" : "+"}
              </span>
            </button>
            {openFAQIndex === i && (
              <p className="mt-2 text-gray-700 dark:text-gray-300">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default JimAdams;
