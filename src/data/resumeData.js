export const personalInfo = {
  name: "Bazed Gul",
  title: "Full Stack Developer",
  location: "Lahore, Pakistan",
  email: "bazedmmii@gmail.com",
  phone: "+923100933994",
  linkedin: "https://linkedin.com/in/bazedgul",
  github: "https://github.com/bazedgul",
  summary: "Results-driven Full Stack Developer with hands-on experience building responsive web applications using the MERN stack and Laravel. Specializes in frontend development with React.js, Tailwind CSS, Redux Toolkit, and RTK Query.",
};

export const experience = [
  {
    id: 1,
    role: "Full Stack Developer",
    company: "Zikra InfoTech LLC",
    location: "Lahore, Pakistan",
    period: "Dec 2025 - Present",
    startDate: "2025-12",
    type: "fulltime",
    highlights: [
      "Developed Z360 Product, a comprehensive business management platform with Laravel + Inertia.js + React.js",
      "Built GTM Hub (Go-To-Market platform) integrating Zoominfo for lead generation",
      "Created browser extension for capturing and processing leads from Zoominfo",
      "Integrated AI-powered prospecting using Kimi and GLM models",
      "Developed SDR Dashboard for tracking outreach activity and campaign performance",
    ],
    techStack: ["Laravel", "Inertia.js", "React.js", "Kimi AI", "GLM Model", "Zoominfo API"],
  },
  {
    id: 2,
    role: "Associate Software Engineer",
    company: "Txend-TXD Inc",
    location: "Lahore, Pakistan",
    period: "Feb 2025 - Nov 2025",
    startDate: "2025-02",
    type: "fulltime",
    highlights: [
      "Developed mobile-first fintech web app using React.js and Tailwind CSS",
      "Integrated Redux Toolkit and RTK Query for state management",
      "Built and published custom npm packages for reusable components",
      "Implemented webcam scanning for real-time offer redemptions",
      "Optimized app performance and mobile responsiveness",
    ],
    techStack: ["React.js", "Tailwind CSS", "Redux Toolkit", "RTK Query", "npm"],
  },
  {
    id: 3,
    role: "Software Engineering Intern",
    company: "Txend-TXD Inc",
    location: "Lahore, Pakistan",
    period: "Nov 2024 - Feb 2025",
    startDate: "2024-11",
    type: "internship",
    highlights: [
      "Developed MERN stack projects including To-Do App and Authentication System",
      "Contributed to FinTech project for peer-to-peer and cross-border money transfers",
      "Enabled instant fund transfers for migrants in local currency",
    ],
    techStack: ["MongoDB", "Express.js", "React.js", "Node.js"],
  },
  {
    id: 4,
    role: "Frontend Developer Intern",
    company: "RE2QA PVT. LTD",
    location: "Lahore, Pakistan",
    period: "Sept 2024 - Nov 2024",
    startDate: "2024-09",
    type: "internship",
    highlights: [
      "Built user login/signup features for real estate platform with ReactJS",
      "Implemented role-based login for multiple user types",
      "Handled backend authentication using PHP",
      "Worked on WordPress for property listings",
    ],
    techStack: ["React.js", "Bootstrap", "PHP", "WordPress"],
  },
];

export const skills = {
  frontend: [
    { name: "React.js", level: 95, icon: "react", color: "#61DAFB" },
    { name: "TypeScript", level: 85, icon: "typescript", color: "#3178C6" },
    { name: "JavaScript", level: 95, icon: "javascript", color: "#F7DF1E" },
    { name: "Tailwind CSS", level: 90, icon: "tailwind", color: "#06B6D4" },
    { name: "Redux Toolkit", level: 85, icon: "redux", color: "#764ABC" },
  ],
  backend: [
    { name: "Laravel", level: 85, icon: "laravel", color: "#FF2D20" },
    { name: "Node.js", level: 80, icon: "nodejs", color: "#339933" },
    { name: "Express.js", level: 80, icon: "express", color: "#000000" },
    { name: "PHP", level: 75, icon: "php", color: "#777BB4" },
    { name: "Inertia.js", level: 80, icon: "inertia", color: "#9553E9" },
  ],
  database: [
    { name: "MongoDB", level: 80, icon: "mongodb", color: "#47A248" },
    { name: "MySQL", level: 75, icon: "mysql", color: "#4479A1" },
    { name: "MSSQL", level: 70, icon: "mssql", color: "#CC2927" },
  ],
  ai: [
    { name: "Kimi AI", level: 75, icon: "ai", color: "#00f5ff" },
    { name: "GLM Model", level: 70, icon: "ai", color: "#bf5af2" },
    { name: "Groq AI", level: 75, icon: "ai", color: "#30d158" },
    { name: "BERT", level: 65, icon: "ai", color: "#ff9f0a" },
  ],
  tools: [
    { name: "Git & GitHub", level: 90, icon: "git", color: "#F05032" },
    { name: "Vite", level: 85, icon: "vite", color: "#646CFF" },
    { name: "npm", level: 85, icon: "npm", color: "#CB3837" },
  ],
};

export const projects = [
  {
    id: 1,
    title: "Z360 Product",
    description: "Comprehensive business management platform built under Zikra InfoTech. Developed and integrated key product modules ensuring seamless frontend-backend communication.",
    techStack: ["Laravel", "Inertia.js", "React.js"],
    category: "Enterprise",
    featured: true,
    image: null,
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 2,
    title: "GTM Hub",
    description: "Go-To-Market sales intelligence platform for generating and managing leads via Zoominfo integration. Built browser extension for capturing leads and running targeted outreach campaigns.",
    techStack: ["React.js", "Node.js", "Kimi AI", "GLM Model", "Zoominfo API", "Browser Extension"],
    category: "SaaS",
    featured: true,
    image: null,
    liveUrl: null,
    githubUrl: null,
  },
  {
    id: 3,
    title: "AI Voice Assistant",
    description: "Voice-enabled web assistant using microphone input, real-time speech-to-text, and AI-generated voice responses via Groq AI.",
    techStack: ["React", "Python", "Flask", "Groq AI", "Tailwind CSS", "SpeechRecognition"],
    category: "AI/ML",
    featured: true,
    image: null,
    liveUrl: null,
    githubUrl: "https://github.com/bazedgul/AI-Assistant",
  },
  {
    id: 4,
    title: "Kisan Connect",
    description: "Production-grade platform for Pakistani farmers to manage seeds, tractors, fertilizers, and mandi rates with OTP login, role-based dashboards, and multilingual support.",
    techStack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT", "Twilio"],
    category: "AgriTech",
    featured: true,
    image: null,
    liveUrl: null,
    githubUrl: "https://github.com/bazedgul/kisan-app",
  },
  {
    id: 5,
    title: "Task Management App",
    description: "Full-stack task manager with JWT auth, role-based access, real-time activity log, dark/light mode, and multilingual support.",
    techStack: ["React", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "JWT"],
    category: "Productivity",
    featured: false,
    image: null,
    liveUrl: null,
    githubUrl: "https://github.com/bazedgul/Task-Management",
  },
  {
    id: 6,
    title: "Spam Detection & Sentiment Analysis",
    description: "Final Year Project - Web app for real-time tweet spam detection and sentiment analysis using Python ML models (BERT), with a Gemini chatbot for user interaction.",
    techStack: ["MERN Stack", "Python", "BERT", "Google Gemini"],
    category: "AI/ML",
    featured: true,
    image: null,
    liveUrl: null,
    githubUrl: null,
  },
];

export const stats = {
  yearsOfExperience: "1.5+",
  projectsCompleted: "10+",
  techSpoken: ["JavaScript", "PHP", "Python", "TypeScript"],
  companiesWorked: 3,
  coffeeConsumed: "500+",
};

export const education = {
  degree: "Bachelor of Software Engineering",
  institution: "University of Lahore",
  location: "Lahore, Pakistan",
  period: "Oct 2020 - Aug 2024",
  achievements: [
    "Participated in coding competitions",
    "Engaged in coding forums and online communities",
  ],
};

export const certifications = [
  {
    title: "Web Frontend (JavaScript, HTML5, CSS3)",
    issuer: "LinkedIn",
    date: "Jan 2021",
  },
  {
    title: "English Language Course",
    issuer: "American Communication Council",
    date: "Mar 2011",
  },
];
