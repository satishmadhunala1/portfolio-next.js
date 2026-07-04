export interface ServiceInterface {
  title: string;
  description: string;
  icon: string;
}

export const services: ServiceInterface[] = [
  {
    title: "Frontend Development",
    description:
      "Building responsive, interactive user interfaces with React and modern CSS.",
    icon: "layout",
  },
  {
    title: "Backend Development",
    description:
      "Developing robust server-side logic and APIs with Node.js and Express.",
    icon: "server",
  },
  {
    title: "Full Stack Development",
    description:
      "End-to-end MERN applications from database design to polished UI.",
    icon: "layers",
  },
  {
    title: "API Development",
    description:
      "Designing and implementing clean, scalable REST APIs for web apps.",
    icon: "api",
  },
  {
    title: "UI Implementation",
    description:
      "Translating designs into pixel-accurate, accessible interfaces.",
    icon: "palette",
  },
  {
    title: "Responsive Websites",
    description:
      "Mobile-first layouts that work seamlessly across all screen sizes.",
    icon: "smartphone",
  },
  {
    title: "Animations",
    description:
      "Subtle motion and micro-interactions that improve clarity and polish.",
    icon: "sparkles",
  },
  {
    title: "Performance Optimization",
    description:
      "Faster loads, smoother interactions, and production-ready delivery.",
    icon: "zap",
  },
];
