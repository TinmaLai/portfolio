/**
 * content.js — All portfolio text & data lives here.
 * Edit this file to customize your portfolio without touching game logic.
 */

export const CONTENT = {
  // ── Personal Info ──────────────────────────────────────────────────────────
  about: {
    name: "Nguyen Van Tin",
    title: "Frontend Developer & UI Engineer",
    avatar: "🧑‍💻", // emoji fallback; replace with path to sprite/avatar image
    bio: `Hi! I'm Tin — a passionate Frontend Developer with 4+ years of
experience crafting performant, accessible, and delightful web experiences.
I love turning complex ideas into clean, interactive interfaces.
When I'm not coding, I'm playing indie games or brewing pixel art.`,
    location: "Ho Chi Minh City, Vietnam 🇻🇳",
    available: true, // set false to hide "open to work" badge
  },

  // ── Skills ─────────────────────────────────────────────────────────────────
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "HTML / CSS",    level: 95 },
        { name: "JavaScript",    level: 92 },
        { name: "TypeScript",    level: 85 },
        { name: "React",         level: 90 },
        { name: "Next.js",       level: 80 },
        { name: "Tailwind CSS",  level: 88 },
      ],
    },
    {
      category: "Tools & Infra",
      items: [
        { name: "Vite / Webpack", level: 82 },
        { name: "Git / GitHub",   level: 90 },
        { name: "Docker",         level: 65 },
        { name: "CI/CD",          level: 70 },
      ],
    },
    {
      category: "Backend & DB",
      items: [
        { name: "Node.js",     level: 75 },
        { name: "PostgreSQL",  level: 68 },
        { name: "MongoDB",     level: 65 },
        { name: "REST / GraphQL", level: 78 },
      ],
    },
    {
      category: "Design & Other",
      items: [
        { name: "Figma",         level: 80 },
        { name: "Pixel Art",     level: 72 },
        { name: "Game Dev",      level: 60 },
        { name: "WebGL / Three", level: 55 },
      ],
    },
  ],

  // ── Projects ───────────────────────────────────────────────────────────────
  projects: [
    {
      emoji: "🛒",
      name: "ShopSphere",
      desc: "A full-stack e-commerce platform with real-time inventory, Stripe payments, and an admin dashboard. Handles 10k+ products with sub-100ms search.",
      tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Tailwind"],
      demo: "https://shopsphere.example.com",
      github: "https://github.com/nguyentin/shopsphere",
    },
    {
      emoji: "📊",
      name: "DataViz Studio",
      desc: "Interactive drag-and-drop dashboard builder. Users connect CSV/API data sources and build beautiful charts without writing code.",
      tags: ["React", "D3.js", "Node.js", "WebSocket"],
      demo: "https://dataviz.example.com",
      github: "https://github.com/nguyentin/dataviz-studio",
    },
    {
      emoji: "🎮",
      name: "PixelWorld (this!)",
      desc: "This very portfolio — an interactive 2D top-down pixel-art world built with Kaplay + Vite. Walk around and discover my work!",
      tags: ["Kaplay", "Vite", "Vanilla JS", "Pixel Art"],
      demo: "#",
      github: "https://github.com/nguyentin/tin-portfolio",
    },
    {
      emoji: "🤖",
      name: "ChatFlow",
      desc: "AI-powered customer support widget. Integrates with OpenAI GPT-4, supports multi-language, and embeds on any site with a single script tag.",
      tags: ["React", "OpenAI API", "Express", "Redis"],
      demo: "https://chatflow.example.com",
      github: "https://github.com/nguyentin/chatflow",
    },
  ],

  // ── Experience ─────────────────────────────────────────────────────────────
  experience: [
    {
      role: "Senior Frontend Engineer",
      company: "TechVN Corp",
      period: "2023 – Present",
      desc: "Lead frontend development for a SaaS analytics platform serving 50k+ users. Migrated legacy jQuery codebase to React + TypeScript, reducing bundle size by 42%.",
      tags: ["React", "TypeScript", "Next.js", "AWS"],
    },
    {
      role: "Frontend Developer",
      company: "DigitalHub Agency",
      period: "2021 – 2023",
      desc: "Built responsive marketing sites and web apps for 20+ clients. Introduced component-driven design system used across all projects, cutting dev time by 30%.",
      tags: ["Vue.js", "Nuxt", "GSAP", "Figma"],
    },
    {
      role: "Junior Web Developer",
      company: "StartupXYZ",
      period: "2020 – 2021",
      desc: "Developed features for a social media scheduling tool. Owned the real-time notification system and calendar UI. First taste of production React at scale.",
      tags: ["React", "Node.js", "MongoDB", "Socket.io"],
    },
  ],

  // ── Contact ────────────────────────────────────────────────────────────────
  contact: {
    intro: `I'm currently open to new opportunities — freelance projects,
full-time roles, or just a friendly chat about tech & games.
Don't hesitate to reach out! 🚀`,
    links: [
      {
        icon: "📧",
        label: "Email",
        value: "tin@example.com",
        href: "mailto:tin@example.com",
      },
      {
        icon: "🐙",
        label: "GitHub",
        value: "github.com/nguyentin",
        href: "https://github.com/nguyentin",
      },
      {
        icon: "💼",
        label: "LinkedIn",
        value: "linkedin.com/in/nguyentin",
        href: "https://linkedin.com/in/nguyentin",
      },
      {
        icon: "🐦",
        label: "Twitter / X",
        value: "@tindev",
        href: "https://twitter.com/tindev",
      },
      {
        icon: "📄",
        label: "Resume / CV",
        value: "Download PDF",
        href: "/assets/cv.pdf",
        download: true,
      },
    ],
  },
};
