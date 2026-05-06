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
  link: URL;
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
  title: "Frontend Web Developer | React.js Developer | UI/ UX Enthusiast",
  description: "Portfolio website of Ritika Barve",
  accentColor: "#1d4ed8",

  social: {
    email: "rbarve14@gmail.com",
    linkedin: "https://www.linkedin.com/in/ritika-barve-frontend-developer/",
    github: "https://github.com/RitikaB1207",
  },

  aboutMe:
    "I am a Frontend Developer with 3+ years of experience in building responsive, user-centric websites using JavaScript, React.js, HTML, CSS, and Tailwind CSS. At Tata Trent Ltd, I have developed and maintained multi-brand e-commerce platforms, implemented dynamic layouts, structured navigation, collection pages, policy pages, and custom product detail pages. I’ve worked extensively on scalable UI components, advanced mega-menu structures, and checkout flows, ensuring pixel-perfect execution and seamless user experiences. I collaborate closely with designers, QA, and backend teams to deliver high-quality, performant interfaces. I hold a Bachelor of Engineering (BE) in Electronics Engineering from Mumbai University.",

  skills: [
    "Javascript",
    "React",
    "HTML",
    "CSS",
    "Tailwind CSS",
    "Material UI",
    "UI/UX Design",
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
      title: "Frontend Web Developer - Executive",
      dateRange: "April 2026 - Present",
      bullets: [
        "Leveraging Web Components, browser APIs, Git workflows, and AI-assisted development to accelerate prototyping and streamline development.",
        "Collaborating closely with cross-functional teams to ensure smooth execution and timely delivery aligned with business milestones.",
        "Developing and maintaining responsive UI using React.js, Tailwind CSS, and Material UI, while improving development efficiency and overall application performance."
      ],
    },
    {
      company: "Tata Trent LTD",
      title: "Frontend Web Developer - Junior Executive",
      dateRange: "Jan 2024 - April 2026",
      bullets: [
        "Built dynamic product listings, policy and cookie-consent pages, checkout integrations, and brand-specific modules using reusable React components aligned with Figma designs and UI best practices.",
        "Led front-end delivery for fashion and grocery platforms by implementing React-based collection showcases, filtering logic, and custom product detail pages.",
        "Collaborated with designers, QA, and backend teams to integrate APIs, refine UX flows, and improve performance and code quality across all the applications.",
      ],
    },
    {
      company: "Tata Trent LTD",
      title: "Frontend Web Developer - Trainee",
      dateRange: "Jan 2023 - Jan 2024",
      bullets: [
        "Built responsive web pages and UI components using HTML5, CSS3, and JavaScript, including Apparel Lookbooks and Club Membership pages to enhance product discovery and engagement.",
      ],
    },
    {
      company: "Step One Digital Solutions, Mumbai",
      title: "Frontend Web Developer Intern",
      dateRange: "Jun 2021 - Aug 2021",
      bullets: [
        "Conducted UX analysis of 50+ digital marketing websites, evaluating navigation, visual hierarchy, contrast, and CTAs, presented actionable insights in a structured PowerPoint report.",
        "Designed the front-end interface for a live event registration platform and community page, while also supporting basic database management activities.",
        "Built practical WordPress experience by mapping and structuring the homepage for Step One Digital Solutions.",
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
      title: "Web Development & React.js",
      description: "Learned core web development concepts and practical React.js skills through hands-on modules.",
      image: "Web-Dev-React.jpg",
      provider: "Udemy",
      link: new URL("https://it-security-training.tiiny.site/")
    },
    {
      title: "The complete JavaScript course 2025 : From Zero to Expert!",
      description: "Learned modern JavaScript (ES6+), advanced concepts, and real-world application development patterns.",
      image: "JavaScript-2025.jpg",
      provider: "Udemy",
      link: new URL("https://it-security-training.tiiny.site/")
    },
    {
      title: "Information Security Awareness Training",
      description: "Gained essential knowledge of corporate information security principles and safe digital practices.",
      image: "IT-Security-Training.jpg",
      provider: "Tata Trent Ltd",
      link: new URL("https://it-security-training.tiiny.site/")
    },
    {
      title: "TATA – TCOC Certification",
      description: "Learned key ethical, professional, and compliance guidelines under the TATA Code of Conduct.",
      image: "TRENT-TCOC.jpg",
      provider: "Tata Trent Ltd",
      link: new URL("https://it-security-training.tiiny.site/")
    },

  ]

};
