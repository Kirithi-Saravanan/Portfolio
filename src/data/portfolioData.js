export const personalInfo = {
  name: "Kirith Malini D S",
  title: "Computer Science Engineering Student & Full-Stack Developer",
  description: "I build practical web applications and enjoy solving problems through code, with a strong interest in full-stack development, Java and Data Structures & Algorithms.",
  about: "I'm a Computer Science and Engineering student at Sri Eshwar College of Engineering with a strong interest in full-stack development and problem solving.\n\nI enjoy building applications that solve practical problems, working across frontend and backend technologies, and continuously improving my understanding of Data Structures & Algorithms and core computer science concepts.",
  email: "kirithisaravanan2007@gmail.com"
};

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/kirithi-saravanan-4213a0328/",
  github: "https://github.com/Kirithi-Saravanan",
  leetcode: "https://leetcode.com/u/Kirithmalini/",
  skillrack: "http://www.skillrack.com/profile/514968/e3a3f8737a226c657560e47afe00e4205ae1e08c",
  codechef: "https://www.codechef.com/users/kirithi"
};

export const skills = {
  languages: ["Java", "JavaScript", "HTML", "CSS"],
  technologies: ["Tailwind CSS", "Node.js", "ExpressJS", "ReactJS"],
  database: ["SQL", "MongoDB"],
  tools: ["GitHub", "Canva", "Figma", "VS Code"],
  coreConcepts: ["DSA", "OOPS", "DBMS"]
};

export const projects = [
  {
    name: "MediGuard AI",
    year: "2026",
    type: "Team Project",
    description: "An AI-powered healthcare platform designed to securely manage patient medical records, prescriptions, and health information in one place. The system helps identify potential drug interactions, allergy conflicts, duplicate medications, and other prescription-related risks, enabling safer and more informed healthcare decisions.",
    technologies: ["React", "TypeScript", "Vite", "Node.js", "MongoDB", "Firebase", "Groq Llama"],
    features: [
      "AI-powered prescription OCR using Groq Llama",
      "Secure consent management with digital signatures",
      "AI-based drug interaction checks",
      "Cloud storage",
      "Offline IndexedDB caching"
    ]
  },
  {
    name: "Shipment Tracking System",
    year: "2025",
    type: "",
    description: "A web-based shipment management application designed to simplify the process of handling and tracking packages throughout their delivery lifecycle. The platform allows users to create shipments, monitor delivery status, view shipment history, manage package information, and track updates, providing a transparent and efficient shipment management experience.",
    technologies: ["Spring Boot", "Thymeleaf", "JPA/Hibernate", "MySQL"],
    features: [
      "Shipment registration",
      "Delivery status tracking",
      "Shipment history",
      "Timely updates",
      "Role-based access",
      "Package management",
      "Delivery lifecycle monitoring"
    ]
  },
  {
    name: "Habit Tracking System",
    year: "2025",
    type: "",
    description: "A full-stack habit management application designed to help users build and maintain positive habits through structured goal setting and daily tracking. Users can create and manage personalized habits, record their daily progress, monitor streaks and consistency, and visualize their progress over time to stay motivated and improve their productivity.",
    technologies: ["MongoDB", "Express.js", "React", "Node.js"],
    features: [
      "Habit creation and management",
      "Daily progress tracking",
      "Personalized goals",
      "Consistency monitoring"
    ]
  }
];

export const experience = [
  {
    position: "MERN Stack Intern",
    company: "Better Tomorrow",
    date: "December 2025",
    description: "Developed an E-Commerce Platform <strong>(KIRAA)</strong> designed to provide a seamless online shopping experience, enabling users to browse products, manage their cart, place orders, and track purchases through an intuitive interface. The platform also includes product and order management features for efficient store administration.",
    skillsAcquired: {
      Frontend: ["HTML", "CSS", "JavaScript", "ReactJS", "TailwindCSS"],
      Backend: ["Node.js", "Express.js", "REST APIs", "MongoDB"],
      Cloud: ["AWS EC2", "AWS S3", "AWS IAM"]
    }
  }
];

export const education = [
  {
    institution: "Sri Eshwar College of Engineering",
    degree: "B.E. Computer Science and Engineering",
    duration: "2024–2028",
    score: "8.45 CGPA — 4th semester"
  },
  {
    institution: "Lotus Matric Higher Secondary School",
    degree: "HSC",
    duration: "2022–2024",
    score: "96%"
  },
  {
    institution: "Lotus Matric Higher Secondary School",
    degree: "SSLC",
    duration: "2021–2022",
    score: "95%"
  }
];

export const achievements = [
  {
    title: "Shortlisted to KAHE Hackathon 2K26",
    details: "National Level Hackathon - Karpagam Academy of Higher Education",
    year: "2026",
    highlight: false
  },
  {
    title: "Secured First Place in Pitch Fest at Dhrona Event",
    details: "Intra College",
    year: "2026",
    highlight: true
  },
  {
    title: "Elite Certificate in NPTEL – Programming in Java",
    details: "",
    year: "2025",
    highlight: false
  }
];

export const codingProfiles = [
  {
    name: "LeetCode",
    stats: "130+ Problems Solved",
    url: socialLinks.leetcode,
    extra: null
  },
  {
    name: "SkillRack",
    stats: "1100+ Problems Solved",
    url: socialLinks.skillrack,
    extra: "5 Certificates • 300+ Bronze"
  },
  {
    name: "CodeChef",
    stats: "60+ Problems Solved",
    url: socialLinks.codechef,
    extra: "Bronze Badge"
  }
];

export const certifications = [
  {
    name: "SQL Intermediate",
    issuer: "HackerRank",
    year: "2025"
  },
  {
    name: "Java Programming Badge",
    issuer: "Oracle",
    year: "2025"
  },
  {
    name: "Introduction to Java on Azure",
    issuer: "Microsoft Learn",
    year: "2025"
  },
  {
    name: "Mastering Data Structures and Algorithms using C and C++",
    issuer: "Udemy",
    year: "2025"
  },
  {
    name: "Introduction to Java",
    issuer: "Scaler",
    year: "2025"
  },
  {
    name: "CPP Training",
    issuer: "IIT Bombay",
    year: "2024"
  }
];
