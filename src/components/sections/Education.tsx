import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { formatRange } from "@/lib/content";

export function Education() {
  const { education, labels } = site;

  return (
    <Section id="education">
      <ul className="mt-12 divide-y-2 divide-foreground/10 border-y-2 border-foreground">
        {education.map((item) => (
          <li
            key={`${item.school}-${item.program}`}
            className="reveal grid gap-3 py-7 md:grid-cols-[13rem_1fr] md:gap-8"
          >
            <p className="self-start rounded-full border-2 border-foreground bg-(--tone) px-2.5 py-0.5 text-xs font-semibold font-mono">
              {formatRange(item.start, item.end, labels.present)}
            </p>
            <div>
              <h3 className="text-xl font-bold tracking-tight">{item.school}</h3>
              <p className="text-muted">
                {item.degree} · {item.program}
              </p>
              {item.highlights.length > 0 && (
                <ul className="mt-3 list-disc space-y-1 pl-5 text-muted marker:text-(--tone)">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
