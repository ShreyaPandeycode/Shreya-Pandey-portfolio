import React from "react";
import ReactTypingEffect from "react-typing-effect";
import Tilt from "react-parallax-tilt";
import profileImage from "../../assets/profile2.jpg";

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex items-center py-16 px-[7vw] md:px-[8vw] lg:px-[12vw] font-sans"
    >
      <div className="flex flex-col lg:flex-row items-center justify-between gap-16 w-full">

        {/* LEFT */}

        <div className="order-2 lg:order-1 lg:w-1/2">

          {/* Open To Work */}

          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-green-500 bg-green-500/10 text-green-400 text-sm font-medium">

            <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"></span>

            Open to Software Engineer & Full Stack Roles

          </div>

          {/* Title */}

          <p className="uppercase tracking-[0.35rem] text-[#8245ec] mt-8 font-semibold">
            SOFTWARE ENGINEER
          </p>

          <h1 className="text-6xl md:text-7xl font-black text-white leading-none mt-4">
            Shreya
            <br />
            <span className="text-[#8245ec]">Pandey</span>
          </h1>

          {/* Typing */}

          <div className="text-2xl md:text-3xl font-bold mt-8">

            <span className="text-white">
              Building&nbsp;
            </span>

            <span className="text-[#8245ec]">

              <ReactTypingEffect
                text={[
                  "AI Products",
                  "Enterprise Software",
                  "Backend Systems",
                  "Modern Web Applications",
                ]}
                speed={80}
                eraseSpeed={40}
                eraseDelay={1800}
                typingDelay={400}
              />

            </span>

          </div>

          {/* Short Description */}

          <p className="mt-8 text-gray-400 text-lg leading-8 max-w-xl">

            Software Engineer with professional experience building enterprise
            software, scalable backend systems and AI-powered web applications.

            Passionate about solving real-world problems using React, Next.js,
            Node.js, Python, PostgreSQL, MongoDB and modern software
            engineering practices.

          </p>

          {/* Buttons */}

          <div className="flex flex-wrap gap-4 mt-10">

            <a
              href="https://drive.google.com/open?id=1tUScCr5yHwPcNxfxehyFJFtxzv9uIG9Q&usp=drive_fs"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-[#8245ec] to-[#a855f7] text-white font-semibold hover:scale-105 transition"
            >
              Resume
            </a>

            <a
              href="https://github.com/ShreyaPandeycode"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-xl border border-[#8245ec] text-white hover:bg-[#8245ec] transition"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/shreya-pandey-761779283/"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-xl border border-[#8245ec] text-white hover:bg-[#8245ec] transition"
            >
              LinkedIn
            </a>

          </div>

          {/* Stats */}

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">

            {[
              ["2+", "Professional Roles"],
              ["6+", "Projects"],
              ["200+", "DSA Problems"],
              ["8.98", "CGPA"],
            ].map(([number, text]) => (

              <div
                key={text}
                className="rounded-2xl border border-[#8245ec]/30 bg-[#0F0B24] p-5 text-center hover:border-[#8245ec] transition"
              >

                <h3 className="text-3xl font-bold text-[#8245ec]">
                  {number}
                </h3>

                <p className="text-gray-400 mt-2 text-sm">
                  {text}
                </p>

              </div>

            ))}

          </div>

          {/* Badges */}

          <div className="flex flex-wrap gap-3 mt-10">

            <span className="px-4 py-2 rounded-full bg-[#8245ec]/10 border border-[#8245ec]/30 text-gray-300 text-sm">
              💼 Highspring
            </span>

            <span className="px-4 py-2 rounded-full bg-[#8245ec]/10 border border-[#8245ec]/30 text-gray-300 text-sm">
              🚀 ScholarRank AI
            </span>

            <span className="px-4 py-2 rounded-full bg-[#8245ec]/10 border border-[#8245ec]/30 text-gray-300 text-sm">
              🌟 GSSoC 2024
            </span>

            <span className="px-4 py-2 rounded-full bg-[#8245ec]/10 border border-[#8245ec]/30 text-gray-300 text-sm">
              ✈️ 5-Day AFSB Participant
            </span>

          </div>

        </div>

        {/* RIGHT */}

        <div className="order-1 lg:order-2 lg:w-1/2 flex justify-center">

          <Tilt
            tiltMaxAngleX={8}
            tiltMaxAngleY={8}
            perspective={1200}
            scale={1.03}
          >

            <div className="relative">

              <div className="absolute -inset-4 rounded-full bg-[#8245ec] blur-3xl opacity-30"></div>

              <div className="relative w-72 h-72 md:w-[460px] md:h-[460px] rounded-full p-2 bg-gradient-to-r from-[#8245ec] via-[#b76cff] to-[#8245ec]">

                <img
                  src={profileImage}
                  alt="Shreya Pandey"
                  className="w-full h-full rounded-full object-cover border-[6px] border-[#050414]"
                />

              </div>

            </div>

          </Tilt>

        </div>

      </div>
    </section>
  );
};

export default About;