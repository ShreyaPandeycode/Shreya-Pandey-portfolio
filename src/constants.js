// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import scholarrankLogo from './assets/company_logo/scholarrankLogo.jpg';
import civilmantraLogo from './assets/company_logo/civilmantraLogo.png';

// Education Section Logo's
import csjmlogo from './assets/education_logo/csjmu.png';
import maharanalogo from './assets/education_logo/maharana.jpeg';
// import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
import aivartaLogo from "./assets/projects_logo/aivartaLogo.png";
import simonLogo from "./assets/projects_logo/simonLogo.jpg";
import webprojectsLogo from "./assets/projects_logo/webprojectsLogo.jpg";
import financeLogo from "./assets/projects_logo/financeLogo.png";
import smartbillingLogo from "./assets/projects_logo/smartbillingLogo.png";
import steamifyLogo from "./assets/projects_logo/steamifyLogo.png";



export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'SASS', logo: sassLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Angular', logo: angularLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Next JS', logo: nextjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Express JS', logo: expressjsLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

 export const experiences = [
  {
    id: 0,
    img: scholarrankLogo,
    role: "Full Stack Developer Intern",
    company: "ScholarRank AI",
    date: "June 2025 - September 2025",
    desc: "Designed and delivered 'Aarogya Gramin', a rural healthcare web platform serving 10,000+ users. Implemented online appointment scheduling, digital health records, and telemedicine support. Built responsive user interfaces using React.js and Tailwind CSS, integrated RESTful APIs, and optimized frontend performance resulting in ~30% faster page load times.",
    skills: [
      "React.js",
      "Tailwind CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "Git",
    ],
  },
  {
    id: 1,
    img: civilmantraLogo,
    role: "DSA Subject Expert (Academic Content Contributor)",
    company: "Civil Mantra – Unique Series",
    date: "July 2025 - October 2025",
    desc: "Created structured educational content on Data Structures and Algorithms for 1,000+ learners. Delivered video lectures covering arrays, recursion, sorting, and searching. Conducted live problem-solving sessions and collaborated with academic teams to enhance learning outcomes.",
    skills: [
      "Data Structures",
      "Algorithms",
      "Problem Solving",
      "Teaching",
      "C++",
      "Java",
    ],
  },
];

  export const education = [
    {
      id: 0,
      img: csjmlogo,
      school: "CHHATRAPATI SHAHU JI MAHARAJ UNIVERSITY",
      date: "Oct 2022 - Jun 2026",
      grade: "9.08 CGPA",
      desc: "Pursuing B.Tech in Computer Science with strong foundations in Data Structures and Algorithms, Object-Oriented Programming, Database Management Systems, Operating Systems, and Computer Networks.Actively involved in full-stack development projects, internships, open-source contributions, and competitive programming. Qualified GATE 2025 and internal round of Smart India Hackathon (SIH).",
      degree: "Master of Computer Applications - MCA",
    },
      {
    id: 2,
    degree: "Senior Secondary (Class XII)",
    school: "Maharana Pratap Education Centre",
    date: "2020 – 2022",
    grade: "Percentage: 95%",
    desc:
      "Completed Class XII with excellent academic performance, specializing in Physics, Chemistry, and Mathematics. Developed strong analytical, problem-solving, and logical reasoning skills that laid the foundation for computer science studies.",
    img: maharanalogo,
  },
  {
    id: 3,
    degree: "Secondary School (Class X)",
    school: "Maharana Pratap Education Centre",
    date: "2018 – 2020",
    grade: "Percentage: 94.6%",
    desc:
      "Completed Class X with outstanding academic results, demonstrating consistency, discipline, and a strong aptitude for mathematics and science subjects.",
    img: maharanalogo,
  },
    
  ];
  
 export const projects = [
  {
    id: 5,
    title: "Steamify – Video Chat Application",
    description:
      "A real-time video chat application built using WebRTC and the MERN stack. Enabled peer-to-peer video/audio communication with room management, signaling, and authentication features.",
    image: steamifyLogo,
    tags: ["WebRTC", "React.js", "Node.js", "MongoDB", "Express.js"],
    github: "https://github.com/ShreyaPandeycode/steamify-video-chat-app",
    webapp: "",
  },
  {
    id: 4,
    title: "Smart Billing System",
    description:
      "An AI-powered smart billing system using computer vision for real-time product detection and automated checkout. Integrated object detection models to reduce manual billing and improve checkout efficiency.",
    image: smartbillingLogo,
    tags: ["Python", "OpenCV", "Machine Learning", "YOLO"],
    github: "https://github.com/ShreyaPandeycode/smart_checkout_demo",
    webapp: "",
  },
  {
    id: 3,
    title: "AI Finance Tracker",
    description:
      "A full-stack personal finance management platform with income and expense analytics. Implemented secure authentication, protected REST APIs, and interactive dashboards for financial insights.",
    image: financeLogo,
    tags: ["React.js", "Node.js", "MongoDB", "Express.js", "REST API"],
    github: "https://github.com/ShreyaPandeycode/personal-Ai-finance-tracker-",
    webapp: "",
  },
  {
    id: 2,
    title: "Web Projects Collection",
    description:
      "A curated collection of frontend web projects showcasing strong fundamentals in HTML, CSS, and JavaScript. Focuses on responsive design, UI components, and interactive features built through hands-on practice.",
    image: webprojectsLogo,
    tags: ["HTML", "CSS", "JavaScript", "Frontend"],
    github: "https://github.com/ShreyaPandeycode/webprojects",
    webapp: "",
  },
  {
    id: 1,
    title: "Simon Play Game",
    description:
      "A browser-based interactive memory game inspired by the classic Simon game. Built using JavaScript logic, event handling, and dynamic UI updates to enhance user engagement and cognitive challenge.",
    image: simonLogo,
    tags: ["JavaScript", "HTML", "CSS", "Game Logic"],
    github: "https://github.com/ShreyaPandeycode/simon_play",
    webapp: "",
  },
  {
    id: 0,
    title: "AI Varta – AI Chat Application",
    description:
      "A full-stack AI-powered chat application enabling real-time conversations with AI. Implemented secure backend APIs, prompt handling, and responsive UI to deliver seamless user interactions.",
    image: aivartaLogo,
    tags: ["React.js", "Node.js", "Express.js", "AI", "API", "JavaScript"],
    github: "https://github.com/ShreyaPandeycode/AI-varta-App",
    webapp: "",
  },
];
