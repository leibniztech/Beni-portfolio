/**
 * Shapes for everything in site.ts.
 * Field names follow the "Beni Portfolio CMS" databases in Notion.
 * Only Published entries are copied into site.ts, already in Notion's Order.
 */

/** Every section on the page, in display order. Used for anchors and nav. */
export const SECTION_IDS = [
  "hero",
  "about",
  "experience",
  "projects",
  "skills",
  "leadership",
  "education",
  "certifications",
  "blog",
  "contact",
] as const;

export type SectionId = (typeof SECTION_IDS)[number];

/** "YYYY-MM" (e.g. "2025-01"), or a "[PLACEHOLDER]" until the real date is known. */
export type MonthText = string;

export type Img = {
  src: string;
  alt: string;
};

/** An image shown at its own shape. Width and height are the file's real pixels. */
export type Photo = Img & {
  caption: string;
  width: number;
  height: number;
};

export type Link = {
  label: string;
  href: string;
};

export type NavItem = {
  label: string;
  href: `#${SectionId}`;
};

/** Heading copy for one section. */
export type SectionCopy = {
  title: string;
  /** One word of the title, set in the accent italic. Must appear in the title. */
  emphasis?: string;
  intro?: string;
};

/* ---- Notion: Profile ---- */
export type Profile = {
  fullName: string;
  headline: string;
  /** Short names, shown on the band under the hero. */
  focusAreas: string[];
  introduction: string;
  about: string[];
  location: string;
  email: string;
  github: string;
  linkedin: string;
  photo: Img;
  resumeUrl: string;
  introVideo: {
    src: string;
    poster: string;
    captions?: string;
  };
};

/* ---- Notion: Experience ---- */
export type ExperienceItem = {
  role: string;
  organization: string;
  type: "job" | "volunteering";
  start: MonthText;
  /** "present" when Notion's Current box is ticked. */
  end: MonthText | "present";
  description: string;
  /** The bullet points under the description in Notion. */
  highlights?: string[];
  photos?: Photo[];
};

/* ---- Notion: Projects ---- */
export const PROJECT_TAGS = ["web"] as const;
export type ProjectTag = (typeof PROJECT_TAGS)[number];

export type Project = {
  name: string;
  summary: string;
  tag: ProjectTag;
  stack: string[];
  githubUrl?: string;
  demoUrl?: string;
  /** YouTube link ("video demo" in Notion). A [PLACEHOLDER] shows it faded. */
  videoUrl?: string;
  image?: Img;
};

/* ---- Notion: Skills ---- */
export type SkillGroup = {
  category: string;
  items: { name: string; level: string }[];
};

/* ---- Notion: Leadership ---- */
export type LeadershipItem = {
  role: string;
  organization: string;
  start: MonthText;
  end: MonthText | "present";
  description: string;
  /** The bullet points in Notion's Impact field. */
  impact: string[];
  photos?: Photo[];
  videoUrl?: string;
};

/* ---- Notion: Education ---- */
export type EducationItem = {
  school: string;
  program: string;
  degree: string;
  start: MonthText;
  end: MonthText | "present";
  graduation?: MonthText;
  highlights: string[];
  photos?: Photo[];
};

/* ---- Notion: Certifications ---- */
export type Certification = {
  name: string;
  issuer: string;
  category?: string;
  status?: string;
  earned: MonthText;
  expires?: MonthText;
  credentialUrl?: string;
  badge?: Img;
};

/* ---- Notion: Blog ---- */
export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  date: MonthText;
  readingMinutes: number;
  tags: string[];
  cover?: Img;
  href: string;
};

export type Contact = {
  blurb: string;
  email: string;
  links: Link[];
};

/** Small interface strings: buttons, badges and labels around the content. */
export type UiLabels = {
  present: string;
  /** Screen-reader note on links that open a new tab. */
  newTab: string;
  backToTop: string;
  hero: { projectsCta: string; introCta: string; focusLabel: string };
  about: { videoTitle: string; videoFallback: string };
  experienceType: Record<ExperienceItem["type"], string>;
  projects: {
    filterLabel: string;
    all: string;
    tags: Record<ProjectTag, string>;
    code: string;
    video: string;
    demo: string;
    empty: string;
  };
  leadership: { impact: string };
  certifications: { earned: string; expires: string; credential: string };
  blog: { minutesRead: string; readPost: string };
  contact: { emailCta: string };
};

export type Site = {
  meta: { title: string; description: string };
  skipLink: string;
  nav: NavItem[];
  navLabels: { menuOpen: string; menuClose: string; primary: string };
  sections: Record<SectionId, SectionCopy>;
  profile: Profile;
  experience: ExperienceItem[];
  projects: Project[];
  skills: SkillGroup[];
  leadership: LeadershipItem[];
  education: EducationItem[];
  certifications: Certification[];
  blog: BlogPost[];
  contact: Contact;
  footer: { note: string };
  labels: UiLabels;
};
