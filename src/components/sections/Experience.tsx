import { site } from "@/content/site";
import type { ExperienceItem } from "@/content/types";
import { PhotoStack } from "@/components/ui/PhotoStack";
import { Section } from "@/components/ui/Section";
import { formatRange } from "@/lib/content";

const typeBadge: Record<ExperienceItem["type"], string> = {
  job: "bg-sage",
  volunteering: "bg-rose",
};

export function Experience() {
  const { experience, labels } = site;

  return (
    <Section id="experience">
      <ol className="mt-12 space-y-12 border-l-2 border-foreground pl-7 md:pl-10">
        {experience.map((item) => (
          <li key={`${item.role}-${item.organization}`} className="reveal relative">
            {/* Centered on the 2px line: padding + 1px half-line + 9px half-dot. */}
            <span
              aria-hidden="true"
              className="absolute top-1 -left-[calc(1.75rem+10px)] size-[18px] rounded-full border-2 border-foreground bg-(--tone) md:-left-[calc(2.5rem+10px)]"
            />
            <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
              <div>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <span className="font-mono text-muted">
                    {formatRange(item.start, item.end, labels.present)}
                  </span>
                  <span
                    className={`rounded-full border-2 border-foreground px-2.5 py-0.5 text-xs font-semibold ${typeBadge[item.type]}`}
                  >
                    {labels.experienceType[item.type]}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">{item.role}</h3>
                <p className="font-medium text-muted">{item.organization}</p>
                <p className="mt-3 max-w-prose leading-relaxed text-muted">{item.description}</p>
                {item.highlights && item.highlights.length > 0 && (
                  <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-(--tone)">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                )}
              </div>
              <PhotoStack
                photos={item.photos}
                sizes="(min-width: 1024px) 24rem, 100vw"
                className="max-w-md lg:max-w-none"
              />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
