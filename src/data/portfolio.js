import {
  SiReact,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiDocker,
  SiHtml5,
  SiCss,
  SiGreensock,
  SiFramer,
  SiVite,
  SiGit,
  SiGithub,
  SiVercel,
  SiNetlify,
  SiPostman,
  SiPython,
  SiFlask,
  SiMysql,
  SiLaravel,
  SiPhp,
  SiSupabase,
  SiFastapi,
  SiGraphql,
} from "react-icons/si";

export const personal = {
  name: "Aditya Nagmal",
  role: "Software Engineer",
  tagline: "I build responsive, performant web experiences with React.",
  bio: "Software Engineer with nearly 2 years of hands-on experience in full-stack web development. Proficient in React.js and Express.js. I build responsive user interfaces and seamless user experiences for enterprise applications — currently shipping production work at Binated INC.",
  location: "Pune, India",
  email: "adityanagmal1244@gmail.com",
  phone: "+91 8856881244",
  github: "https://github.com/adi522",
  linkedin: "https://linkedin.com/in/aditya-nagmal-",
  resume:
    "https://drive.google.com/uc?export=download&id=1pjxMpEEVR70NzIpYZfAxSKMTkATTzOSz",
};

export const skillGroups = [
  {
    category: "Frontend",
    items: [
      { name: "React.js", Icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "HTML5", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", Icon: SiCss, color: "#1572B6" },
      { name: "Framer Motion", Icon: SiFramer, color: "#0055FF" },
      { name: "GSAP", Icon: SiGreensock, color: "#88CE02" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", Icon: SiExpress, color: "#888888" },
      { name: "PHP", Icon: SiPhp, color: "#777BB4" },
      { name: "Laravel", Icon: SiLaravel, color: "#FF2D20" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "Flask", Icon: SiFlask, color: "#000000" },
      { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
      { name: "GraphQL", Icon: SiGraphql, color: "#E10098" },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "Supabase", Icon: SiSupabase, color: "#3FCF8E" },
    ],
  },
  {
    category: "DevOps & Infra",
    items: [
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "Vercel", Icon: SiVercel, color: "#000000" },
      { name: "Netlify", Icon: SiNetlify, color: "#00C7B7" },
    ],
  },
  {
    category: "Tools",
    items: [
      { name: "Vite", Icon: SiVite, color: "#646CFF" },
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#181717" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
    ],
  },
];

export const experience = [
  {
    company: "Binated INC",
    role: "Software Engineer",
    period: "March 2025 — Present",
    location: "Pune",
    points: [
      "Shipped AI features across Binated's in-house products: GPT-4o intent classification in a Laravel visitor management system, NLP resume parsing and ATS job-fit scoring in the candidate screening portal, and an AI interview bot.",
      "Built an LLM-powered ticketing platform that auto-classifies incoming tickets, predicts priority, and drafts suggested resolutions, with SLA tracking on an operations dashboard.",
      "Delivered an HRMS serving 400 employees, with attendance anomaly detection, automated payroll reporting, and a GPT-4 conversational HR assistant.",
      "Contributing to development and maintenance of Binated.com and Binated.ai with focus on responsive UIs and seamless user experiences.",
      "Designed and implemented features for the client dashboard ensuring functionality and performance across modern browsers.",
      "Collaborate cross-functionally on ongoing frontend and backend initiatives.",
    ],
  },
  {
    company: "Ninad Web Tech",
    role: "Web Developer",
    period: "December 2024 — March 2025",
    location: "Pune",
    points: [
      "Built responsive websites using HTML, CSS, and JavaScript.",
      "Managed content and templates with WordPress.",
    ],
  },
];

export const projects = [
  {
    title: "CineChat",
    description:
      "A live movie discovery and chat app over a catalogue of 1,442 films. A BM25 index plus on-demand TMDB lookups ground every answer, which cites the film it came from and refuses rather than inventing a plot, director or rating. React, TypeScript and Tailwind on Node serverless functions, with a Groq to Gemini to OpenRouter provider chain and an offline extractive fallback, a shared answer cache, Supabase auth with Google and email sign-in, per-user and per-IP token-bucket rate limits, and search-based personalisation guarded by Postgres row-level security.",
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "PostgreSQL"],
    featured: true,
    live: "https://cinechat-phi.vercel.app",
    repo: "https://github.com/adi522/cinechat",
  },
  {
    title: "Trading Platform",
    description:
      "A full-stack trading portal with role-based authentication and authorization. Built an automated bot that places orders using custom trading logic, with a complete trade history view for auditing every executed and pending order.",
    tech: ["Next.js", "Python", "Flask", "REST APIs"],
    featured: true,
  },
  {
    title: "Movie WebApp",
    description:
      "A dynamic movie web app showing detailed movie information — cast, ratings, genres, runtime — with personalized recommendations powered by TMDB.",
    tech: ["React", "Tailwind CSS", "TMDB API", "Vite"],
    live: "https://moviewebaditya1nagmal.netlify.app/",
    repo: "https://github.com/adi522/Movie_WebApp",
  },
  {
    title: "Ochi Design — Clone",
    description:
      "Animation-heavy clone of the award-winning Ochi.design agency site. Built smooth scroll, magnetic cursor effects, and frame-by-frame transitions.",
    tech: ["React", "Tailwind", "Framer Motion", "Locomotive Scroll"],
    live: "https://ochi-design-sigma.vercel.app/",
    repo: "https://github.com/adi522/ochi.design",
  },
  {
    title: "Refokus — Clone",
    description:
      "A pixel-faithful clone of the Refokus marketing site with reveal animations, sticky sections, and micro-interactions.",
    tech: ["React", "Tailwind", "GSAP"],
    live: "https://refokus-clone-indol.vercel.app",
    repo: "https://github.com/adi522/refokus-clone",
  },
  {
    title: "Online Store",
    description:
      "An e-commerce front-end with product listing, filtering, and a working cart flow.",
    tech: ["React", "JavaScript", "CSS"],
    live: "https://online-store-ashen-delta.vercel.app",
    repo: "https://github.com/adi522/online-store",
  },
];

export const enterpriseWork = [
  {
    title: "HR Management System",
    summary:
      "Contributed to building an HRMS covering employee onboarding, attendance, leave management, and payroll — designed to manage the full employee lifecycle in one place.",
    tech: ["React", "Express.js", "MongoDB", "Tailwind"],
    impact: "Replaced manual HR workflows with an integrated platform.",
  },
  {
    title: "Client Management Platform",
    summary:
      "Worked on a client profile and management tool with structured records, search, and role-aware views for cross-team access.",
    tech: ["React", "Node.js", "REST APIs"],
    impact: "Centralized client data that previously lived across spreadsheets.",
  },
  {
    title: "Marketing & Profile Site",
    summary:
      "Implemented a public-facing company profile site with reusable component patterns and fully responsive layouts.",
    tech: ["React", "Tailwind", "Next.js"],
    impact: "Single source of truth for brand and company information.",
  },
  {
    title: "Inventory Management Module",
    summary:
      "Shipped an inventory tracking module with stock levels, low-stock alerts, and transactional update flows.",
    tech: ["React", "Express.js", "MongoDB"],
    impact: "Real-time inventory visibility for operations.",
  },
  {
    title: "Performance Optimization",
    summary:
      "Audited and optimized a high-traffic internal portal: code-splitting, image optimization, lazy loading of routes, and bundle trimming.",
    tech: ["React", "Vite", "Performance Tooling"],
    impact: "Notable page-load reductions and a snappier perceived UI.",
  },
  {
    title: "Third-party Tool Integrations",
    summary:
      "Integrated multiple external tools and services into existing dashboards — auth providers, analytics, and operational utilities.",
    tech: ["REST APIs", "Webhooks", "OAuth"],
    impact: "Expanded platform capabilities without re-inventing core flows.",
  },
];

export const education = [
  {
    school: "Pune Vidhyarthi Griha's College of Engineering and Technology",
    degree: "Bachelor of Engineering — Electronics and Telecommunication",
    period: "August 2019 — June 2023",
    location: "Pune",
  },
];
