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
    </section>
  );
};

export default Work;