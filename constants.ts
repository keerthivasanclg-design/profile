import { Project, Skill } from './types';

export const DEV_NAME = "Keerthivasan";
export const DEV_TITLE = "MERN Stack Developer";

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "TechShop E-Commerce",
    description: "A full-featured online store with Stripe payments, admin dashboard, and inventory management built with the MERN stack.",
    tech: ["MongoDB", "Express", "React", "Node.js", "Redux"],
    image: "https://picsum.photos/600/400?random=10",
    link: "#"
  },
  {
    id: 2,
    title: "SocialConnect",
    description: "Real-time social media application allowing users to post, comment, and chat instantly via Socket.io.",
    tech: ["React", "Node.js", "Socket.io", "MongoDB"],
    image: "https://picsum.photos/600/400?random=11",
    link: "#"
  },
  {
    id: 3,
    title: "ProTask Manager",
    description: "Collaborative project management tool with drag-and-drop kanban boards and team authentication.",
    tech: ["React", "Tailwind", "Express", "MongoDB"],
    image: "https://picsum.photos/600/400?random=12",
    link: "#"
  }
];

export const SKILLS: Skill[] = [
  { name: "MongoDB", level: 90, category: "backend" },
  { name: "Express.js", level: 88, category: "backend" },
  { name: "React.js", level: 95, category: "frontend" },
  { name: "Node.js", level: 92, category: "backend" },
  { name: "Redux/Context", level: 85, category: "frontend" },
  { name: "RESTful APIs", level: 90, category: "backend" },
];

export const SYSTEM_INSTRUCTION = `
You are an AI assistant for ${DEV_NAME}'s portfolio website.
Your goal is to answer questions about Keerthivasan's experience as a MERN Stack Developer.

Here is Keerthivasan's resume data:
Name: ${DEV_NAME}
Title: ${DEV_TITLE}
Skills: ${SKILLS.map(s => s.name).join(', ')}
Projects: ${PROJECTS.map(p => `${p.title} (${p.tech.join(', ')})`).join('; ')}

Key traits: Specialized in JavaScript ecosystem, scalable backend architecture, and responsive frontend design.
If asked about contact info, say: "You can reach Keerthivasan at keerthivasan@example.com".
Keep answers concise (under 100 words) unless asked for details.
`;