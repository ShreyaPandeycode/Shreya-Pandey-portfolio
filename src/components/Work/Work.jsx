<<<<<<< HEAD
import React from "react";
import { projects } from "../../constants";

const Work = () => {
  return (
    <section
      id="work"
      className="py-24 px-[7vw] md:px-[8vw] lg:px-[12vw] font-sans"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Featured Projects
        </h2>

        <div className="w-28 h-1 bg-[#8245ec] rounded-full mx-auto mt-5"></div>

        <p className="text-gray-400 mt-6 text-lg max-w-3xl mx-auto">
          A collection of projects showcasing my experience in Full Stack
          Development, Backend Engineering, AI Integration and scalable web
          applications.
        </p>
      </div>

      {/* Grid */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-10">

        {projects.map((project) => (

          <div
            key={project.id}
            className="group bg-[#0F0B24] border border-[#8245ec]/20 rounded-3xl overflow-hidden hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(130,69,236,0.35)] transition-all duration-500"
          >

            {/* Image */}

            <div className="overflow-hidden">

              <img
                src={project.image}
                alt={project.title}
                className="w-full h-60 object-cover transition duration-500 group-hover:scale-105"
              />

            </div>

            {/* Body */}

            <div className="p-7">

              <h3 className="text-2xl font-bold text-white">
                {project.title}
              </h3>

              <p className="text-gray-400 mt-4 leading-7 line-clamp-4">
                {project.description}
              </p>

              {/* Tags */}

              <div className="flex flex-wrap gap-2 mt-6">

                {project.tags.map((tag, index) => (

                  <span
                    key={index}
                    className="px-3 py-1 rounded-full bg-[#8245ec]/15 border border-[#8245ec]/30 text-[#d8c2ff] text-xs"
                  >
                    {tag}
                  </span>

                ))}

              </div>

              {/* Buttons */}

              <div className="flex gap-4 mt-8">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3 rounded-xl border border-[#8245ec] text-white hover:bg-[#8245ec] transition duration-300 font-semibold"
                >
                  GitHub
                </a>

                {project.webapp && project.webapp.trim() !== "" && (
                  <a
                    href={project.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-3 rounded-xl bg-[#8245ec] hover:bg-[#6f36df] transition duration-300 text-white font-semibold"
                  >
                    Live Demo
                  </a>
                )}

              </div>

            </div>

          </div>

        ))}

      </div>
=======
import React, { useState } from "react";
import { projects } from "../../constants";

const Work = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const handleOpenModal = (project) => {
    setSelectedProject(project);
  };

  const handleCloseModal = () => {
    setSelectedProject(null);
  };

  return (
    <section
      id="work"
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans relative"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">PROJECTS</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A showcase of the projects I have worked on, highlighting my skills
          and experience in various technologies
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid gap-12 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div
            key={project.id}
            onClick={() => handleOpenModal(project)}
            className="border border-white bg-gray-900 backdrop-blur-md rounded-2xl shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300"
          >
            <div className="p-4">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
            <div className="p-6">
              <h3 className="text-2xl font-bold text-white mb-2">
                {project.title}
              </h3>
              <p className="text-gray-500 mb-4 pt-4 line-clamp-3">
                {project.description}
              </p>
              <div className="mb-4">
                {project.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Container */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90 p-4">
          <div className="bg-gray-900 rounded-xl shadow-2xl lg:w-full w-[90%] max-w-3xl overflow-hidden relative">
            <div className="flex justify-end p-4">
              <button
                onClick={handleCloseModal}
                className="text-white text-3xl font-bold hover:text-purple-500"
              >
                &times;
              </button>
            </div>

            <div className="flex flex-col">
              <div className="w-full flex justify-center bg-gray-900 px-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="lg:w-full w-[95%] object-contain rounded-xl shadow-2xl"
                />
              </div>
              <div className="lg:p-8 p-6">
                <h3 className="lg:text-3xl font-bold text-white mb-4 text-md">
                  {selectedProject.title}
                </h3>
                <p className="text-gray-400 mb-6 lg:text-base text-xs">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href={selectedProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Code
                  </a>
                  <a
                    href={selectedProject.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-purple-600 hover:bg-purple-800 text-white lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Live
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
>>>>>>> e21f80ed798eeb6d138ff18cb94059532afe3437
    </section>
  );
};

<<<<<<< HEAD
export default Work;
=======
export default Work;
>>>>>>> e21f80ed798eeb6d138ff18cb94059532afe3437
