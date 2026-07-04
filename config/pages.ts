import { ValidPages } from "./constants";

type PagesConfig = {
  [key in ValidPages]: {
    title: string;
    description: string;
    metadata: {
      title: string;
      description: string;
    };
  };
};

export const pagesConfig: PagesConfig = {
  home: {
    title: "Home",
    description: "Welcome to my portfolio website.",
    metadata: {
      title: "Home",
      description: "Satish Madhunala's portfolio website.",
    },
  },
  skills: {
    title: "Skills",
    description: "Key skills that define my professional identity.",
    metadata: {
      title: "Skills",
      description:
        "Satish Madhunala's key skills that define his professional identity.",
    },
  },
  projects: {
    title: "Projects",
    description: "Showcasing my recent work and development projects.",
    metadata: {
      title: "Projects",
      description: "Satish Madhunala's projects in building web applications.",
    },
  },
  contact: {
    title: "Contact",
    description: "Let's connect and explore collaborations.",
    metadata: {
      title: "Contact",
      description: "Contact Satish Madhunala.",
    },
  },
  contributions: {
    title: "Contributions",
    description: "Open-source contributions and community involvement.",
    metadata: {
      title: "Contributions",
      description:
        "Satish Madhunala's open-source contributions and community involvement.",
    },
  },
  resume: {
    title: "Resume",
    description: "Satish Madhunala's resume.",
    metadata: {
      title: "Resume",
      description: "Satish Madhunala's resume.",
    },
  },
  blogs: {
    title: "Blogs",
    description: "Thoughts on web development and building in public.",
    metadata: {
      title: "Blogs",
      description:
        "Satish Madhunala's blog — thoughts on web development and building in public.",
    },
  },
  experience: {
    title: "Experience",
    description: "Professional journey and career timeline.",
    metadata: {
      title: "Experience",
      description:
        "Satish Madhunala's professional journey and experience timeline.",
    },
  },
};
