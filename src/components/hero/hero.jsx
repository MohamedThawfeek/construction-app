import React from "react";
import { Link } from "react-router-dom";
import HeroImage from "../../assets/images/hero.jpg";
import staticText from "../../utils/staticText.json";
import { LuCircleCheckBig } from "react-icons/lu";


const Hero = () => {
  return (
    <div
      style={{ backgroundImage: `url(${HeroImage})` }}
      className="w-full min-h-[70vh] md:min-h-[80vh] bg-cover bg-center relative flex items-center justify-center 2xl:p-3 xl:p-3 lg:p-3 md:p-3 sm:py-2 xs:py-2 xss:py-2 mobile:py-2"
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-[0.7]"></div>

      {/* Content Container */}
        <div className="flex flex-col items-center 2xl:w-4xl xl:w-4xl lg:w-4xl md:w-full sm:w-full xs:w-full xss:w-full mobile:w-full mx-auto justify-center space-y-6 md:space-y-8 px-2">
          {/* Main Title */}
          <h1 className="2xl:text-6xl xl:text-6xl lg:text-5xl md:text-4xl sm:text-3xl xs:text-2xl xss:text-2xl mobile:text-2xl font-bold text-heroTitle 2xl:text-start xl:text-start lg:text-start md:text-center sm:text-center xs:text-center xss:text-center mobile:text-center 2xl:max-w-4xl xl:max-w-4xl lg:max-w-4xl md:w-full sm:w-full xs:w-full xss:w-full mobile:w-full leading-tight z-10">
            {staticText.hero.title}
          </h1>

          {/* Description */}
          <p className="text-heroDescription z-10 2xl:text-start xl:text-start lg:text-start md:text-center sm:text-center xs:text-center xss:text-center mobile:text-center text-lg lg:text-xl 2xl:max-w-4xl xl:max-w-4xl lg:max-w-4xl md:w-full sm:w-full xs:w-full xss:w-full mobile:w-full leading-relaxed">
            {staticText.hero.description}
          </p>

          {/* Feature Highlights */}
          <div className="flex flex-wrap items-center  z-10 2xl:justify-start xl:justify-start lg:justify-start md:justify-center sm:justify-center xs:justify-center xss:justify-center mobile:justify-center gap-8  mt-4 2xl:max-w-4xl xl:max-w-4xl lg:max-w-4xl md:w-full sm:w-full xs:w-full xss:w-full mobile:w-full">
            {staticText.hero.hilight.map((highlight, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 text-heroHilight"
              >
                {/* Orange Checkmark Icon - Filled Circle */}
               <LuCircleCheckBig className="w-6 h-6 md:w-7 md:h-7 flex-shrink-0 rounded-full text-heroHilightIcon" />
                <span className="text-sm md:text-base lg:text-lg font-medium whitespace-nowrap">
                  {highlight}
                </span>
              </div>
            ))}
          </div>

          {/* Call-to-Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center 2xl:justify-start xl:justify-start lg:justify-start md:justify-center sm:justify-center xs:justify-center xss:justify-center mobile:justify-center gap-4 md:gap-6 mt-8 md:mt-10 2xl:max-w-4xl xl:max-w-4xl lg:max-w-4xl md:w-full sm:w-full xs:w-full xss:w-full mobile:w-full">
            {/* Primary Button - Get Free Quote */}
            <Link
              to="/quote"
              className="bg-heroButtonBackground  text-heroButtonText font-bold w-[200px] h-[50px] rounded-lg transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <span>{staticText.hero.buttonText}</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>

            {/* Secondary Button - View Our Work */}
            <Link
              to="/projects"
              className="bg-heroButtonBackground1 text-heroButtonText1 border-[2px] border-heroButtonBorder font-bold w-[200px] h-[50px] rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center"
            >
              {staticText.hero.buttonText1}
            </Link>
          </div>
        </div>
      </div>
  );
};

export default Hero;
