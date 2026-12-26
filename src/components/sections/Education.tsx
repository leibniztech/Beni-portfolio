import { site } from "@/content/site";
import { PhotoStack } from "@/components/ui/PhotoStack";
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
            className="grid gap-3 py-7 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-8 lg:grid-cols-[13rem_minmax(0,1fr)_24rem]"
          >
            <p className="self-start justify-self-start rounded-full border-2 border-foreground bg-(--tone) px-2.5 py-0.5 font-mono text-xs font-semibold">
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
            <PhotoStack
              photos={item.photos}
              sizes="(min-width: 1024px) 24rem, (min-width: 768px) 28rem, 100vw"
              className="mt-3 max-w-md md:col-start-2 lg:col-start-3 lg:mt-0 lg:max-w-none"
            />
          </li>
        ))}
      </ul>
    </Section>
  );
}
