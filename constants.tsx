import { Project, Skill } from './types';
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Code, 
  Database, 
  Layout, 
  Smartphone,
  Server,
  Cpu
} from 'lucide-react';

export const APP_NAME = "DevFolio";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Mobile App",
    description: "A full-featured shopping experience built with React Native and Node.js.",
    image: "https://picsum.photos/400/200?random=1",
    tags: ["React Native", "Redux", "Node.js"],
    link: "#"
  },
  {
    id: 2,
    title: "AI Portfolio Generator",
    description: "Generates personal websites using Gemini API prompts.",
    image: "https://picsum.photos/400/200?random=2",
    tags: ["React", "Gemini API", "Tailwind"],
    link: "#"
  },
  {
    id: 3,
    title: "Crypto Dashboard",
    description: "Real-time cryptocurrency tracking dashboard with D3.js visualizations.",
    image: "https://picsum.photos/400/200?random=3",
    tags: ["D3.js", "WebSocket", "TypeScript"],
    link: "#"
  }
];

export const SKILLS: Skill[] = [
  { name: "React / React Native", level: 90, icon: "Layout" },
  { name: "TypeScript", level: 85, icon: "Code" },
  { name: "Node.js", level: 80, icon: "Server" },
  { name: "UI/UX Design", level: 75, icon: "Smartphone" },
  { name: "Database (SQL/NoSQL)", level: 70, icon: "Database" },
  { name: "AI Integration", level: 65, icon: "Cpu" },
];

export const SOCIAL_LINKS = [
  { name: "GitHub", url: "https://github.com", icon: <Github className="w-6 h-6" />, color: "bg-gray-800" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: <Linkedin className="w-6 h-6" />, color: "bg-blue-700" },
  { name: "WhatsApp", url: "https://whatsapp.com", icon: <Smartphone className="w-6 h-6" />, color: "bg-green-600" }, // Mocking Whatsapp with Smartphone icon if specific icon not avail
  { name: "Twitter", url: "https://twitter.com", icon: <Twitter className="w-6 h-6" />, color: "bg-sky-500" },
];
