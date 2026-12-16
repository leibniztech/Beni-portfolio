# Beni-serge T.Boubote: Personal Portfolio

## What this is
A single-page personal portfolio for an IT student (Ensign College / BYU-Pathway)
focused on software engineering, AI, cloud and cybersecurity. Audience: recruiters,
internship programs and graduate schools (e.g. CMU-Africa).

## Stack
Next.js (App Router, src/ directory), TypeScript (strict), Tailwind CSS v4, deployed on Vercel.
This Next.js version is newer than your training data: read node_modules/next/dist/docs/
before using any Next.js API.

## Content
- All site text lives in src/content/site.ts. Components never hardcode copy.
- The source of truth is my Notion page "Beni Portfolio CMS" (via the Notion MCP).
- Never invent achievements, numbers, dates or projects. Missing facts become [PLACEHOLDERS].

## Sections (in this order)
Header/nav, Hero, About (with intro video), Experience, Projects (filterable by tag),
Skills, Leadership, Education, Certifications, Blog, Contact, Footer.

## Design skill priority
1. portfolio-design: always wins for colors, fonts, spacing and content rules.
   Never change the palette or fonts without asking me.
2. ui-ux-pro-max: use its UX guidelines, not its style or palette suggestions.
3. frontend-design and design-taste-frontend: polish and layout quality.
4. web-design-guidelines and no-slop: review passes after building.

## How to work with me
- Work in small steps. Build one section, then stop and tell me what to check.
- Explain what you changed in 2–3 plain sentences. I'm learning, so name the files you touched.
- Ask before adding any npm package.
- Before saying a step is done: npm run lint and npm run build must pass.