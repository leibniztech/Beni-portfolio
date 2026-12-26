import type { Site } from "./types";

/**
 * All copy and data for the site. Components never hardcode text.
 * Source of truth: the "Beni Portfolio CMS" page in Notion.
 * Anything in [BRACKETS] is a placeholder still waiting for a real fact.
 */
export const site: Site = {
  meta: {
    title: "Beni-serge T.Boubote",
    description:
      "Portfolio of Beni-serge T.Boubote, an Information Technology student, TechLab Assistant and founder of the Cybersecurity and AI Club in Brazzaville.",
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
    fullName: "Beni-serge Tiabatantou Boubote",
    headline:
      "Information Technology Student | TechLab Assistant | Founder, Cybersecurity & AI Club",
    focusAreas: ["Software engineering", "AI", "Cloud", "Cybersecurity"],
    introduction:
      "I'm an Information Technology student and community leader who keeps technology running, fixes it fast when it breaks, and uses technology to serve people and help others learn.",
    about: [
      "My purpose is to make technology work for more people.",
      "I'm an IT student and TechLab Assistant at the BYU-Pathway Global Education Center in Brazzaville, where I keep the computers, peripherals and network ready for students and instructors. When something breaks, I reproduce the problem, find the root cause, fix it and document it so it doesn't happen again.",
      "With The Lord's Hands Foundation, I helped refurbish donated computers for several cities, from inventory and hardware repair to procurement recommendations. That work widened access to technology and learning.",
      "I also founded and lead a Cybersecurity and AI Club, where students learn by doing through TryHackMe and HackTheBox workshops, Python projects and machine learning exercises.",
      "I hold a Technical Support Engineer certificate from Ensign College and am completing its IT Professional certificate in cloud, Linux, databases, networking and cybersecurity.",
      "I'm working toward graduate study at Carnegie Mellon University Africa, so I can build reliable technology and open the field to more young Africans.",
    ],
    location: "Brazzaville, Republic of the Congo",
    email: "btiabatantouboubote@outlook.com",
    github: "https://github.com/leibniztech",
    linkedin: "https://www.linkedin.com/in/beni-serge-tiabatantou-boubote-02bab82bb",
    photo: { src: "[PHOTO]", alt: "Portrait of Beni-serge T.Boubote" },
    resumeUrl: "[RESUME URL]",
    introVideo: { src: "[INTRO VIDEO]", poster: "[VIDEO POSTER]" },
  },

  experience: [
    {
      role: "TechLab and Technology assistant",
      organization: "Global Education Center (BYU-Pathway), Brazzaville",
      type: "job",
      start: "2026-07",
      end: "present",
      description:
        "I mentor students and manage the TechLab's IT operations under the GEC Technology Coordinator. I keep computers, peripherals and the network ready for students and instructors. Here is what we have accomplished so far:",
      highlights: [
        "Grew regular attendance from 15 to 35 students (+133%), using Skedda and Excel to track bookings and attendance.",
        "Raised regular female attendance from 2 to 10 students, the highest in the history of the Brazzaville TechLab.",
        "Helped expand the center from 25 to 80 workstations to support growing student numbers, working under the GEC Technology Coordinator.",
      ],
      photos: [
        {
          src: "/photos/techlab-computer-repair.jpg",
          alt: "Three people lean over an open desktop computer at the TechLab, working on the parts inside.",
          caption: "Repairing a computer in the TechLab",
          width: 1200,
          height: 1600,
        },
      ],
    },
    {
      role: "Technical support volunteer",
      organization: "The Lord’s Hands Foundation",
      type: "volunteering",
      start: "2026-06",
      end: "present",
      description:
        "I volunteer with a GEC TechLab IT team that gives donated computers a second life. Our work widens access to technology and learning. Here is what we have accomplished so far:",
      highlights: [
        "Helped donate over 200 computers to BYU-Pathway students for their online studies, under the supervision of The Lord's Hands Foundation representative.",
        "Provided technical support for more than 100 computers, including inventory, hardware repair and preventive maintenance.",
        "Tracked more than 100 students for follow-up after the donation, using computer serial numbers, Gemini AI and Excel Online.",
        "Prepared computers for distribution to several cities and delivered an executive summary with procurement recommendations.",
      ],
      photos: [
        {
          src: "/photos/lords-hands-laptop-donation.jpg",
          alt: "A large group holding laptops beside a banner that reads The Lord's Hands NGO, Impacting Lives.",
          caption: "Donated computers handed out with The Lord's Hands Foundation",
          width: 1000,
          height: 750,
        },
      ],
    },
  ],

  projects: [
    {
      name: "Beni Portfolio",
      summary:
        "My personal portfolio website built with Next.js, TypeScript and Claude Code.",
      tag: "web",
      stack: ["Next.js", "TypeScript", "Tailwind CSS"],
      githubUrl: "https://github.com/leibniztech/Beni-portfolio",
      videoUrl: "[YOUTUBE LINK]",
    },
  ],

  skills: [
    {
      category: "Software Engineering",
      items: [
        { name: "Git and GitHub", level: "Comfortable" },
        { name: "Programming Fundamentals", level: "Comfortable" },
        { name: "Next.js, TypeScript & Tailwind CSS", level: "Familiar" },
        { name: "Deployment with Vercel", level: "Familiar" },
      ],
    },
    {
      category: "IT Support & Hardware",
      items: [
        { name: "PC Hardware Diagnostics & Repair", level: "Comfortable" },
        { name: "Preventive Maintenance", level: "Comfortable" },
        { name: "Peripheral Setup & Troubleshooting", level: "Comfortable" },
        { name: "IT Asset & Inventory Management", level: "Comfortable" },
      ],
    },
    {
      category: "Networking",
      items: [
        { name: "Connectivity Troubleshooting", level: "Comfortable" },
        { name: "Networking Fundamentals (TCP/IP, DNS, DHCP)", level: "Comfortable" },
        { name: "Network Configuration & Design", level: "Familiar" },
      ],
    },
    {
      category: "Cloud & Systems",
      items: [
        { name: "Cloud Server Administration", level: "Comfortable" },
        { name: "Cloud Computing Essentials", level: "Comfortable" },
        { name: "Linux", level: "Comfortable" },
      ],
    },
    {
      category: "Security & Data",
      items: [
        { name: "Cybersecurity Fundamentals", level: "Comfortable" },
        { name: "Database Design & SQL", level: "Comfortable" },
      ],
    },
    {
      category: "Problem-Solving",
      items: [
        { name: "Root-Cause Analysis", level: "Comfortable" },
        { name: "Technical Documentation & Reporting", level: "Comfortable" },
      ],
    },
  ],

  leadership: [
    {
      role: "Founder & Club Lead",
      organization: "Cybersecurity and Artificial Intelligence Club",
      start: "[START]",
      end: "present",
      description:
        "Founded and lead a student community focused on practical, hands-on learning in cybersecurity and AI. Direct a structured leadership team across executive, operational and technical roles to keep the club well run and accountable.",
      impact: [
        "Strategic Leadership: Set the club's vision and direction, and oversee a clear leadership structure across executive, operational and technical teams",
        "Cybersecurity Training: Organize hands-on workshops on TryHackMe and HackTheBox covering penetration testing and network security",
        "Applied AI Development: Guide members through Python projects and machine learning exercises to build practical AI skills",
        "Collaboration & Knowledge Sharing: Promote teamwork, documentation and knowledge sharing across teams",
        "Representation & Mentorship: Represent the club in academic and professional settings, and help members prepare for graduate study, scholarships and careers",
      ],
      photos: [
        {
          src: "/photos/cybersecurity-ai-club-python-session.jpg",
          alt: "Club members around a table with laptops, following Python code on a wall screen.",
          caption: "Python session at the club",
          width: 1600,
          height: 1200,
        },
      ],
    },
  ],

  education: [
    {
      school: "Ensign College | BYU-Pathway Worldwide",
      program: "Technical Support Engineer",
      degree: "Certificate",
      start: "2025-05",
      end: "2026-03",
      graduation: "2026-07",
      highlights: [
        "Coursework: Foundations of Applied Programming, PC Hardware Technician, Introduction to Information Technology, Cloud Server Administration, Networking Fundamentals",
      ],
      photos: [
        {
          src: "/photos/ensign-technical-support-engineer-certificate.png",
          alt: "Ensign College certificate awarded to Beni-Serge Tiabatantou Boubote for the Technical Support Engineer program, dated April 18, 2026.",
          caption: "My Technical Support Engineer certificate",
          width: 990,
          height: 718,
        },
      ],
    },
    {
      school: "Ensign College | BYU-Pathway Worldwide",
      program: "IT Professional",
      degree: "Certificate",
      start: "2026-05",
      end: "2027-02",
      highlights: [
        "Coursework: Database Design and Analysis, Cloud Computing Essentials, Linux Fundamentals, Cybersecurity Foundations, Network Configuration & Design",
      ],
    },
  ],

  certifications: [],

  blog: [],

  contact: {
    blurb:
      "Have a question, an opportunity or a project in mind? Send me an email or find me on GitHub and LinkedIn.",
    email: "btiabatantouboubote@outlook.com",
    links: [
      { label: "GitHub", href: "https://github.com/leibniztech" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/beni-serge-tiabatantou-boubote-02bab82bb",
      },
    ],
  },

  footer: { note: "Brazzaville, Republic of the Congo" },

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
      video: "Watch on YouTube",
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
