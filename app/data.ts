import { Github, Linkedin, Twitter } from "lucide-react";

export const SITE_CONFIG = {
  name: "Your Name",
  title: "Software Engineer & Designer",
  description: "Building minimal and functional software.",
  socials: [
    {
      name: "GitHub",
      href: "https://github.com",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      icon: Linkedin,
    },
    {
      name: "Twitter",
      href: "https://twitter.com",
      icon: Twitter,
    },
  ],
};

export const EXPERIENCES = [
  {
    company: "Big Tech Corp",
    role: "Senior Software Engineer",
    date: "2023 - Present",
    logo: "/logos/company1.png", // Placeholder path
    url: "https://example.com",
  },
  {
    company: "Startup Inc",
    role: "Frontend Engineer",
    date: "2021 - 2023",
    logo: "/logos/company2.png", // Placeholder path
    url: "https://example.com",
  },
  {
    company: "Freelance",
    role: "Full Stack Developer",
    date: "2019 - 2021",
    logo: "/logos/company3.png", // Placeholder path
    url: "https://example.com",
  },
];

export const UPDATES = [
  {
    date: "Dec 13",
    content: "Released a new open source library for React animations. Check it out on GitHub!",
  },
  {
    date: "Nov 28",
    content: "Writing a blog post about the future of web development with AI. Stay tuned.",
  },
  {
    date: "Oct 15",
    content: "Just shipped a major update to my personal project. Improved performance by 40%.",
  },
];

export const PROJECTS = [
  {
    title: "Project Alpha",
    description: "A minimal task management app for creative professionals.",
    href: "https://example.com",
    tags: ["Next.js", "Tailwind", "Supabase"],
  },
  {
    title: "Portfolio v1",
    description: "My previous portfolio site built with Gatsby and Styled Components.",
    href: "https://example.com",
    tags: ["Gatsby", "React", "GraphQL"],
  },
  {
    title: "WeatherCLI",
    description: "A command-line interface for checking weather forecasts.",
    href: "https://example.com",
    tags: ["Rust", "API"],
  },
];

export const OPEN_SOURCE = [
  {
    title: "react-minimal-hook",
    description: "A lightweight hook for managing state in React applications.",
    href: "https://github.com",
    stars: 124,
    language: "TypeScript",
  },
  {
    title: "design-system-tokens",
    description: "A collection of design tokens for building consistent UIs.",
    href: "https://github.com",
    stars: 87,
    language: "CSS",
  },
];
