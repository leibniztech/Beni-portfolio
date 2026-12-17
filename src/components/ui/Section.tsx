import type { ReactNode } from "react";
import type { SectionId } from "@/content/types";
import { site } from "@/content/site";
import { Container } from "./Container";

/*
 * Each section still sets one tone in --tone for the parts that have not moved
 * to the editorial style yet (timeline dots, chips). Written out in full so
 * Tailwind can find the class names.
 */
const tones: Record<Exclude<SectionId, "hero">, string> = {
  about: "[--tone:var(--color-clay)]",
  experience: "[--tone:var(--color-sage)]",
  projects: "[--tone:var(--color-sand)]",
  skills: "[--tone:var(--color-ochre)]",
  leadership: "[--tone:var(--color-rose)]",
  education: "[--tone:var(--color-dusk)]",
  certifications: "[--tone:var(--color-sage)]",
  blog: "[--tone:var(--color-clay)]",
  contact: "[--tone:var(--color-ochre)]",
};

type Props = {
  id: Exclude<SectionId, "hero">;
  children?: ReactNode;
  /** "panel" puts the whole section on a dark rounded block (used by Contact). */
  variant?: "default" | "panel";
};

/** One page section: anchor id, serif heading from site.ts, shared spacing. */
export function Section({ id, children, variant = "default" }: Props) {
  const copy = site.sections[id];
  const headingId = `${id}-heading`;

  const body = (
    <>
      <h2
        id={headingId}
        className="font-display text-4xl leading-[1.05] font-normal tracking-[-0.015em] sm:text-5xl"
      >
        {copy.title}
      </h2>
      {copy.intro && <p className="mt-4 max-w-prose text-muted">{copy.intro}</p>}
      {children}
    </>
  );

  return (
    <section id={id} aria-labelledby={headingId} className={`py-section ${tones[id]}`}>
      <Container>
        {variant === "panel" ? (
          <div className="rounded-2xl bg-foreground px-6 py-12 text-background sm:px-12 sm:py-16 [&_:focus-visible]:outline-ochre">
            {body}
          </div>
        ) : (
          body
        )}
      </Container>
    </section>
  );
}
