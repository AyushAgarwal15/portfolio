import {
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  git,
  figma,
  sumit,
  hirix,
  reactQuery,
  mile9,
  myImg,
  mongodb,
  express,
  nodejs,
  creator,
  nextjs,
  quickshow,
  backend,
} from "../assets";

export const resumeLink =
  "https://drive.google.com/file/d/1CjfFnBdX2yn8OaYVqnbqCUSYUKYeS9KK/view?usp=drive_link";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Experience",
  },
  {
    id: "tech",
    title: "Skills",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "contact",
    title: "Contact",
  },
  {
    id: "resume",
    title: "Resume",
  },
];

// Roles that cycle in the hero typewriter
const heroRoles = [
  "Frontend Engineer",
  "React & Next.js Developer",
  "Healthcare Product Engineer",
];

const services = [
  {
    title: "Frontend Engineering",
    icon: web,
  },
  {
    title: "Data-heavy Dashboards",
    icon: creator,
  },
  {
    title: "Working Backend (Node, MongoDB)",
    icon: backend,
  },
];

const about = {
  intro:
    "I'm a Frontend Engineer with 3 years of experience building production React, Next.js and TypeScript applications for M9 Health, a healthcare platform used by 150+ hospitals and diagnostic centres. I specialise in data-heavy interfaces (including a dashboard that handles 10,000+ patient records), clear client and server data architecture with Redux Toolkit and React Query, and Core Web Vitals performance. I lead features end to end in a small product team, review code and have mentored a frontend intern. I'm open to remote and senior-track frontend roles.",
  img: myImg,
};

const stats = [
  { value: "3 yrs", label: "Frontend experience" },
  { value: "150+", label: "Hospitals using the platform I build for" },
  { value: "10,000+", label: "Patient records in one dashboard I built" },
  { value: "3", label: "Live projects with source code" },
];

const howIWork = [
  {
    title: "Ownership",
    text: "I take features from API integration and UI to deployment, working closely with designers, backend engineers and product managers.",
  },
  {
    title: "Code quality",
    text: "I review teammates' pull requests regularly and have mentored a frontend intern.",
  },
  {
    title: "Performance & UX",
    text: "Core Web Vitals, code splitting, lazy loading and React Query caching keep data-heavy screens fast and reliable.",
  },
  {
    title: "Testing & accessibility",
    text: "I use Jest and React Testing Library for unit tests and build with semantic, accessible markup.",
  },
  {
    title: "AI-assisted development",
    text: "I use AI coding assistants daily to move faster on delivery, debugging and tests, and I review everything before it ships.",
  },
];

// Icon balls (3D) shown in the Skills section
const technologies = [
  { name: "HTML", icon: html },
  { name: "CSS", icon: css },
  { name: "JavaScript", icon: javascript },
  { name: "TypeScript", icon: typescript },
  { name: "React", icon: reactjs },
  { name: "Next.js", icon: nextjs },
  { name: "Redux Toolkit", icon: redux },
  { name: "React Query", icon: reactQuery },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "Node.js", icon: nodejs },
  { name: "Express", icon: express },
  { name: "MongoDB", icon: mongodb },
  { name: "Git", icon: git },
  { name: "Figma", icon: figma },
];

// Grouped skills shown as chips under the icons
const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"],
  },
  {
    title: "Frontend",
    items: [
      "React",
      "Next.js (SSR/SSG)",
      "Redux Toolkit",
      "React Query (TanStack)",
      "Context API",
      "Tailwind CSS",
      "Framer Motion",
      "React Hook Form",
    ],
  },
  {
    title: "Quality & performance",
    items: [
      "Core Web Vitals",
      "Code splitting & lazy loading",
      "Responsive UI",
      "Accessibility (semantic HTML, WCAG basics)",
      "Unit testing (Jest, React Testing Library)",
    ],
  },
  {
    title: "Backend (working)",
    items: ["Node.js", "Express", "MongoDB", "REST APIs", "JWT auth", "Supabase"],
  },
  {
    title: "Tools",
    items: [
      "Git & GitHub",
      "Vite",
      "Vercel (CI/CD)",
      "Postman",
      "Figma",
      "Agile/Scrum",
      "AI-assisted development (Cursor, GitHub Copilot, Claude)",
    ],
  },
];

const experiences = [
  {
    title: "Associate Software Engineer (Frontend)",
    company_name: "Mile9 Solutions (Healthcare & retail software)",
    icon: mile9,
    iconBg: "#E6DEDD",
    date: "Mar 2024 - Present",
    company_link: "https://mile9.io/",
    points: [
      "Context: M9 Health is a radiology and diagnostics platform used by 150+ hospitals. I work in a small product team (under 10 people).",
      "Ownership: Led frontend delivery of several key product features, owning each from API integration and UI to deployment.",
      "Dashboard: Built a hospital dashboard for browsing and managing 10,000+ patient records with advanced search, multi-field filtering and pagination, cutting patient data retrieval time by 40%.",
      "State & data: Introduced React Query and Redux Toolkit for caching server data and managing global state, and refactored shared components - about 40% less frontend code and about 35% faster page loads.",
      "Healthcare modules: Shipped patient management, billing workflows, report comments and dynamic forms. Replaced a slider-based patient viewer with a modal flow, cutting navigation time by about 70%.",
      "Company website: Designed and deployed the company website in Next.js, improving Core Web Vitals through image optimisation, lazy loading and code splitting.",
      "APIs: Integrated REST APIs with Axios and React Query, handling loading and error states, caching and retries.",
      "Team: Review teammates' pull requests regularly and mentored a frontend intern.",
      "AI-assisted workflow: Use AI coding assistants daily to speed up feature delivery, debugging and test writing, reviewing generated code before it ships.",
      "Tech stack: HTML, CSS, JavaScript, TypeScript, React.js, Next.js, Redux Toolkit, React Query, Tailwind CSS, Git & GitHub.",
    ],
  },
  {
    title: "Frontend Developer Intern",
    company_name: "Mile9 Solutions (Healthcare & retail software)",
    icon: mile9,
    iconBg: "#E6DEDD",
    date: "Oct 2023 - Feb 2024",
    company_link: "https://mile9.io/",
    points: [
      "Delivered 10+ production features across patient management, reporting and admin workflows in Agile sprints.",
      "Resolved 100+ frontend issues through debugging and testing, improving stability of core flows.",
      "Tech stack: HTML, CSS, JavaScript, TypeScript, React.js, Redux, React Query, Tailwind CSS, Git & GitHub.",
    ],
  },
];

const worksText = `Three live projects with source code and demos. Together they show how I structure data, state and UI, from a Stripe-powered booking app to a hiring portal and an AI summariser.`;

const projects = [
  {
    slug: "quickshow",
    name: "QuickShow",
    role: "Personal project - design, build and deploy (full-stack)",
    description:
      "A movie ticket booking app where users browse movies, pick seats and pay with Stripe, and admins manage everything from one dashboard.",
    highlights: [
      "Interactive seat selection with a server-side availability check, and Stripe Checkout payments confirmed by a signed webhook.",
      "JWT authentication with a role-based admin dashboard for movies, shows, users and bookings.",
      "My Bookings and Favorites pages for users.",
    ],
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
      { name: "stripe", color: "orange-text-gradient" },
      { name: "nodejs", color: "green-text-gradient" },
      { name: "express", color: "pink-text-gradient" },
      { name: "mongodb", color: "orange-text-gradient" },
      { name: "jwt", color: "pink-text-gradient" },
    ],
    image: quickshow,
    source_code_link: "https://github.com/AyushAgarwal15/QuickShow",
    live_link: "https://quick-show-zuez.vercel.app/",
  },
  {
    slug: "hirix",
    name: "Hirix",
    role: "Personal project - design, build and deploy",
    description:
      "A job portal that connects job seekers and employers, with search, filtering and application tracking on one side and job posting on the other.",
    highlights: [
      "Job search and filtering, saved jobs and application tracking for candidates.",
      "Employers can post jobs and review applicants.",
      "Clerk for authentication, Supabase for data, React Hook Form for forms, and 20+ reusable UI components.",
    ],
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "tailwind", color: "pink-text-gradient" },
      { name: "supabase", color: "orange-text-gradient" },
      { name: "clerk", color: "green-text-gradient" },
      { name: "react-hook-form", color: "pink-text-gradient" },
    ],
    image: hirix,
    source_code_link: "https://github.com/AyushAgarwal15/Hirix",
    live_link: "https://hirix.vercel.app/",
  },
  {
    slug: "sumit",
    name: "SumIt",
    role: "Personal project - design, build and deploy",
    description:
      "An AI article and PDF summariser that turns long content into short, clear summaries.",
    highlights: [
      "Summarises article URLs and PDFs through a summarization API (RapidAPI); PDF text is extracted in the browser with pdf.js.",
      "History of recent summaries with one-click re-summarise, copy and share.",
      "Redux Toolkit with RTK Query for API calls and caching; fully responsive.",
    ],
    tags: [
      { name: "react", color: "blue-text-gradient" },
      { name: "typescript", color: "green-text-gradient" },
      { name: "redux-toolkit", color: "pink-text-gradient" },
      { name: "rapidapi", color: "orange-text-gradient" },
      { name: "pdf.js", color: "pink-text-gradient" },
      { name: "framer-motion", color: "blue-text-gradient" },
    ],
    image: sumit,
    source_code_link: "https://github.com/AyushAgarwal15/SumIt",
    live_link: "https://sum-it-pi.vercel.app/",
  },
];

const education = {
  degree: "Bachelor of Technology (B.Tech)",
  field: "Computer Science & Engineering",
  institution: "MIIT, Meerut",
  duration: "2019 - 2023",
  score: "CGPA: 8.14/10",
  educationText:
    "Core computer science foundations, including algorithms, data structures and software engineering, that I apply every day in production work.",
};

export {
  heroRoles,
  services,
  about,
  stats,
  howIWork,
  technologies,
  skillGroups,
  experiences,
  worksText,
  projects,
  education,
};
