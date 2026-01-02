/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "420px",
        xss: "320px",
        mobile: "375px",
      },

      colors:{
        navbarActive: "#f97316",
        navbarInactive: "#364153",
        navbarButtonBackground: "#f97316",

        heroTitle:"#ffffff",
        heroDescription:"#ffffff",
        heroHilight:"#ffffff",
        heroHilightIcon: "#f97316",
        heroButtonBackground: "#f97316",
        heroButtonText: "#ffffff",
        heroButtonBackground1: "#374151",
        heroButtonText1: "#ffffff",
        heroButtonBorder: "#ffffff",

        experienceBackground: "#f97316",
        experienceText: "#ffffff",

        serviceBackground: "#ffffff",
        serviceText: "#000000",

        serviceIconBackground: "#ffedd4",
        serviceIconText: "#ff6900",

        aboutBackground: "#ffffff",
        aboutText: "#000000",
        aboutIconBackground: "#ffedd4",
        aboutIconText: "#ff6900",
        aboutParagraphText: "#4a5565",

        projectsDescription: "#4a5565",
        projectsTitle: "#000000",

        projectsTypesBackground: "#f97316",
        projectsTypesText: "#ffffff",
        projectsLocationIcon: "#5a6473",
        projectsLocationText: "#5a6473",
        projectsDescriptionText: "#5a6473",
        projectsNameText: "#000000",

        contactBackground: "#ffffff",
        contactText: "#000000",
        contactDescription: "#4a5565",
        contactIconBackground: "#ffedd4",
        contactIconText: "#ff8832",

        footerBackground: "#101828",
        footerText: "#ffffff",
        footerDescription: "#8a919c",
        footerIconBackground: "#f97316",
        footerIconText: "#ffffff",
      }
    },
  },
  plugins: [],
}