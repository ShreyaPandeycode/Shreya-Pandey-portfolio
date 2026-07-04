import React from "react";
import { SkillsInfo } from "../../constants";
import Tilt from "react-parallax-tilt";

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-[7vw] md:px-[8vw] lg:px-[12vw] font-sans bg-skills-gradient clip-path-custom"
    >
      {/* Heading */}

      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Technical Skills
        </h2>

        <div className="w-28 h-1 bg-[#8245ec] rounded-full mx-auto mt-5"></div>

        <p className="text-gray-400 mt-6 text-lg max-w-3xl mx-auto">
          Technologies and tools I've worked with while building scalable
          full-stack applications, enterprise software and AI-powered products.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

        {SkillsInfo.map((category) => (

          <Tilt
            key={category.title}
            tiltMaxAngleX={6}
            tiltMaxAngleY={6}
            perspective={1200}
            scale={1.01}
            transitionSpeed={1200}
          >

            <div className="bg-[#0F0B24] border border-[#8245ec]/20 rounded-3xl p-8 hover:shadow-[0_0_30px_rgba(130,69,236,0.35)] transition duration-500 h-full">

              <h3 className="text-3xl font-bold text-white text-center mb-8">
                {category.title}
              </h3>

              {/* Skills */}

              <div className="flex flex-wrap gap-4 justify-center">

                {category.skills.map((skill) => (

                  <div
                    key={skill.name}
                    className="flex items-center gap-3 px-5 py-3 rounded-2xl border border-gray-700 hover:border-[#8245ec] hover:bg-[#8245ec]/10 transition duration-300"
                  >

                    <img
                      src={skill.logo}
                      alt={skill.name}
                      className="w-7 h-7 object-contain flex-shrink-0"
                    />

                    <span className="text-gray-300 text-sm whitespace-nowrap">
                      {skill.name}
                    </span>

                  </div>

                ))}

              </div>

            </div>

          </Tilt>

        ))}

      </div>

    </section>
  );
};

export default Skills;