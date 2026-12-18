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
    fullName: "Beni-serge T.Boubote",
    headline:
      "Information Technology Student | TechLab Assistant | Founder, Cybersecurity & AI Club",
    focusAreas: ["Software engineering", "AI", "Cloud", "Cybersecurity"],
    introduction:
      "I'm an Information Technology student and community leader who keeps technology running, fixes it fast when it breaks, and uses technology to serve people and help others learn.",
    about: [
      "I'm an Information Technology student focused on technical support, IT operations and methodical problem-solving. When something breaks, I reproduce the issue, find the root cause, apply the fix and document it so it doesn't happen again.",
      "Education: I've earned the Technical Support Engineer certificate from Ensign College through BYU-Pathway Worldwide. It covered programming, PC hardware, IT fundamentals, cloud server administration and networking. I'm now completing the IT Professional certificate, which covers databases, cloud, Linux, cybersecurity and network configuration.",
      "Experience: I work as a TechLab and Technology Assistant at the Global Education Center (BYU-Pathway) in Brazzaville, where I keep the lab's computers, peripherals and network ready for students and instructors. As a technical support volunteer with The Lord's Hand Foundation, I helped widen access to technology and learning by repairing, maintaining and preparing donated computers for distribution to several cities.",
      "Leadership: I founded and lead the Cybersecurity and Artificial Intelligence Club, a student community where members learn by doing, through TryHackMe and HackTheBox workshops, Python projects and machine learning exercises.",
      "What I'm working toward: By March 2027, I want to complete my next degree milestone, build a portfolio of real technical projects with code and documentation on GitHub, and share what I learn through blog posts, LinkedIn and YouTube. I also want to grow the TechLab community with regular workshops and team projects, and gain international exposure through programs and events such as YALI and Huawei's ICT programs. My long-term goals are graduate studies at Carnegie Mellon University Africa and a career at leading technology companies such as Amazon and Goldman Sachs.",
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
        "I'm a hands-on Information Technology student who keeps technology running and fixes it fast when it breaks. I'm excited to help keep the Global Education Center Tech Lab ready, organized and reliable for students and instructors.",
      highlights: [
        "Lab preparation and equipment readiness: I set up, maintain and troubleshoot computers, headsets, printers, peripherals and network equipment, and check that everything works before students arrive.",
        "Methodical troubleshooting: I reproduce the problem, find the cause, fix it and document it so it doesn't happen again. That covers hardware, software and connectivity issues.",
        "Hands-on IT operations: With The Lord's Hand Foundation's GEC TechLab IT team, I took donated computers through intake and inventory, hardware repair and preventive maintenance, and got them ready to send to several cities.",
        "Reporting and communication: I've written an executive summary and procurement recommendations for that project. I can give the Technical Coordinator clear reports on technical issues, lab usage and student engagement.",
        "Student support: I'm patient explaining technical problems, and I'm glad to help students troubleshoot and work through their coursework.",
        "Organization and coordination: I keep the lab clean and organized and enforce equipment guidelines. I can also help with scheduling so every student gets fair access to lab resources.",
      ],
    },
    {
      role: "Technical support volunteer",
      organization: "The Lord’s Hands Foundation",
      type: "volunteering",
      start: "2026-06",
      end: "present",
      description:
        "Served the foundation's mission of widening access to technology and learning by preparing donated computers for education and operations.",
      highlights: [
        "Received, inventoried and tested a large batch of donated PCs and accessories so every usable device could go to someone who needed it",
        "Diagnosed and repaired hardware faults to get as many working computers as possible into the hands of learners",
        "Performed preventive maintenance and prepared equipment for distribution, extending the foundation's reach to communities in several cities",
        "Documented findings in a clear executive summary and kept organized inventory records, helping the foundation track its resources and plan its outreach",
        "Recommended improvements in supplier quality, procurement standards and maintenance tools so the foundation can keep serving people with reliable technology over time",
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
