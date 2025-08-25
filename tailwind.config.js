module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"], // ✅ scans your project files
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"], // ✅ custom font
      },
    },
  },
  darkMode: "class", // ✅ this is what makes dark/light toggle work
  plugins: [], // ✅ empty is fine unless you want to add forms/typography/etc.
};
