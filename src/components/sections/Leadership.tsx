import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { PhotoStack } from "@/components/ui/PhotoStack";
import { formatRange } from "@/lib/content";

export function Leadership() {
  const { leadership, labels } = site;

  return (
    <Section id="leadership">
      <ul className="mt-12 grid gap-7 md:grid-cols-2">
        {leadership.map((item) => (
          <Card key={`${item.role}-${item.organization}`}>
            <PhotoStack
              photos={item.photos}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="mb-6"
            />
            <p className="font-mono text-sm text-muted">
              {formatRange(item.start, item.end, labels.present)}
            </p>
            <h3 className="mt-2 text-xl font-bold tracking-tight">{item.role}</h3>
            <p className="font-medium text-muted">{item.organization}</p>
            <p className="mt-3 text-muted">{item.description}</p>
            <div className="mt-5 rounded-xl bg-surface p-4">
              <p className="text-xs font-semibold tracking-wide text-muted uppercase">
                {labels.leadership.impact}
              </p>
              <ul className="mt-2 list-disc space-y-2 pl-5 font-medium marker:text-(--tone)">
                {item.impact.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
