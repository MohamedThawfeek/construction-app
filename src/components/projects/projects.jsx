import React from "react";
import staticText from "../../utils/staticText.json";
import FirstProject from "../../assets/images/projects/project1.jpg";
import SecondProject from "../../assets/images/projects/project2.jpg";
import ThirdProject from "../../assets/images/projects/project3.jpg";
import FourthProject from "../../assets/images/projects/project4.jpg";
import FifthProject from "../../assets/images/projects/project5.jpg";
import SixthProject from "../../assets/images/projects/project6.jpg";

const Projects = () => {
  const projectImages = [
    FirstProject,
    SecondProject,
    ThirdProject,
    FourthProject,
    FifthProject,
    SixthProject,
  ];
  return (
    <div className="w-full min-h-[700px] bg-gray-100 p-4 py-8 flex flex-col items-center justify-start space-y-6">
      <h2 className="2xl:text-5xl xl:text-5xl lg:text-5xl md:text-3xl sm:text-3xl xs:text-2xl xss:text-2xl mobile:text-2xl font-bold text-projectsTitle text-center">
        {staticText.projects.title}
      </h2>
      <p className="text-projectsDescription text-base lg:text-lg leading-relaxed text-center 2xl:max-w-6xl xl:max-w-6xl lg:max-w-6xl md:w-full sm:w-full xs:w-full xss:w-full mobile:w-full">
        {staticText.projects.description}
      </p>
      <div className="max-w-7xl mx-auto grid 2xl:grid-cols-3 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 xs:grid-cols-1 xss:grid-cols-1 mobile:grid-cols-1 gap-10">
        {staticText.projects.projects.map((project, index) => {
          // Determine project type based on name/description
         

          return (
            <div
              key={index}
              className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Image Container with Tag */}
              <div className="relative">
                <img
                  src={projectImages[index]}
                  alt={project.name}
                  className="w-full h-64 object-cover rounded-t-lg hover:scale-105 transition-all duration-400"
                />
                {/* Orange Tag */}
                <div className="absolute top-4 right-4 bg-projectsTypesBackground text-projectsTypesText px-4 py-1 rounded-full text-sm font-semibold">
                  {project.type}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-projectsNameText text-2xl font-bold">
                  {project.name}
                </h3>

                {/* Location with Map Pin Icon */}
                <div className="flex items-center space-x-2 text-projectsLocationText">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                  <span className="text-base">{project.location}</span>
                </div>

                <p className="text-projectsDescription text-base lg:text-lg leading-relaxed">
                  {project.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
