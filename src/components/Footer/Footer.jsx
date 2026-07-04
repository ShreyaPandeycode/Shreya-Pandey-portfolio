import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  const handleScroll = (sectionId) => {
    const section = document.getElementById(sectionId);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#0F0B24] border-t border-[#8245ec]/20 py-10 px-[7vw] text-white">
      <div className="max-w-7xl mx-auto text-center">

        <h2 className="text-3xl font-bold text-[#8245ec]">
          Shreya Pandey
        </h2>

        <p className="text-gray-400 mt-2">
          Software Engineer • Full Stack Developer
        </p>

        <div className="flex justify-center flex-wrap gap-6 mt-8">

          <button onClick={() => handleScroll("about")} className="hover:text-[#8245ec]">
            About
          </button>

          <button onClick={() => handleScroll("skills")} className="hover:text-[#8245ec]">
            Skills
          </button>

          <button onClick={() => handleScroll("experience")} className="hover:text-[#8245ec]">
            Experience
          </button>

          <button onClick={() => handleScroll("work")} className="hover:text-[#8245ec]">
            Projects
          </button>

          <button onClick={() => handleScroll("education")} className="hover:text-[#8245ec]">
            Education
          </button>

          <button onClick={() => handleScroll("contact")} className="hover:text-[#8245ec]">
            Contact
          </button>

        </div>

        <div className="flex justify-center gap-8 mt-8 text-2xl">

          <a
            href="https://github.com/ShreyaPandeycode"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#8245ec] transition"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/shreya-pandey-761779283/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#8245ec] transition"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:your-email@gmail.com"
            className="hover:text-[#8245ec] transition"
          >
            <FaEnvelope />
          </a>

        </div>

        <p className="text-gray-500 mt-8 text-sm">
          © {new Date().getFullYear()} Shreya Pandey. Built with React & Tailwind CSS.
        </p>

      </div>
    </footer>
  );
};

export default Footer;