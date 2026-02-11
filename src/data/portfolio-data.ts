import { IconType } from "react-icons";
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiDotnet,
  SiHtml5,
  SiCss3,
  SiPhp,
  SiLaravel,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiFlutter,
  SiGit,
  SiGithub,
  SiDocker,
  SiFirebase,
  SiVercel,
  SiOllama,
  SiGoogle,
  SiCloudinary,
} from "react-icons/si";

// Experience Data
export interface Experience {
  id: number;
  organization: string;
  role: string;
  period: string;
  description: string;
}

export const experiences: Experience[] = [
  {
    id: 1,
    organization: "DASPRO Laboratory",
    role: "Data Mining Practicum Assistant",
    period: "2026",
    description:
      "Mentored students in implementing data mining algorithms and supervised practical sessions using tools like Python/Jupyter Notebook to solve complex data problems.",
  },
  {
    id: 2,
    organization: "Entrepreneur HMSI",
    role: "Expert Staff",
    period: "2025",
    description:
      "Developed and executed business programs to foster entrepreneurship within the Information Systems department and managed revenue-generating initiatives.",
  },
  {
    id: 3,
    organization: "Entrepreneur HMSI",
    role: "Junior Staff",
    period: "2024",
    description:
      "Assisted in managing daily operations and supported event logistics for entrepreneurship programs.",
  },
  {
    id: 4,
    organization: "RollerCoaster Castelo",
    role: "Public and Documentation Staff",
    period: "2024",
    description:
      "Produced high-quality visual assets and digital media to promote Telkom University during regional roadshows, successfully engaging prospective students.",
  },
];

// Tech Stack Data
export interface TechItem {
  name: string;
  icon: IconType;
  color: string;
}

export interface TechCategory {
  category: string;
  items: TechItem[];
}

export const techStack: TechCategory[] = [
  {
    category: "Programming Languages",
    items: [
      { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
      { name: "JavaScript", icon: SiJavascript, color: "#f7df1e" },
      { name: "Python", icon: SiPython, color: "#3776ab" },
      { name: "C#", icon: SiDotnet, color: "#239120" },
      { name: "HTML5", icon: SiHtml5, color: "#e34f26" },
      { name: "CSS3", icon: SiCss3, color: "#1572b6" },
      { name: "PHP", icon: SiPhp, color: "#777bb4" },
    ],
  },
  {
    category: "Frameworks & Libraries",
    items: [
      { name: "React", icon: SiReact, color: "#61dafb" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06b6d4" },
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
      { name: "Flutter", icon: SiFlutter, color: "#02569b" },
      { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
    ],
  },
  {
    category: "Tools & Platforms",
    items: [
      { name: "Git", icon: SiGit, color: "#f05032" },
      { name: "GitHub", icon: SiGithub, color: "#ffffff" },
      { name: "Docker", icon: SiDocker, color: "#2496ed" },
      { name: "Antigravity", icon: SiGoogle, color: "#ffffff" },
      { name: "Ollama", icon: SiOllama, color: "#ffffff" },
      { name: "Cloudinary", icon: SiCloudinary, color: "#3448C5" },
      { name: "Firebase", icon: SiFirebase, color: "#ffca28" },
      { name: "Vercel", icon: SiVercel, color: "#ffffff" },
    ],
  },
];

// Projects Data
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: 3,
    title: "AI Chat Assistant",
    description:
      "An intelligent chatbot powered by machine learning for customer support automation.",
    image: "/images/project-3.jpg",
    techStack: ["Python", "FastAPI", "React", "OpenAI"],
    githubUrl: "https://github.com",
  },
  {
    id: 4,
    title: "Portfolio Website",
    description:
      "A modern, responsive portfolio website built with Next.js and Framer Motion animations.",
    image: "/images/project-4.jpg",
    techStack: ["Next.js", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
  },
];

// Profile Data
export const profile = {
  name: "Ilham Bagaskara",
  role: "Software Developer",
  tagline: "Building elegant solutions with modern technologies",
  email: "IBagas63@gmail.com",
  linkedin: "https://linkedin.com/in/yourprofile",
  github: "https://github.com/yourusername",
  instagram: "https://instagram.com/yourusername",
  logo: "/logo.png", // Path to the logo image in the public folder
};
