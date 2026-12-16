import type { Site } from "./types";

/**
 * All copy and data for the site. Components never hardcode text.
 * Source of truth: the "Beni Portfolio CMS" page in Notion.
 * Anything in [BRACKETS] is a placeholder still waiting for a real fact.
 */
export const site: Site = {
  meta: {
    title: "Beni-serge T.Boubote",
    description: "[META DESCRIPTION]",
  },

  skipLink: "Skip to content",

  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Leadership", href: "#leadership" },
    { label: "Education", href: "#education" },
    { label: "Certifications", href: "#certifications" },
    { label: "Blog", href: "#blog" },
    { label: "Contacts", href: "#contact" },
  ],

  navLabels: {
    menuOpen: "Open menu",
    menuClose: "Close menu",
    primary: "Primary",
  },

  sections: {
    hero: { title: "[HERO HEADLINE]" },
    about: { title: "About" },
    experience: { title: "Experience" },
    projects: { title: "Projects" },
    skills: { title: "Skills" },
    leadership: { title: "Leadership" },
    education: { title: "Education" },
    certifications: { title: "Certifications" },
    blog: { title: "Blog" },
    contact: { title: "Contacts" },
  },

  profile: {
    fullName: "Beni-serge T.Boubote",
    headline: "[HEADLINE]",
    introduction: "[INTRODUCTION]",
    about: ["[ABOUT PARAGRAPH]"],
    location: "[LOCATION]",
    email: "[EMAIL]",
    github: "[GITHUB URL]",
    linkedin: "[LINKEDIN URL]",
    photo: { src: "[PHOTO]", alt: "[PHOTO ALT TEXT]" },
    resumeUrl: "[RESUME URL]",
    introVideo: { src: "[INTRO VIDEO]", poster: "[VIDEO POSTER]" },
  },

  experience: [
    {
      role: "TechLab and Technology assistant",
      organization: "Global education center (Byu-pathway) brazzaville",
      type: "job",
      start: "[START]",
      end: "present",
      description:
        "supporting the daily operations of the TechLab and the center by providing technical assistance, maintaining computer systems and technology resources, mentoring students, assisting with academic and technology-related projects, managing equipment and inventory, processing orders, and helping create an effective learning environment for the GEC community.",
    },
    {
      role: "Technical support volunteer",
      organization: "The lord’s hands foundation",
      type: "volunteering",
      start: "[START]",
      end: "present",
      description:
        "I work closely with the Lord’s Hands Foundation representative, assisting with the coordination and execution of donation distribution campaigns. I provide IT and technical support before, during, and after distributions, including preparing and configuring donated laptops, troubleshooting technical issues, and assisting beneficiaries with technology-related needs. Through this role, I contribute to the foundation’s mission of expanding access to technology and educational opportunities.",
    },
  ],

  projects: [
    {
      name: "Beni Portofolio",
      summary:
        "My personal portfolio website built with Next.js, TypeScript and Claude Code.",
      tag: "web",
      stack: ["Next.js", "typescript", "Tailwind CSS"],
      githubUrl: "https://github.com/leibniztech/Beni-portfolio.git",
    },
  ],

  skills: [
    {
      category: "Software Engineering",
      items: [{ name: "Git & GitHub", level: "Comfortable" }],
    },
  ],

  leadership: [
    {
      role: "[ROLE]",
      organization: "[ORGANIZATION]",
      start: "[START]",
      end: "[END]",
      description: "[DESCRIPTION]",
      impact: "[IMPACT]",
    },
  ],

  education: [
    {
      school: "[SCHOOL]",
      program: "[PROGRAM]",
      degree: "[DEGREE]",
      start: "[START]",
      end: "[END]",
      highlights: ["[HIGHLIGHT]"],
    },
  ],

  certifications: [
    {
      name: "[CERTIFICATION]",
      issuer: "[ISSUER]",
      earned: "[DATE EARNED]",
    },
  ],

  blog: [
    {
      slug: "[SLUG]",
      title: "[POST TITLE]",
      summary: "[SUMMARY]",
      date: "[DATE]",
      readingMinutes: 0,
      tags: [],
      href: "[POST URL]",
    },
  ],

  contact: {
    blurb: "[CONTACT BLURB]",
    email: "[EMAIL]",
    links: [
      { label: "GitHub", href: "[GITHUB URL]" },
      { label: "LinkedIn", href: "[LINKEDIN URL]" },
    ],
  },

  footer: { note: "[FOOTER NOTE]" },
};
