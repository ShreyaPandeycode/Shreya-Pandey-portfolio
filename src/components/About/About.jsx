import React from "react";
import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/profile2.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="py-10 px-[7vw] md:px-[8vw] lg:px-[12vw] mt-10 font-sans"
    >
      <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-16">

        {/* Left Side */}
        <div className="lg:w-1/2 w-full">

          {/* Open To Work */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-500 bg-green-500/10 text-green-400 text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Open to Software Engineer & Full Stack Roles
          </div>

          <h2 className="text-2xl md:text-3xl text-gray-300">
            Hello, I'm
          </h2>

          <h1 className="text-5xl md:text-6xl font-bold text-white mt-2">
            Shreya Pandey
          </h1>

          <div className="mt-5 text-2xl md:text-3xl font-semibold">
            <span className="text-white">I'm a </span>

            <span className="text-[#8245ec]">
              <ReactTypingEffect
                text={[
                  "Software Engineer",
                  "Full Stack Developer",
                  "Backend Developer",
                  "MERN Stack Developer",
                ]}
                speed={80}
                eraseSpeed={40}
                eraseDelay={1800}
                typingDelay={500}
              />
            </span>
          </div>

          <p className="mt-8 text-gray-400 text-lg leading-8">
            Passionate Software Engineer with hands-on experience developing
            enterprise applications, AI-powered products and scalable full-stack
            web applications.

            I specialize in React.js, Node.js, Java, Spring Boot, Python,
            MongoDB and PostgreSQL while continuously learning system design,
            cloud technologies and backend engineering.

            I enjoy solving real-world problems and building software that
            creates measurable business impact.
          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="https://drive.google.com/open?id=1tUScCr5yHwPcNxfxehyFJFtxzv9uIG9Q&usp=drive_fs"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-[#8245ec] to-[#9d4edd] hover:scale-105 transition text-white font-semibold"
            >
              Resume
            </a>

            <a
              href="https://github.com/ShreyaPandeycode"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-full border border-[#8245ec] hover:bg-[#8245ec] transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/shreya-pandey-761779283/"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-full border border-[#8245ec] hover:bg-[#8245ec] transition"
            >
              LinkedIn
            </a>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">

            <div className="bg-[#0F0B24] border border-[#8245ec]/20 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-[#8245ec]">2+</h3>
              <p className="text-gray-400 mt-2 text-sm">
                Internships
              </p>
            </div>

            <div className="bg-[#0F0B24] border border-[#8245ec]/20 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-[#8245ec]">6+</h3>
              <p className="text-gray-400 mt-2 text-sm">
                Projects
              </p>
            </div>

            <div className="bg-[#0F0B24] border border-[#8245ec]/20 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-[#8245ec]">200+</h3>
              <p className="text-gray-400 mt-2 text-sm">
                DSA Problems
              </p>
            </div>

            <div className="bg-[#0F0B24] border border-[#8245ec]/20 rounded-2xl p-5 text-center">
              <h3 className="text-3xl font-bold text-[#8245ec]">8.98</h3>
              <p className="text-gray-400 mt-2 text-sm">
                CGPA
              </p>
            </div>

          </div>

          {/* Highlights */}

          <div className="flex flex-wrap gap-3 mt-10">

            <span className="px-4 py-2 rounded-full border border-[#8245ec] text-gray-300 text-sm">
              Software Developer @ Highspring
            </span>

            <span className="px-4 py-2 rounded-full border border-[#8245ec] text-gray-300 text-sm">
              Full Stack Developer Intern
            </span>

            <span className="px-4 py-2 rounded-full border border-[#8245ec] text-gray-300 text-sm">
              GSSoC 2024 Contributor
            </span>

            <span className="px-4 py-2 rounded-full border border-[#8245ec] text-gray-300 text-sm">
              GATE Qualified
            </span>

          </div>

        </div>

        {/* Right Side */}

        <div className="lg:w-1/2 flex justify-center">

          <Tilt
            tiltMaxAngleX={10}
            tiltMaxAngleY={10}
            perspective={1200}
            transitionSpeed={1500}
            scale={1.02}
          >

            <div className="w-72 h-72 md:w-[420px] md:h-[420px] rounded-full bg-gradient-to-r from-[#8245ec] via-[#9d4edd] to-[#8245ec] p-2 shadow-[0_0_60px_rgba(130,69,236,0.5)]">

              <img
                src={profileImage}
                alt="Shreya Pandey"
                className="w-full h-full rounded-full object-cover border-4 border-[#050414]"
              />

            </div>

          </Tilt>

        </div>

      </div>
    </section>
  );
};

export default About;