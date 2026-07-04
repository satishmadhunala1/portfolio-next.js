export interface contributionsInterface {
  repo: string;
  contibutionDescription: string;
  repoOwner: string;
  link: string;
}

export const contributionsUnsorted: contributionsInterface[] = [
  {
    repo: "resumecraft",
    contibutionDescription:
      "Premium ATS resume builder with live preview and instant PDF/Word export.",
    repoOwner: "satishmadhunala1",
    link: "https://github.com/satishmadhunala1/resumecraft",
  },
  {
    repo: "e-zone-react-app",
    contibutionDescription:
      "Full-featured e-commerce platform with modern UI and seamless shopping experience.",
    repoOwner: "satishmadhunala1",
    link: "https://github.com/satishmadhunala1/e-zone-react-app",
  },
  {
    repo: "Food-app",
    contibutionDescription:
      "Full-featured food blog application with user authentication and rich text editing.",
    repoOwner: "satishmadhunala1",
    link: "https://github.com/satishmadhunala1/Food-app",
  },
  {
    repo: "Turf_cricket",
    contibutionDescription:
      "Cricket management application with user authentication and real-time updates.",
    repoOwner: "satishmadhunala1",
    link: "https://github.com/satishmadhunala1/Turf_cricket",
  },
];

export const featuredContributions: contributionsInterface[] =
  contributionsUnsorted.slice(0, 3);
