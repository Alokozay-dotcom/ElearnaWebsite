import "./App.css";
import Cards from "./Components/Cards/Cards";
import Footer from "./Components/Footer/Footer";
import Header from "./Components/Header/Header";
import HomeOne from "./Components/HomeOne/HomeOne";
import HomeTwo from "./Components/HomeTwo/HomeTwo";
import StartJourney from "./Components/StartJourney/StartJourney";
import HomeThree from "./Components/HomeThree/HomeThree";
import Hero from "./Components/Hero/Hero";
import React, { useEffect, useState } from "react";
import Login from "./Components/Login/Login";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import TopPrograms from "./Components/TopPorgrams/TopPrograms";
import Journey from "./Components/Journey/Journey";
import BlogOne from "./Components/BlogOne/BlogOne";
import AboutOne from "./Components/AboutOne/AboutOne";
import OurStory from "./Components/OurStory/OurStory";
import WeAre from "./Components/WeAre/WeAre";
import PersonalizeLearning from "./Components/PersonalizeLearning/PersonalizeLearning";
import AnimatedLogoes from "./Components/AnimatedLogoes/AnimatedLogoes";
import Instrucor from "./Components/Instructor/Instrucor";
import JimAdams from "./Components/JimAdams/JimAdams";
import RegisterForm from "./Components/RegisterForm/RegisterForm";
import ContactOne from "./Components/ContactOne/ContactOne";


// ✅ Global Dark/Light Mode Component
function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    // Load from localStorage if available
    return localStorage.getItem("theme") || "light";
  });

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <>
      {children}
      {/* Floating Toggle Button */}
      <button
        onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        className="fixed bottom-6 right-6 p-3 rounded-full shadow-lg bg-gray-200 dark:bg-gray-800 dark:text-white transition"
      >
        {theme === "dark" ? "🌞" : "🌙"}
      </button>
    </>
  );
}

function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <ThemeProvider>
      <Router>
        {/* Header always visible */}
        <Header />
        <div data-aos="fade-up" data-aos-delay="300">
          <Routes>
            {/* Landing Page */}
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Cards />
                  <StartJourney />
                </>
              }
            />

            {/* Other Pages */}
            <Route
              path="/homeone"
              element={
                <>
                  <HomeOne />
                  <TopPrograms />
                  <Journey />
                </>
              }
            />
            <Route path="/homethree" element={<HomeThree />} />
            <Route path="/login" element={<Login />} />

            <Route
              path="/aboutone"
              element={
                <>
                  <AboutOne />
                  <OurStory />
                  <WeAre />
                  <PersonalizeLearning />
                  <AnimatedLogoes />
                  <Instrucor />
                  <JimAdams />
                  <StartJourney />
                </>
              }
            />
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/courseone" element={<HomeOne />} />
            <Route path="/coursetwo" element={<HomeOne />} />
            <Route path="/contactone" element={<ContactOne />} />
          </Routes>

          {/* Footer always visible */}
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
