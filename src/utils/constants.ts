import { Brain, Code, Database, Layers } from "lucide-react";
import {
  allzone,
  backend,
  echodrop,
  genAI,
  logoPlaceholder,
  mavric,
  mobile,
  stay,
  tableclothNew,
  touchtight,
  web,
  welfie,
} from "@/assets";

import { Project } from "@/views/Works";
import { v4 as uuidv4 } from "uuid";

export const navLinks = [
  {
    id: "about",
    title: "About",
    href: "/#about",
  },
  {
    id: "work",
    title: "Works",
    href: "/#work",
  },
  {
    id: "service",
    title: "Service",
    href: "/#service",
  },
  {
    id: "contact",
    title: "Contact",
    href: "/#contact",
  },
];

export const swiperText = [
  { id: 1, text: "Full Stack JavaScript Engineer" },
  { id: 2, text: "React & Next.js Specialist" },
  { id: 3, text: "NestJS & Node.js Backend" },
  { id: 4, text: "SaaS Platform Builder" },
  { id: 5, text: "TypeScript Enthusiast" },
  { id: 6, text: "PostgreSQL & MongoDB" },
  { id: 7, text: "AWS & Cloud Deployments" },
  { id: 8, text: "Team Lead & Mentor" },
  { id: 9, text: "GraphQL APIs" },
  { id: 10, text: "7 Years Shipping Products" },
];

const services = [
  {
    title: "Frontend Precision",
    icon: web,
    LucideIcon: Code,
    description:
      "Crafting responsive and intuitive user interfaces with React, Next.js, and modern UI libraries. Specializing in seamless experiences that drive engagement.",
  },
  {
    title: "Backend Powerhouse",
    icon: backend,
    LucideIcon: Database,
    description:
      "Designing scalable server architectures with NestJS, Express, and Node.js. Expertise in RESTful APIs, GraphQL, and database optimization.",
  },
  {
    title: "End-to-End Ownership",
    icon: mobile,
    LucideIcon: Layers,
    description:
      "Delivering full-stack products from requirements to production — frontend, backend, admin panels, and DevOps workflows.",
  },
  {
    title: "System Optimization",
    icon: genAI,
    LucideIcon: Brain,
    description:
      "Improving performance, query times, and deployment pipelines so applications stay fast, reliable, and ready to scale.",
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: "/skills/html-1.svg",
  },
  {
    name: "CSS",
    icon: "/skills/css-3.svg",
  },
  {
    name: "Javascript",
    icon: "/skills/logo-javascript.svg",
  },
  {
    name: "Typescript",
    icon: "/skills/typescript.svg",
  },
  {
    name: "ReactJs",
    icon: "/skills/react-2.svg",
  },
  {
    name: "Next Js",
    icon: "/skills/dango-inner-2.webp",
  },
  {
    name: "Node Js",
    icon: "/skills/nodejs-1.svg",
  },
  {
    name: "NestJs",
    icon: "/skills/nestjs.svg",
  },
  {
    name: "PostgresQL",
    icon: "/skills/postgresql.svg",
  },
  {
    name: "Mongodb",
    icon: "/skills/1_doAg1_fMQKWFoub-6gwUiQ.png",
  },
  {
    name: "AWS",
    icon: "/skills/aws-2.svg",
  },
  {
    name: "Firebase",
    icon: "/skills/firebase-1.svg",
  },
  {
    name: "Docker",
    icon: "/skills/docker.svg",
  },
  {
    name: "Tailwind Css",
    icon: "/skills/tailwind-css-2.svg",
  },
  {
    name: "Redux",
    icon: "/skills/redux.svg",
  },
  {
    name: "Github",
    icon: "/skills/Github-desktop-logo-symbol.png",
  },
  {
    name: "Postman",
    icon: "/skills/postman.svg",
  },
];

const experiences = [
  {
    title: "Senior Software Engineer",
    company_name: "Mavric (Devigital Systems)",
    icon: mavric,
    iconBg: "#000",
    date: "September 2020 - Present",
    points: [
      "Led a team of 4 engineers building and maintaining high-performance web apps with React, Node.js, Next.js, and NestJS.",
      "Collaborated with designers, product managers, and QA to deliver projects on time across product and consulting engagements.",
      "Architected scalable backend solutions that improved system performance and reduced load times through service optimization.",
      "Mentored junior developers, accelerating onboarding and raising overall team quality.",
      "Implemented CI/CD and DevOps workflows for faster, more reliable release cycles.",
      "Optimized database performance, cutting query response times and improving overall responsiveness.",
    ],
    technologies: [
      "React",
      "Next.js",
      "NestJS",
      "Node.js",
      "TypeScript",
      "PostgreSQL",
      "GraphQL",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "AllZone Technologies",
    icon: allzone,
    iconBg: "#0a0a0a",
    date: "April 2020 - September 2020",
    points: [
      "Worked with senior engineers across onshore and offshore teams on frontend and backend delivery.",
      "Supported daily development, feature implementation, and smooth integration across the stack.",
      "Contributed to custom software and staff-augmentation projects for enterprise and startup clients.",
    ],
    technologies: ["React", "Node.js", "JavaScript", "MERN"],
  },
  {
    title: "Associate Software Engineer",
    company_name: "Securehops",
    icon: logoPlaceholder,
    iconBg: "#383E56",
    date: "September 2018 - April 2020",
    points: [
      "Built and maintained full-stack web applications using the MERN stack.",
      "Delivered features across client projects while growing into ownership of larger modules.",
      "Collaborated closely with the team on requirements, implementation, and debugging.",
    ],
    technologies: ["MongoDB", "Express", "React", "Node.js"],
  },
];

const testimonials: {
  quote: string;
  author: string;
  position: string;
  company: string;
  image: string;
}[] = [];

const awards: {
  id: number;
  name: string;
  image: string;
  providerImage: string;
  providerName: string;
  link: string;
}[] = [];

const projects: Project[] = [
  {
    id: uuidv4(),
    title: "Stay — Direct Vacation Rentals",
    description:
      "No-fee vacation rental marketplace connecting travelers directly with hosts. Currently building features for Stay With Stay.",
    longDescription:
      "Stay is a vacation rental marketplace that connects travelers directly with property managers — no middleman fees. Travelers book verified stays and save on traditional platform markups, while hosts keep pricing control and guest relationships. The product includes destination discovery, AI-powered search, host tools, and direct booking flows. Currently shipping features on the live platform at staywithstay.com.",
    thumbnail: stay,
    category: ["Full Stack", "Frontend", "Backend"],
    techStack: ["Next.js", "React", "TypeScript", "Node.js"],
    year: 2026,
    githubUrl: "#",
    demoUrl: "https://staywithstay.com/",
    color: "#1E70F0",
    tags: [
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "React", color: "green-text-gradient" },
      { name: "TypeScript", color: "pink-text-gradient" },
      { name: "Marketplace", color: "orange-text-gradient" },
    ],
  },
  {
    id: uuidv4(),
    title: "EchoDrop — Music Curation Platform",
    description:
      "Full-stack music curation web app where curators submit tracks via a Discord-integrated experience, listen, and vote on releases.",
    longDescription:
      "EchoDrop is a music curation platform that lets curators submit and manage audio tracks through a web app integrated with Discord. Users listen to tracks in Discord and vote for favorites, helping curators decide what to release. Built as a monorepo with a microservices architecture — NestJS backend, Next.js frontend, React Admin panel, and PostgreSQL — covering the full product surface for curators and operations.",
    thumbnail: echodrop,
    category: ["Full Stack", "Frontend", "Backend"],
    techStack: ["NestJS", "Next.js", "React Admin", "PostgreSQL", "Discord"],
    year: 2025,
    githubUrl: "#",
    demoUrl: "https://www.echodrop.app/",
    color: "#8b5cf6",
    tags: [
      { name: "NestJS", color: "pink-text-gradient" },
      { name: "Next.js", color: "blue-text-gradient" },
      { name: "PostgreSQL", color: "green-text-gradient" },
      { name: "React Admin", color: "orange-text-gradient" },
    ],
  },
  {
    id: uuidv4(),
    title: "Touchtight Coaching",
    description:
      "All-in-one football coaching platform unifying The Dugout, Engine Room, and Session Planner for thousands of coaches and clubs.",
    longDescription:
      "Revamped and unified three separate applications — The Dugout, The Engine Room, and Session Planner — into one scalable Touchtight Coaching platform. Rebuilt with React, Next.js, Express, MySQL, and GraphQL for better performance and maintainability. Coaches get session planning, video access, player tracking, and real-time collaboration in a single product used by thousands of clubs worldwide.",
    thumbnail: touchtight,
    category: ["Full Stack", "Frontend", "Backend"],
    techStack: ["React", "Next.js", "Express", "MySQL", "GraphQL"],
    year: 2024,
    githubUrl: "#",
    demoUrl: "https://www.touchtight.com/",
    color: "#ec4899",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Next.js", color: "pink-text-gradient" },
      { name: "GraphQL", color: "purple-text-gradient" },
      { name: "MySQL", color: "green-text-gradient" },
    ],
  },
  {
    id: uuidv4(),
    title: "Tablecloth",
    description:
      "SaaS platform helping investors capture, analyze, and act on portfolio operational and sustainability data.",
    longDescription:
      "Tablecloth partners with investors and portfolio companies to capture, analyze, and act on operational and sustainability data. Built and maintained the full-stack web app — task management, milestone tracking, and survey modules — with React, Next.js, NestJS, and PostgreSQL. Optimized state management, APIs, and database queries for analytics-heavy workflows hosted on Heroku.",
    thumbnail: tableclothNew,
    category: ["Full Stack", "Frontend", "Backend"],
    techStack: ["React", "Next.js", "NestJS", "PostgreSQL", "Heroku"],
    year: 2023,
    githubUrl: "#",
    demoUrl: "https://about.tablecloth.io/",
    color: "#14b8a6",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "NestJS", color: "pink-text-gradient" },
      { name: "PostgreSQL", color: "green-text-gradient" },
      { name: "Next.js", color: "orange-text-gradient" },
    ],
  },
  {
    id: uuidv4(),
    title: "Welfie — Student Health Tracker",
    description:
      "Health and COVID-issue tracker for schools and colleges to monitor student wellness.",
    longDescription:
      "Welfie helps schools and colleges track student health and COVID-related issues. Built as a full-stack web application focused on clear reporting, secure data handling, and an accessible interface for administrators and staff.",
    thumbnail: welfie,
    category: ["Full Stack", "Frontend"],
    techStack: ["React", "Node.js"],
    year: 2022,
    githubUrl: "#",
    demoUrl: "#",
    color: "#34a853",
    tags: [
      { name: "React", color: "blue-text-gradient" },
      { name: "Node.js", color: "pink-text-gradient" },
      { name: "HealthTech", color: "green-text-gradient" },
    ],
  },
];

export { services, technologies, experiences, testimonials, projects, awards };
