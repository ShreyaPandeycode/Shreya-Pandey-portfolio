import React from "react";
import { experiences } from "../../constants";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-[6vw] md:px-[8vw] lg:px-[14vw] font-sans"
    >
      {/* Heading */}
      <div className="text-center mb-20">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Experience
        </h2>

        <div className="w-28 h-1 bg-[#8245ec] mx-auto mt-5 rounded-full"></div>

        <p className="text-gray-400 mt-6 text-lg max-w-2xl mx-auto">
          My professional journey building enterprise applications, scalable
          backend systems and modern web applications.
        </p>
      </div>

      <div className="relative">

        {/* Timeline */}
        <div className="hidden md:block absolute left-1/2 top-0 h-full w-1 bg-gradient-to-b from-[#8245ec] to-transparent -translate-x-1/2"></div>

        {experiences.map((experience, index) => (

          <div
            key={experience.id}
            className={`relative mb-20 flex ${
              index % 2 === 0
                ? "md:justify-start"
                : "md:justify-end"
            }`}
          >

            {/* Timeline Circle */}

            <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-[#0F0B24] border-4 border-[#8245ec] justify-center items-center shadow-lg z-20">

              <img
                src={experience.img}
                alt={experience.company}
                className="w-10 h-10 object-contain rounded-full"
              />

            </div>

            {/* Card */}

            <div className="w-full md:w-[46%]">

              <div className="bg-[#0F0B24] border border-[#8245ec]/30 rounded-3xl p-7 hover:-translate-y-2 transition duration-300 hover:shadow-[0_0_30px_rgba(130,69,236,0.35)]">

                {/* Header */}

                <div className="flex items-start gap-5">

                  <div className="w-16 h-16 bg-white rounded-xl overflow-hidden flex items-center justify-center">

                    <img
                      src={experience.img}
                      alt={experience.company}
                      className="w-full h-full object-contain"
                    />

                  </div>

                  <div className="flex-1">

                    <h3 className="text-2xl font-bold text-white">
                      {experience.role}
                    </h3>

                    <p className="text-[#8245ec] font-semibold mt-1">
                      {experience.company}
                    </p>

                    <div className="flex flex-wrap gap-3 mt-3">

                      <span className="text-xs bg-[#8245ec]/20 text-[#d8c2ff] px-3 py-1 rounded-full">
                        {experience.date}
                      </span>

                      {experience.location && (
                        <span className="text-xs bg-gray-700 text-gray-300 px-3 py-1 rounded-full">
                          📍 {experience.location}
                        </span>
                      )}

                    </div>

                  </div>

                </div>

                {/* Description */}

                <div className="mt-6">

                  {experience.points ? (
                    <ul className="space-y-3">

                      {experience.points.map((point, i) => (

                        <li
                          key={i}
                          className="text-gray-400 flex items-start gap-3 leading-7"
                        >

                          <span className="text-[#8245ec] mt-1">✓</span>

                          <span>{point}</span>

                        </li>

                      ))}

                    </ul>
                  ) : (
                    <p className="text-gray-400 leading-7">
                      {experience.desc}
                    </p>
                  )}

                </div>

                {/* Skills */}

                <div className="mt-8 flex flex-wrap gap-3">

                  {experience.skills.map((skill, index) => (

                    <span
                      key={index}
                      className="bg-[#8245ec]/20 border border-[#8245ec]/40 text-[#d8c2ff] px-4 py-2 rounded-full text-sm"
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          </div>

        ))}

      </div>
    </section>
  );
};

export default Experience;