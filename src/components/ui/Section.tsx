import type { ReactNode } from "react";
import type { SectionId } from "@/content/types";
import { site } from "@/content/site";
import { Container } from "./Container";

type Props = {
  id: SectionId;
  children?: ReactNode;
};

/** One page section: anchor id, heading from site.ts, shared spacing. */
export function Section({ id, children }: Props) {
  const copy = site.sections[id];
  const headingId = `${id}-heading`;
  // The hero carries the page's only h1; every other section uses h2.
  const Heading = id === "hero" ? "h1" : "h2";

  return (
    <section id={id} aria-labelledby={headingId} className="py-section">
      <Container>
        {copy.eyebrow && (
          <p className="text-sm font-medium text-muted">{copy.eyebrow}</p>
        )}
        <Heading id={headingId} className="text-3xl font-semibold tracking-tight">
          {copy.title}
        </Heading>
        {copy.intro && <p className="mt-4 max-w-prose text-muted">{copy.intro}</p>}
        {children}
      </Container>
    </section>
  );
}
