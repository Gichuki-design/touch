export enum Screen {
  SPLASH = 'SPLASH',
  AUTH = 'AUTH',
  HOME = 'HOME',
  PROJECTS = 'PROJECTS',
  SKILLS = 'SKILLS',
  ABOUT = 'ABOUT',
  SETTINGS = 'SETTINGS',
  HELP = 'HELP',
  AI_CHAT = 'AI_CHAT'
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  icon: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
