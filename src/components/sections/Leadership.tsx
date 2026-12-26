import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { PhotoStack } from "@/components/ui/PhotoStack";
import { formatRange, isPlaceholder } from "@/lib/content";

export function Leadership() {
  const { leadership, labels } = site;

  return (
    <Section id="leadership">
      <ul className="mt-12 grid gap-7">
        {leadership.map((item) => (
          <Card key={`${item.role}-${item.organization}`}>
            <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_24rem] lg:gap-12">
              <div>
                {!isPlaceholder(item.start) && (
                  <p className="mb-2 font-mono text-sm text-muted">
                    {formatRange(item.start, item.end, labels.present)}
                  </p>
                )}
                <h3 className="text-xl font-bold tracking-tight">{item.role}</h3>
                <p className="font-medium text-muted">{item.organization}</p>
                <p className="mt-3 max-w-prose leading-relaxed text-muted">{item.description}</p>
                <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-(--tone)">
                  {item.impact.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <PhotoStack
                photos={item.photos}
                sizes="(min-width: 1024px) 24rem, 100vw"
                className="max-w-md lg:max-w-none"
              />
            </div>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
