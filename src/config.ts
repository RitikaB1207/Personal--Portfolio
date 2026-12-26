// -------------------------
// Type Definitions
// -------------------------

export interface Project {
  name: string;
  description: string;
  link?: string;
  skills: string[];
}

export interface ExperienceItem {
  company: string;
  title: string;
  dateRange: string;
  bullets: string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  dateRange: string;
  achievements: string[];
}

export interface CertificateItem {
  title: string;
  description: string
  image: string;
  provider: String;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  accentColor: string;
  social: {
    email: string;
    linkedin: string;
    github: string;
  };
  aboutMe: string;
  skills: string[];
  projects: Project[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certificate: CertificateItem[];
}

// -------------------------
// Config Object
// -------------------------

export const siteConfig: SiteConfig = {
  name: "Ritika Barve",
  title: "Executive - Frontend Developer @ Tata Trent Ltd | React.js • TypeScript • Next.js • JavaScript • HTML5 • CSS3  | Building Scalable Web Platforms | 3.11+ YOE",
  description: "Portfolio website of Ritika Barve",
  accentColor: "#1d4ed8",

  social: {
    email: "rbarve14@gmail.com",
    linkedin: "https://www.linkedin.com/in/ritika-barve-frontend-developer/",
    github: "https://github.com/RitikaB1207",
  },

  aboutMe:
   "Frontend Developer with 3.11+ years of experience at Tata Trent, specializing in React.js, JavaScript and modern frontend development. Experienced in developing responsive, scalable enterprise e-commerce applications with reusable React components, REST API integration, authentication, React Hooks, lazy loading and performance optimization.Hands-on experience with TypeScript, Tailwind CSS with a strong interest in building applications using React.js and Next.js.Have led multiple projects including Universal Consent and Preference Management, Zudio Banner CRM, and frontend functionality development for Westside, Samoh, and Burnt Toast.",

  skills: [
    "React.js",
    "Next.js",
    "Javascript (ES6+)",
    "API Integration",
    "Authentication",
    "HTML5",
    "CSS3",
    "Tailwind CSS",
    "Webpack",
    "Web Server",
    "Express.js",
    "TypeScript",
    "Git & GitHub",
    "Responsive Design",
  ],

  projects: [
    {
      name: "App Banner CRM",
      description:
        "Created a Banner CRM dashboard for Zudio enabling secure login, live banner previews, and easy upload-to-publish functionality for updating app banners.",
      skills: ["React", "JavaScript", "CSS"],
    },
    {
      name: "The Quick Quiz",
      description:
        "Developed an interactive quiz app with dynamic UI, progress tracking, and a spinning loader using JavaScript and CSS animations. Integrated the Open Trivia DB API with Fetch API and Local Storage for managing scores. Utilized modern ES6+ features and responsive design for a smooth user experience.",
      link: "https://quick-quiz-pi.vercel.app/",
      skills: ["React", "JavaScript", "CSS", "Vercel Deployment"],
    },
    {
      name: "React Product Catalog",
      description:
        "Developed a responsive product catalog application with dynamic search and category-based filtering using React. Implemented reusable component architecture, optimized rendering, and clean UI interactions for an efficient browsing experience.",
      link: "https://react-product-app-liart.vercel.app/",
      skills: ["React", "JavaScript", "CSS", "Webpack", "Web Server", "Express.js", "Vercel Deployment"],
    },
    {
      name: "Personal Portfolio",
      description:
        "Replicated a modern Astro-based portfolio and customized it with polished UI, dynamic sections, and responsive layouts. Built using Astro, Tailwind CSS v4, and TypeScript for a fast, clean, and professional web experience.",
      link: "#",
      skills: ["Astro", "Tailwind CSS v4", "TypeScript", "Tabler Icons", "Responsive Design", "Vercel Deployment"],
    },

  ],

  experience: [

    {
      company: "Tata Trent LTD",
      title: "Executive - Frontend Web Developer",
      dateRange: "April 2026 - Present",
      bullets: [
       "Developing and maintaining responsive, scalable frontend applications using React.js, JavaScript, TypeScript, Tailwind CSS.",
      "Working with REST APIs, browser APIs and modern frontend development workflows to build and integrate application functionality.",
      "Collaborating with product, backend and other cross-functional teams to deliver frontend features aligned with business requirements.",
      "Developed Universal Consent and Preference Management for Samoh, implementing dynamic consent workflows and user preference handling."
],
    },
    {
      company: "Tata Trent LTD",
      title: "- Junior Executive -Frontend Web Developer",
      dateRange: "Jan 2024 - April 2026",
      bullets: [
        "Developed and maintained multi-brand e-commerce applications using React.js, JavaScript, HTML5 and CSS3, with reusable component-based architecture.",
        "Integrated REST APIs for dynamic product data rendering and utilized React Hooks (useState, useEffect), conditional rendering, and Lazy Loading strategies to deliver scalable, seamless user experiences.",
        "Debugged and optimized React-based applications to improve frontend responsiveness and user experience."
        ],
    },
    {
      company: "Tata Trent LTD",
      title: "Trainee - Frontend Web Developer",
      dateRange: "Jan 2023 - Jan 2024",
      bullets: [
        "Built responsive web pages and reusable UI components using HTML5, CSS3 and JavaScript.",
        "Developed internal employee platforms involving authentication, employee ID validation and API integration.",
        "Collaborated with backend teams to implement frontend functionality and integrations."

        ],
    },
    {
      company: "Step One Digital Solutions, Mumbai",
      title: "Frontend Web Developer Intern",
      dateRange: "Jun 2021 - Aug 2021",
      bullets: [
        "Analyzed 50+ websites for UX improvements and designed frontend pages for an event registration platform using HTML, CSS, JavaScript & WordPress."
      ],
    },
  ],

  education: [
    {
      school: "Datta Meghe College of Engineering, Mumbai University",
      degree: "Bachelor of Electronics Engineering",
      dateRange: "2018 - 2022",
      achievements: [
        "Graduated with an overall 9.12 CGPA.",
        "Scored the 2nd highest CGPA of 9.75 during Semester 8.",
        "Secured top positions in coding competitions and hackathons, including a third-place award for a Python-based final-year project involving data analysis.",
      ],
    },
    {
      school: "Wamanrao Muranjan Jr. College, Mumbai",
      degree: "Higher Secondary Education",
      dateRange: "2016 - 2018",
      achievements: [
        "Excelled in Computer Science and Mathematics with strong academic performance.",
        "Developed early interest in programming and problem-solving.",
        "Strengthened core fundamentals in computer science and logic building.",
      ],
    },
    {
      school: "D.A.V Public School, Mumbai",
      degree: "Primary and Secondary Education",
      dateRange: "2003 - 2016",
      achievements: [
        "Maintained strong academic performance and passed 10th grade with distinction (9 GPA in Science).",
        "Participated in science exhibitions, Olympiads, and cultural activities.",
        "Achieved the ‘Rajya Puraskar’ (Governor’s Award) in Scouts and Guides.",
      ],
    },
  ],

  certificate: [
    {
      title: "Appreciation certificate",
      description: "Grateful to receive a Certificate of Appreciation for my contribution to the successful completion of the EOSS activity for Westside GCC and Burnt Toast at Tata Trent Ltd. It was a rewarding experience where I took ownership, collaborated closely with cross-functional teams, and addressed production challenges to drive a smooth and successful delivery.",
      image: "Tata Trent - Appreciation certificate.jpg",
      provider: "Tata Trent Ltd"
    },
    {
      title: "AI Tools Workshop",
      description: "Learned core web development concepts and practical React.js skills through hands-on modules.",
      image: "AI Tools Workshop.jpg",
      provider: "Be10X"
    },
    {
      title: "Web Development & React.js",
      description: "Learned core web development concepts and practical React.js skills through hands-on modules.",
      image: "Web-Dev-React.jpg",
      provider: "Udemy"
    },
    {
      title: "The complete JavaScript course 2025 : From Zero to Expert!",
      description: "Learned modern JavaScript (ES6+), advanced concepts, and real-world application development patterns.",
      image: "JavaScript-2025.jpg",
      provider: "Udemy"
    },
    {
      title: "Information Security Awareness Training",
      description: "Gained essential knowledge of corporate information security principles and safe digital practices.",
      image: "IT-Security-Training.jpg",
      provider: "Tata Trent Ltd",
    },
    {
      title: "TATA - TCOC Certification",
      description: "Learned key ethical, professional, and compliance guidelines under the TATA Code of Conduct.",
      image: "TRENT-TCOC.jpg",
      provider: "Tata Trent Ltd"
    },

  ]

};
