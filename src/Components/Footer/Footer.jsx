import React from "react";
import footerLogo from "../../assets/Footer/toplogo.svg";
import { useLocation } from "react-router-dom";

const footerData = {
  PopularCourses: ["Finance", "Design", "Management", "Web Development"],
  Company: ["About", "Courses", "Blog", "Contact", "License", "Pricing"],
  CMS: ["Courses Details", "Blog Details", "Instructor Details"],
  Contact: {
    call: "(888) 123 4567",
    email: "info@example.com",
  },
};

const Footer = () => {
  const location = useLocation();

  // Hide footer on login/register pages
  if (location.pathname === "/login" || location.pathname === "/register") {
    return null;
  }

  return (
    <footer
      className="w-full mt-10 dark:border-b-2 dark:border-green-500 bg-cyan-950 dark:bg-black text-white px-6 lg:px-12 py-12 relative"
      data-aos="fade-up"
      data-aos-delay="300"
    >
      {/* Grid Content */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
        {/* Logo & Description */}
        <div>
          <img src={footerLogo} alt="Footer Logo" className="h-12" />
          <p className="mt-5 text-gray-300 text-sm leading-relaxed">
            Lorem ipsum dolor sit amet consectetur. Posuere vitae lacus quis
            eget amet ut tristique cras.
          </p>
        </div>

        {/* Popular Courses */}
        <div>
          <h2 className="font-bold text-lg mb-5">Popular Courses</h2>
          <ul className="space-y-3">
            {footerData.PopularCourses.map((course) => (
              <li key={course}>
                <a
                  href="#"
                  className="text-gray-300 hover:text-yellow-400 transition-colors"
                >
                  {course}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <h2 className="font-bold text-lg mb-5">Company</h2>
          <ul className="space-y-3">
            {footerData.Company.map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="text-gray-300 hover:text-yellow-400 transition-colors"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* CMS */}
        <div>
          <h2 className="font-bold text-lg mb-5">CMS</h2>
          <ul className="space-y-3">
            {footerData.CMS.map((cmsItem) => (
              <li key={cmsItem}>
                <a
                  href="#"
                  className="text-gray-300 hover:text-yellow-400 transition-colors"
                >
                  {cmsItem}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h2 className="font-bold text-lg mb-5">Need Help?</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-gray-400 text-sm">Call Us</h3>
              <a
                href={`tel:${footerData.Contact.call.replace(/[^\d]/g, "")}`}
                className="block text-lg font-semibold hover:text-yellow-400 transition-colors"
              >
                {footerData.Contact.call}
              </a>
            </div>
            <div>
              <h3 className="text-gray-400 text-sm">Need Support</h3>
              <a
                href={`mailto:${footerData.Contact.email}`}
                className="block text-lg font-semibold hover:text-yellow-400 transition-colors"
              >
                {footerData.Contact.email}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t font-semibold border-gray-700 pt-5 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-400">
        <p>
          DESIGN BY:
          <a
            href="#"
            className="hover:text-yellow-500 font-semibold ms-1 gap-4"
          >
            MUJEEB RAHMAN ALOKOZAY
          </a>
        </p>
        <p className="mt-3 sm:mt-0 font-semibold">
          POWERED BY:
          <a href="#" className="hover:text-yellow-500 ms-1 font-semibold">
            WEBFLOW
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
