import Image from "next/image";
import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { TextLink } from "@/components/ui/TextLink";
import { formatMonth, isPlaceholder } from "@/lib/content";

export function Certifications() {
  const { certifications, labels } = site;

  return (
    <Section id="certifications">
      <ul className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert) => (
          <Card key={`${cert.name}-${cert.issuer}`} className="flex gap-4">
            {cert.badge && !isPlaceholder(cert.badge.src) && (
              <Image
                src={cert.badge.src}
                alt={cert.badge.alt}
                width={48}
                height={48}
                className="size-12 shrink-0 object-contain"
              />
            )}
            <div className="min-w-0">
              <h3 className="text-lg font-bold tracking-tight">{cert.name}</h3>
              <p className="text-muted">{cert.issuer}</p>
              <dl className="mt-3 space-y-1 text-sm text-muted">
                <div className="flex gap-2">
                  <dt className="font-semibold text-foreground">{labels.certifications.earned}</dt>
                  <dd>{formatMonth(cert.earned)}</dd>
                </div>
                {cert.expires && (
                  <div className="flex gap-2">
                    <dt className="font-semibold text-foreground">{labels.certifications.expires}</dt>
                    <dd>{formatMonth(cert.expires)}</dd>
                  </div>
                )}
              </dl>
              {cert.credentialUrl && (
                <TextLink
                  href={cert.credentialUrl}
                  className="mt-2 text-sm"
                >
                  {labels.certifications.credential}
                </TextLink>
              )}
            </div>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
