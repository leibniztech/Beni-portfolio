import Image from "next/image";
import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { PlaceholderBox } from "@/components/ui/PlaceholderBox";
import { TextLink } from "@/components/ui/TextLink";
import { isPlaceholder } from "@/lib/content";

/* One entrance for the whole hero: blocks rise 80ms apart, done in under a second. */
const rise = "motion-safe:animate-rise";

/** Splits the title around its emphasis word so that word can be styled. */
function splitTitle(title: string, emphasis?: string): [string, string, string] {
  const at = emphasis ? title.lastIndexOf(emphasis) : -1;
  if (!emphasis || at < 0) return [title, "", ""];
  return [title.slice(0, at), emphasis, title.slice(at + emphasis.length)];
}

export function Hero() {
  const { profile, labels } = site;
  const [before, emphasis, after] = splitTitle(
    site.sections.hero.title,
    site.sections.hero.emphasis,
  );

  return (
    <section id="hero" aria-labelledby="hero-heading" className="mb-16 bg-surface pt-16 pb-10 md:pt-24 md:pb-0">
      <Container className="grid items-end gap-14 md:grid-cols-[1.3fr_1fr] lg:gap-20">
        <div className="md:pb-10">
          <h1
            id="hero-heading"
            className={`font-display text-5xl leading-[1.02] font-normal tracking-[-0.025em] sm:text-6xl lg:text-[5.5rem] ${rise}`}
          >
            {before}
            {emphasis && <em className="text-accent">{emphasis}</em>}
            {after}
          </h1>
          <p className={`mt-8 text-lg font-medium ${rise} [animation-delay:80ms]`}>
            {profile.headline}
          </p>
          <p className={`mt-3 max-w-prose text-muted ${rise} [animation-delay:80ms]`}>
            {profile.introduction}
          </p>
          <div className={`mt-10 flex flex-wrap gap-3 ${rise} [animation-delay:160ms]`}>
            <TextLink href="#projects" variant="primary">
              {labels.hero.projectsCta}
            </TextLink>
            <TextLink href="#about" variant="secondary">
              {labels.hero.introCta}
            </TextLink>
          </div>
        </div>

        {/* The arch is this style's signature; a terracotta outline echoes it behind the photo. */}
        <div className={`relative mx-auto w-60 sm:w-72 md:mx-0 md:w-full ${rise} [animation-delay:120ms]`}>
          <div
            aria-hidden="true"
            className="absolute inset-0 -translate-x-4 -translate-y-4 rounded-t-[50%_40%] rounded-b-2xl border border-accent"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[50%_40%] rounded-b-2xl bg-card">
            {isPlaceholder(profile.photo.src) ? (
              <PlaceholderBox label={profile.photo.src} className="size-full" />
            ) : (
              <Image
                src={profile.photo.src}
                alt={profile.photo.alt}
                fill
                priority
                sizes="(min-width: 1024px) 28rem, (min-width: 768px) 40vw, 18rem"
                className="object-cover"
              />
            )}
          </div>
        </div>
      </Container>

      {/*
        From md up, the focus band straddles the hero's bottom edge: translate-y-1/2
        moves it down half its height without changing layout, and the section's
        mb-16 leaves room for the half that hangs below. On phones the band is two
        rows tall, so it stays inside the hero. The 1px gap shows through as the
        dividing lines.
      */}
      <Container className="relative z-10 mt-10 md:mt-16 md:translate-y-1/2">
        <ul
          aria-label={labels.hero.focusLabel}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-background/20 md:grid-cols-4"
        >
          {profile.focusAreas.map((area) => (
            <li
              key={area}
              className="bg-foreground px-6 py-7 font-display text-xl text-background sm:px-8 sm:text-2xl"
            >
              {area}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
