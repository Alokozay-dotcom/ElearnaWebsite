import React, { useState, useEffect } from "react";
import logo from "../../assets/background-nav/toplogo.svg";
import shop from "../../assets/background-nav/cardicon.svg";
import { MdArrowDropDown, MdMenu, MdClose } from "react-icons/md";
import { NavLink, Link, useLocation } from "react-router-dom";
// import lightModeLogo from "../../assets/background-nav/"

const contactData = {
  description: "Are you interested in online coaching?",
  contactUsLink: "Contact us.",
  email: "support@example.com",
  phone: "(888) 123 4567",
};

const navLinks = [
  {
    title: "Home",
    dropdown: [
      { name: "Home One", path: "/homeone" },
      { name: "Home Two", path: "/aboutone" },
      { name: "Home Three", path: "#" },
    ],
  },
  {
    title: "Courses",
    dropdown: [
      { name: "Course One", path: "/homeone" },
      { name: "Course Two", path: "/aboutone" },
    ],
  },
  {
    title: "Pages",
    dropdown: [
      { name: "About One", path: "/aboutone" },
      { name: "About Two", path: "/homeone" },
      { name: "Course One", path: "/courseone" },
      { name: "Course Two", path: "/coursetwo" },
      { name: "Pricing One", path: "/#" },
      { name: "Pricing Two", path: "/homeone" },
      { name: "FAQ", path: "/#" },
      { name: "Career", path: "/homeone" },
      { name: "Events", path: "/homeone" },
      { name: "Team", path: "/homeone" },
    ],
  },
  {
    title: "Blog",
    dropdown: [
      { name: "Blog One", path: "/" },
      { name: "Blog Two", path: "/homeone" },
      { name: "Blog Three", path: "/" },
    ],
  },
  {
    title: "Contact",
    dropdown: [
      { name: "Contact One", path: "/contactone" },
      { name: "Contact Two", path: "/login" },
      { name: "Contact Three", path: "/#" },
    ],
  },
];

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const location = useLocation();
  if (
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/contactone" ||
    location.pathname === "/contacttwo"
  ) {
    return null;
  }

  return (
    <header className="w-full dark:border-t-2 dark:border-green-500 fixed top-0 z-50 bg-cyan-950 text-white dark:bg-black dark:text-white shadow-lg">
      {/* Top bar */}
      <div className="hidden md:flex justify-between items-center px-4 lg:px-10 py-2 dark:bg-black text-xs lg:text-sm">
        <p>
          {contactData.description}{" "}
          <a href="#" className="hover:text-yellow-400">
            {contactData.contactUsLink}
          </a>
        </p>
        <div className="flex gap-4 sm:gap-6">
          <a
            href={`mailto:${contactData.email}`}
            className="hover:text-yellow-400"
          >
            {contactData.email}
          </a>
          <a
            href={`tel:${contactData.phone.replace(/[^\d]/g, "")}`}
            className="hover:text-yellow-400"
          >
            {contactData.phone}
          </a>
        </div>
      </div>

      {/* Main nav */}
      <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-3 relative">
        {/* Logo */}
        <NavLink to="/" className="flex-shrink-0">
          <img src={logo} alt="logo" className="h-6 sm:h-8 md:h-9" />
        </NavLink>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex gap-8 font-semibold">
          {navLinks.map((navItem, i) => (
            <li key={i} className="group relative">
              <div className="flex items-center cursor-pointer">
                <span className="hover:text-yellow-400 transition">
                  {navItem.title}
                </span>
                <MdArrowDropDown className="ml-1" />
              </div>
              {/* Dropdown */}
              <ul className="absolute top-full left-0 hidden group-hover:block bg-white dark:bg-gray-800 text-black dark:text-white shadow-lg rounded-lg overflow-hidden min-w-[180px] z-50">
                {navItem.dropdown.map((link, idx) => (
                  <li key={idx}>
                    <NavLink
                      to={link.path}
                      className={({ isActive }) =>
                        `block px-4 py-2 text-sm hover:bg-yellow-100 dark:hover:bg-gray-700 ${
                          isActive
                            ? "text-yellow-500 font-bold"
                            : "text-gray-700 dark:text-gray-300"
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Dark/Light Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="relative w-14 h-7 flex items-center bg-gray-300 dark:bg-gray-700 rounded-full p-1 transition"
          >
            <div
              className={`w-5 h-5 bg-yellow-400 dark:bg-white rounded-full shadow-md transform transition ${
                darkMode ? "translate-x-7" : "translate-x-0"
              }`}
            />
            <span className="absolute left-1 text-xs">☀️</span>
            <span className="absolute right-1 text-xs">🌙</span>
          </button>

          {/* Cart */}
          <img src={shop} alt="cart" className="h-6 cursor-pointer" />

          {/* Auth links (desktop only) */}
          <div className="hidden md:flex gap-4 font-semibold">
            <NavLink to="/login" className="hover:text-yellow-400">
              Login
            </NavLink>
            <div className="border-l border-gray-300 dark:border-gray-600 h-5" />
            <NavLink to="/register" className="hover:text-yellow-400">
              Register
            </NavLink>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-2xl"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <MdClose /> : <MdMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-black dark:text-white p-5 space-y-4 shadow-lg">
          {navLinks.map((navItem, i) => (
            <div key={i}>
              <p className="font-semibold">{navItem.title}</p>
              <ul className="ml-4 mt-2 space-y-2">
                {navItem.dropdown.map((link, idx) => (
                  <li key={idx}>
                    <NavLink
                      to={link.path}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `block hover:text-yellow-500 ${
                          isActive ? "text-yellow-500 font-bold" : ""
                        }`
                      }
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Auth links (mobile) */}
          <div className="border-t pt-4 flex flex-col gap-3">
            <Link to="/login" className="hover:text-yellow-500">
              Login
            </Link>
            <Link to="/register" className="hover:text-yellow-500">
              Register
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
