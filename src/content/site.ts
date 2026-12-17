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
    { label: "Contact", href: "#contact" },
  ],

  navLabels: {
    menuOpen: "Open menu",
    menuClose: "Close menu",
    primary: "Primary",
  },

  sections: {
    hero: {
      title: "Building in software, AI, cloud and security.",
      emphasis: "security",
    },
    about: { title: "About" },
    experience: { title: "Experience" },
    projects: { title: "Projects" },
    skills: { title: "Skills" },
    leadership: { title: "Leadership" },
    education: { title: "Education" },
    certifications: { title: "Certifications" },
    blog: { title: "Blog" },
    contact: { title: "Contact" },
  },

  profile: {
    fullName: "Beni-serge T.Boubote",
    headline: "IT student at Ensign College / BYU-Pathway",
    focusAreas: ["Software engineering", "AI", "Cloud", "Cybersecurity"],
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
      organization: "Global Education Center (BYU-Pathway), Brazzaville",
      type: "job",
      start: "[START]",
      end: "present",
      description:
        "I support the daily operations of the TechLab and the center. I give technical help, maintain the computers and other technology, mentor students and help with academic and technology projects. I also manage equipment and inventory and process orders.",
    },
    {
      role: "Technical support volunteer",
      organization: "The Lord’s Hands Foundation",
      type: "volunteering",
      start: "[START]",
      end: "present",
      description:
        "I work with the foundation’s representative to coordinate and run donation campaigns. Before, during and after each distribution I handle the IT side: I prepare and configure the donated laptops, fix technical problems and help recipients with their technology questions.",
    },
  ],

  projects: [
    {
      name: "Beni Portfolio",
      summary:
        "My personal portfolio website built with Next.js, TypeScript and Claude Code.",
      tag: "web",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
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

  labels: {
    present: "Present",
    newTab: "(opens in a new tab)",
    backToTop: "Back to top",
    hero: {
      projectsCta: "View projects",
      introCta: "Watch my intro",
      focusLabel: "Focus areas",
    },
    about: {
      videoTitle: "Intro video",
      videoFallback: "Your browser can't play this video.",
    },
    experienceType: { job: "Job", volunteering: "Volunteering" },
    projects: {
      filterLabel: "Filter projects by tag",
      all: "All",
      tags: { web: "Web" },
      code: "View code",
      demo: "Live demo",
      empty: "No projects with this tag yet.",
    },
    leadership: { impact: "Impact" },
    certifications: {
      earned: "Earned",
      expires: "Expires",
      credential: "View credential",
    },
    blog: { minutesRead: "min read", readPost: "Read post" },
    contact: { emailCta: "Email me" },
  },
};
