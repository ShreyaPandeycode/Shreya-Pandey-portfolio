// ==========================
// Tech Logos
// ==========================
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import nextjsLogo from "./assets/tech_logo/nextjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";

import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import springbootLogo from "./assets/tech_logo/springboot.png";

import mongodbLogo from "./assets/tech_logo/mongodb.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import postgreLogo from "./assets/tech_logo/postgre.png";

import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import typescriptLogo from "./assets/tech_logo/typescript.png";

import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
import figmaLogo from "./assets/tech_logo/figma.png";
import vercelLogo from "./assets/tech_logo/vercel.png";

// ==========================
// Company Logos
// ==========================

import highspringLogo from "./assets/company_logo/highspringLogo.png";
import scholarrankLogo from "./assets/company_logo/scholarrankLogo.jpg";
import civilmantraLogo from "./assets/company_logo/civilmantraLogo.png";

// ==========================
// Education Logos
// ==========================

import csjmlogo from "./assets/education_logo/csjmu.png";
import maharanalogo from "./assets/education_logo/maharana.jpeg";

// ==========================
// Project Logos
// ==========================

import smartbillingLogo from "./assets/projects_logo/smartbillingLogo.png";
import financeLogo from "./assets/projects_logo/financeLogo.png";
import steamifyLogo from "./assets/projects_logo/steamifyLogo.png";
import aarogyagraminLogo from "./assets/projects_logo/aarogyagraminLogo.png";
import globalConnectLogo from "./assets/projects_logo/globalConnectLogo.jpg";
import bookMyMovieLogo from "./assets/projects_logo/bookMyMovieLogo.png";

// ==========================
// Skills
// ==========================

export const SkillsInfo = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React.js", logo: reactjsLogo },
      { name: "Next.js", logo: nextjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
    ],
  },

  {
    title: "Backend",
    skills: [
      { name: "Node.js", logo: nodejsLogo },
      { name: "Express.js", logo: expressjsLogo },
      { name: "Spring Boot", logo: springbootLogo },
      { name: "MongoDB", logo: mongodbLogo },
      { name: "MySQL", logo: mysqlLogo },
      { name: "PostgreSQL", logo: postgreLogo },
    ],
  },

  {
    title: "Languages",
    skills: [
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "TypeScript", logo: typescriptLogo },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Postman", logo: postmanLogo },
      { name: "Vercel", logo: vercelLogo },
      { name: "Figma", logo: figmaLogo },
    ],
  },
];

// ==========================
// Experience
// ==========================

export const experiences = [
  {
    id: 0,
    img: highspringLogo,
    role: "Software Developer",
    company: "Highspring India Pvt. Ltd.",
    date: "Jan 2026 – Jun 2026",
    location: "Gurgaon, India",

    points: [
      "Developed scalable enterprise applications using Python, SQL and REST APIs.",
      "Built backend modules and integrated APIs for workforce management solutions.",
      "Worked with Spring Boot, Angular and PostgreSQL to develop production-ready features.",
      "Automated business workflows using Selenium, BeautifulSoup and Google Cloud Platform.",
      "Collaborated in Agile teams, participated in code reviews and production deployments."
    ],

    skills: [
      "Python",
      "Java",
      "Spring Boot",
      "Angular",
      "SQL",
      "REST APIs",
      "PostgreSQL",
      "Google Cloud",
      "Selenium",
      "BeautifulSoup",
      "Git",
      "Agile"
    ],
  },

  {
    id: 1,
    img: scholarrankLogo,
    role: "Full Stack Developer Intern",
    company: "ScholarRank AI",
    date: "Jun 2025 – Sep 2025",
    location: "Remote",

    points: [
      "Built Aarogya Gramin, a rural healthcare platform serving 10,000+ users.",
      "Developed reusable React.js components and responsive dashboards.",
      "Integrated frontend with REST APIs and backend services.",
      "Improved frontend performance and optimized page loading.",
      "Worked closely with backend developers to deliver production-ready features."
    ],

    skills: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JavaScript",
      "REST APIs",
      "Git"
    ],
  },

  {
    id: 2,
    img: civilmantraLogo,
    role: "DSA Subject Expert",
    company: "Civil Mantra",
    date: "Jul 2025 – Oct 2025",

    points: [
      "Prepared Data Structures & Algorithms content.",
      "Solved coding problems and mentored students.",
      "Created educational material covering arrays, recursion, sorting and searching."
    ],

    skills: [
      "Data Structures",
      "Algorithms",
      "Java",
      "Problem Solving",
      "Teaching"
    ],
  },
];

// ==========================
// Education
// ==========================

export const education = [
  {
    id: 0,
    img: csjmlogo,
    school: "Chhatrapati Shahu Ji Maharaj University",
    degree: "Bachelor of Technology (Computer Science)",
    date: "2022 – 2026",
    grade: "CGPA: 8.98",

    desc:
      "Studied Data Structures, Algorithms, DBMS, Operating Systems, Computer Networks and Software Engineering. Completed multiple full-stack and AI-based projects while participating in internships and competitive programming.",
  },

  {
    id: 1,
    img: maharanalogo,
    school: "Maharana Pratap Education Centre",
    degree: "Senior Secondary (Class XII)",
    date: "2020 – 2022",
    grade: "95%",

    desc:
      "Physics, Chemistry and Mathematics with distinction.",
  },

  {
    id: 2,
    img: maharanalogo,
    school: "Maharana Pratap Education Centre",
    degree: "Secondary School (Class X)",
    date: "2018 – 2020",
    grade: "94.6%",

    desc:
      "Completed secondary education with excellent academic performance.",
  },
];

// ==========================
// Projects
// ==========================

export const projects = [
  {
    id: 0,
    title: "SmartCheckout AI",
    description:
      "An AI-powered retail automation platform using YOLOv8 and OpenCV for real-time product detection, automated billing, invoice generation, inventory management, and seamless checkout experience.",

    image: smartbillingLogo,

    tags: [
      "Python",
      "YOLOv8",
      "OpenCV",
      "FastAPI",
      "SQLite",
      "Computer Vision",
      "AI",
    ],

    github: "https://github.com/ShreyaPandeycode/SmartCheckout.git",
    webapp: "",
  },

  {
    id: 1,
    title: "Personal AI Finance Tracker",
    description:
      "A modern full-stack finance management platform with secure authentication, budgeting, analytics dashboards, expense tracking, and AI-powered financial insights.",

    image: financeLogo,

    tags: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS",
      "AI",
    ],

    github:
      "https://github.com/ShreyaPandeycode/personal-Ai-finance-tracker-",
    webapp: "",
  },

  {
    id: 2,
    title: "Aarogya Gramin",
    description:
      "Developed during my internship at ScholarRank AI, Aarogya Gramin is a rural healthcare platform supporting appointment booking, telemedicine, digital health records, doctor management, and healthcare accessibility.",

    image: aarogyagraminLogo,

    tags: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "Healthcare",
    ],

    github: "https://github.com/AnshSharma-10/ArogyaGramin",
    webapp: "",
  },

  {
    id: 3,
    title: "Steamify",
    description:
      "A real-time video conferencing platform built using the MERN stack and WebRTC supporting authentication, room management, peer-to-peer video/audio communication, and screen sharing.",

    image: steamifyLogo,

    tags: [
      "React.js",
      "Node.js",
      "MongoDB",
      "WebRTC",
      "Socket.io",
    ],

    github:
      "https://github.com/ShreyaPandeycode/steamify-video-chat-app",
    webapp: "",
  },

  {
    id: 4,
    title: "Global Connect",
    description:
      "A social networking platform featuring user authentication, profile management, posts, likes, comments, and responsive user experience built using the MERN stack.",

    image: globalConnectLogo,

    tags: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "JWT",
    ],

    github:
      "https://github.com/ShreyaPandeycode/Global-Connect.git",
    webapp: "",
  },

  {
    id: 5,
    title: "Book My Movie",
    description:
      "A movie ticket booking application supporting authentication, movie listings, seat selection, booking workflow, and responsive UI built using React and Node.js.",

    image: bookMyMovieLogo,

    tags: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Express.js",
      "JWT",
    ],

    github:
      "https://github.com/ShreyaPandeycode/book-my-movie.git",
    webapp: "",
  },
];