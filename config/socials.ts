import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@satishmadhunala1",
    icon: Icons.gitHub,
    link: "https://github.com/satishmadhunala1",
  },
  {
    name: "LinkedIn",
    username: "Satish Madhunala",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/satish-madhunala-671305213/",
  },
  {
    name: "Gmail",
    username: "satishmadhunala03",
    icon: Icons.gmail,
    link: "mailto:satishmadhunala03@gmail.com",
  },
];
