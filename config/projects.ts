import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "resumecraft",
    companyName: "ResumeCraft",
    type: "Personal",
    category: ["Full Stack", "Web Dev", "UI/UX"],
    shortDescription:
      "A premium ATS resume builder with live preview, drag-and-drop editing, and instant PDF/Word export.",
    websiteLink: "https://resumecraft-cyan.vercel.app",
    githubLink: "https://github.com/satishmadhunala1/resumecraft",
    techStack: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "express.js",
      "MongoDB",
    ],
    startDate: new Date("2025-01-01"),
    endDate: new Date("2025-06-01"),
    companyLogoImg: "/projects/resumecraft/logo.jpg",
    pagesInfoArr: [
      {
        title: "Live Resume Builder",
        description:
          "Create ATS-friendly resumes with a live preview and a simple, easy-to-use interface.",
        imgArr: ["/projects/resumecraft/logo.jpg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "ResumeCraft is a premium ATS resume builder that helps users create professional resumes in minutes.",
        "It features a live preview, drag-and-drop editing, and instant export to PDF and Word formats, with a clean and easy-to-use interface.",
      ],
      bullets: [
        "Built a full-stack resume builder with React, Tailwind CSS, Node.js, Express, and MongoDB.",
        "Implemented live preview so users can see updates as they edit.",
        "Added ATS-friendly templates and instant PDF/Word export.",
        "Designed a simple, modern UI for a smooth resume creation experience.",
      ],
    },
  },
  {
    id: "e-commerce",
    companyName: "E-Commerce App",
    type: "Personal",
    category: ["Web Dev", "Frontend", "UI/UX"],
    shortDescription:
      "A full-featured e-commerce platform with modern UI and seamless shopping experience.",
    websiteLink: "https://e-commerce-five-phi-52.vercel.app/",
    githubLink: "https://github.com/satishmadhunala1/e-zone-react-app",
    techStack: ["React", "Javascript", "HTML 5", "CSS 3"],
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-06-01"),
    companyLogoImg: "/projects/e-commerce/logo.png",
    pagesInfoArr: [
      {
        title: "Shopping Experience",
        description:
          "Modern product browsing, cart, and checkout flows built with React.",
        imgArr: ["/projects/e-commerce/logo.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "A full-featured e-commerce platform with a modern UI and seamless shopping experience.",
        "Built with React on the front end, focusing on responsive design and smooth user interactions.",
      ],
      bullets: [
        "Developed a responsive e-commerce front end with React.",
        "Implemented product browsing and a seamless shopping experience.",
        "Deployed the live demo on Vercel.",
      ],
    },
  },
  {
    id: "food-app",
    companyName: "Food App",
    type: "Personal",
    category: ["Full Stack", "Web Dev", "UI/UX"],
    shortDescription:
      "A full-featured food blog application with user authentication and rich text editing.",
    websiteLink: "https://food-app-frontend-jzem.onrender.com",
    githubLink: "https://github.com/satishmadhunala1/Food-app",
    techStack: [
      "React",
      "Node.js",
      "express.js",
      "MongoDB",
      "Javascript",
    ],
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-08-01"),
    companyLogoImg: "/projects/food-app/logo.png",
    pagesInfoArr: [
      {
        title: "Food Blog Platform",
        description:
          "User authentication and rich content experience for food blogging.",
        imgArr: ["/projects/food-app/logo.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "A full-featured food blog application built with the MERN stack.",
        "Includes user authentication and rich text editing for creating and managing food-related content.",
      ],
      bullets: [
        "Built a full-stack food blog app using the MERN stack.",
        "Implemented user authentication and content management.",
        "Deployed the frontend on Render.",
      ],
    },
  },
  {
    id: "turf-cricket",
    companyName: "Turf Cricket App",
    type: "Personal",
    category: ["Full Stack", "Web Dev", "UI/UX"],
    shortDescription:
      "A full-featured cricket management application with user authentication and real-time updates.",
    websiteLink: "https://turf-cricket-frontend.onrender.com",
    githubLink: "https://github.com/satishmadhunala1/Turf_cricket",
    techStack: [
      "React",
      "Node.js",
      "express.js",
      "MongoDB",
      "Javascript",
    ],
    startDate: new Date("2024-05-01"),
    endDate: new Date("2024-10-01"),
    companyLogoImg: "/projects/turf-cricket/logo.jpg",
    pagesInfoArr: [
      {
        title: "Cricket Management",
        description:
          "Manage turf cricket sessions with authentication and live updates.",
        imgArr: ["/projects/turf-cricket/logo.jpg"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "A full-featured cricket management application built with the MERN stack.",
        "Supports user authentication and real-time updates for managing turf cricket activities.",
      ],
      bullets: [
        "Built a full-stack cricket management app using the MERN stack.",
        "Implemented user authentication and real-time updates.",
        "Deployed the frontend on Render.",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);
