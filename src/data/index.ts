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
  title: "Full-Stack Web Developer",
  // friendly, plain-language hero
  heroHeadline: "I build web apps that grow your business.",
  heroPitch:
    "I help startups and businesses launch fast, scalable web applications using Vue.js, Laravel, Node.js, and AI integrations. From MVPs to enterprise systems, I handle the complete development process.",
  bio: "I'm a full-stack developer who has spent 6+ years building web apps that businesses rely on every day. I take a project from idea to launch - the parts your customers see and the systems that keep everything running behind the scenes.",
  bioAlt:
    "I've led builds for field-services software, online booking, e-commerce, invoicing, and AI assistants - working with founders and teams to ship products that actually get used.",
  avatar: "/avatar.webp",
  // mirrored copy — for placements right of the content, so the face points back toward it
  avatarFlipped: "/avatar-flipped.webp",
  email: "sumair8683@gmail.com",
  phone: "0304-1044078",
  whatsapp: "923041044078", // wa.me link + display
  location: "Pakistan · works with clients worldwide",
  githubUser: "muhammadsumairdev",
  github: "https://github.com/muhammadsumairdev",
  linkedin: "https://www.linkedin.com/in/sumair8683",
  // drop a real CV at public/cv.pdf, then set this to "/cv.pdf" to link it directly
  cv: null as string | null,
};
