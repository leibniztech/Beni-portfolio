---
name: no-slop
description: Final anti-slop review pass for the portfolio's words and code. Use before every commit, after building or editing a section, or when asked to de-slop, clean up, make it sound human or remove AI tells.
---

# No slop: review pass for words and code

Run this as a separate pass AFTER the work is built. Scan the changed files,
fix what you find, then report in 3-5 lines what you removed.
Visual design rules live in the portfolio-design skill; this skill covers words and code.

## Part 1: Words on the site (src/content/site.ts, alt text, labels, metadata)

Beni's voice: direct, specific, modest, a student who builds real things. First person, plain English.

Delete or rewrite these phrases on sight:
passionate about, driven by, leveraging, cutting-edge, innovative, seamless, robust,
harness the power, unlock, elevate, empower, journey, dive into, deep dive,
in today's fast-paced world, ever-evolving landscape, crafting digital experiences,
turning ideas into reality, bridging the gap, game-changer, synergy, results-driven,
detail-oriented, "not just X, but Y", "whether you're X or Y".

Patterns to fix:
- Lists of three adjectives when the content doesn't call for three.
- Dramatic dashes in every sentence. Use a period or a comma.
- Exclamation marks (the contact section may keep one, at most).
- Vague claims with no evidence. Replace with a specific fact from Beni or a [PLACEHOLDER]. Never invent the fact.
- Sentences that restate the heading above them.
- Vague button labels ("Learn more", "Click here"). Say what happens: "View projects", "Download resume".
- Emoji anywhere in the copy.

Rewrite test: could this sentence appear on 1,000 other portfolios unchanged?
If yes, make it specific to Beni or cut it.

## Part 2: Code (files under src/)

Remove:
- Comments that describe what the next line does. Keep only comments that explain why.
- Commented-out code, console.log, debugger, TODOs without a reason.
- Unused imports, variables, props, components and files.
- Wrapper components or helpers used once that add nothing.
- any, "as unknown as", and non-null "!" used to silence TypeScript.
- Empty catch blocks, or ones that silently swallow errors.
- Duplicate or conflicting Tailwind classes; long class strings repeated in several places
  (move them into a shared component).
- "use client" on components with no state, effects or event handlers.
- Leftover Next.js starter content and files (vercel.svg, next.svg, demo text).
- Packages in package.json that nothing imports.

Check:
- Names say what things are: projects, ProjectCard, not data, items2, Component1.
- One component per file, one job per component.
- npm run lint and npm run build pass with zero warnings.

## Report format

De-slop pass
- Copy: what you rewrote
- Code: what you removed
- Needs Beni: placeholders or facts only he can provide

If nothing needs fixing, say so in one line. Don't change things just to show activity.