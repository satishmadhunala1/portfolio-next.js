import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Satish Madhunala | Full-Stack Developer",
    short_name: "Satish Madhunala",
    description:
      "Satish Madhunala - Full-Stack Developer specializing in modern and responsive web applications with the MERN stack.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
    icons: [
      {
        src: "/logo.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/logo.png",
        sizes: "64x64",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: [
      "portfolio",
      "software engineering",
      "developer",
      "web development",
    ],
    lang: "en",
    dir: "ltr",
    scope: "/",
  };
}
