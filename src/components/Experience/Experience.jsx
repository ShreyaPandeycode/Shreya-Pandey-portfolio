import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[7vw] md:px-[8vw] lg:px-[12vw] font-sans"
    >
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Experience
        </h2>

        <div className="w-28 h-1 bg-[#8245ec] rounded-full mx-auto mt-5"></div>

        <p className="text-gray-400 mt-6 text-lg">
          My professional journey and internships.
        </p>
      </div>

      <div className="space-y-10">
        {experiences.map((exp) => (
          <div
            key={exp.id}
            className="bg-[#0F0B24] border border-[#8245ec]/20 rounded-3xl p-8 hover:shadow-[0_0_35px_rgba(130,69,236,0.35)] transition duration-300"
          >
            <div className="flex items-center gap-5">

              <img
                src={exp.img}
                alt={exp.company}
                className="w-16 h-16 rounded-xl bg-white object-contain p-2"
              />

              <div>
                <h3 className="text-2xl font-bold text-white">
                  {exp.role}
                </h3>

                <p className="text-[#8245ec] font-semibold">
                  {exp.company}
                </p>

                <p className="text-gray-400 text-sm mt-1">
                  {exp.date}
                </p>
              </div>

            </div>

            <div className="mt-6">

              {exp.points ? (

                <ul className="space-y-3">

                  {exp.points.map((point, index) => (

                    <li
                      key={index}
                      className="text-gray-300 flex gap-3"
                    >

                      <span className="text-[#8245ec]">✔</span>

                      <span>{point}</span>

                    </li>

                  ))}

                </ul>

              ) : (

                <p className="text-gray-400 leading-7">
                  {exp.desc}
                </p>

              )}

            </div>

            <div className="flex flex-wrap gap-3 mt-8">

              {exp.skills.map((skill) => (

                <span
                  key={skill}
                  className="bg-[#8245ec]/20 border border-[#8245ec]/40 px-4 py-2 rounded-full text-sm text-[#d8c2ff]"
                >
                  {skill}
                </span>

              ))}

            </div>

          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;