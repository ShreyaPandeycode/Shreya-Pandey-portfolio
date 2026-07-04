import React from "react";
<<<<<<< HEAD
import { experiences } from "../../constants";
=======
import { experiences } from "../../constants"; // Import your data
>>>>>>> e21f80ed798eeb6d138ff18cb94059532afe3437

const Experience = () => {
  return (
    <section
      id="experience"
<<<<<<< HEAD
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

=======
      className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2"
    >
      {/* Section Title */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white">EXPERIENCE</h2>
        <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
        <p className="text-gray-400 mt-4 text-lg font-semibold">
          A collection of my work experience and the roles I have taken in
          various organizations
        </p>
      </div>

      {/* Experience Timeline */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 sm:-translate-x-0 w-1 bg-white h-full"></div>

        {/* Experience Entries */}
        {experiences.map((experience, index) => (
          <div
            key={experience.id}
            className={`flex flex-col sm:flex-row items-center mb-16 ${
              index % 2 === 0 ? "sm:justify-end" : "sm:justify-start"
            }`}
          >
            {/* Timeline Circle */}
            <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center items-center z-10">
              <img
                src={experience.img}
                alt={experience.company}
                className="w-full h-full object-cover rounded-full"
              />
            </div>

            {/* Content Section */}
            <div
              className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl shadow-2xl border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${
                index % 2 === 0 ? "sm:ml-0" : "sm:mr-0"
              } sm:ml-44 sm:mr-44 ml-8 transform transition-transform duration-300 hover:scale-105`}
            >
              {/* Flex container for image and text */}
              <div className="flex items-center space-x-6">
                {/* Company Logo/Image */}
                <div className="w-16 h-16 bg-white rounded-md overflow-hidden">
                  <img
                    src={experience.img}
                    alt={experience.company}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Role, Company Name, and Date */}
                <div className="flex flex-col justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-white">
                      {experience.role}
                    </h3>
                    <h4 className="text-md sm:text-sm text-gray-300">
                      {experience.company}
                    </h4>
                  </div>
                  {/* Date at the bottom */}
                  <p className="text-sm text-gray-500 mt-2">{experience.date}</p>
                </div>
              </div>

              <p className="mt-4 text-gray-400">{experience.desc}</p>
              <div className="mt-4">
                <h5 className="font-medium text-white">Skills:</h5>
                <ul className="flex flex-wrap mt-2">
                  {experience.skills.map((skill, index) => (
                    <li
                      key={index}
                      className="bg-[#8245ec] text-gray-300 px-4 py-1 text-xs sm:text-sm rounded-lg mr-2 mb-2 border border-gray-400"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
>>>>>>> e21f80ed798eeb6d138ff18cb94059532afe3437
      </div>
    </section>
  );
};

<<<<<<< HEAD
export default Experience;
=======
export default Experience;
>>>>>>> e21f80ed798eeb6d138ff18cb94059532afe3437
