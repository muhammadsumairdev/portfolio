import projectsJson from "./projects.json";
import servicesJson from "./services.json";
import experienceJson from "./experience.json";
import skillsJson from "./skills.json";
import educationJson from "./education.json";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  type: "demo" | "client";
  role: string;
  summary: string;
  stack: string[];
  live?: string;
  problem: string;
  built: string[];
  result: string;
  metrics: { value: string; label: string }[];
  images: { src: string; alt: string }[];
}

export const projects = projectsJson as Project[];
export const demos = projects.filter((p) => p.type === "demo");
export const clientWork = projects.filter((p) => p.type === "client");

export const services = servicesJson as {
  id: string;
  title: string;
  blurb: string;
  deliverables: string[];
}[];

export const experience = experienceJson as {
  period: string;
  role: string;
  org: string;
  note: string;
  stack: string[];
}[];

export const skills = skillsJson as { label: string; items: string[] }[];

export const education = educationJson as {
  degree: string;
  org: string;
  detail: string;
}[];

export const competencies = [
  "Full-stack application development with Laravel and modern JavaScript frameworks",
  "React and Next.js applications, including ISR deployments on Vercel",
  "Node.js and NestJS API design with JWT auth and rate limiting",
  "Integrating third-party payment gateways and APIs",
  "Real-time features with WebSockets, Pusher and FCM",
  "Database design and optimization for scalable applications",
  "Responsive UI with TailwindCSS and mobile webview optimization",
  "Team leadership, project management and CI/CD workflows",
];

export const passions = [
  "Problem Solving",
  "System Architecture",
  "Debugging",
  "Learning New Tech",
  "Team Collaboration",
];

export const SITE = {
  name: "Muhammad Sumair",
  short: "Sumair",
  domain: "https://sumair.dev",
  title: "Senior Full-Stack Developer",
  subtitle: "Next.js · React · Node.js · NestJS · Laravel",
  bio: "Senior developer focused on Next.js and React, with 6+ years shipping production applications across the JavaScript stack - React and Next.js front ends backed by Node.js and NestJS services.",
  bioAlt: "Senior Full-Stack Developer with 6+ years building production web apps end to end - Laravel and Node.js / NestJS on the backend, Vue.js and React on the front end.",
  avatar: "/avatar.webp",
  email: "sumair8683@gmail.com",
  phone: "0304-1044078",
  location: "Pakistan",
  githubUser: "muhammadsumairdev",
  github: "https://github.com/muhammadsumairdev",
  linkedin: "https://www.linkedin.com/in/sumair8683",
  // drop a real CV at public/cv.pdf, then set this to "/cv.pdf" to link it directly
  cv: null as string | null,
};
