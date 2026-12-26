import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";

export function Contact() {
  const { contact, labels } = site;

  return (
    <Section id="contact" variant="panel">
      <p className="mt-6 max-w-prose text-lg text-background/80">{contact.blurb}</p>
      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center">
        <TextLink href={`mailto:${contact.email}`} variant="primary" className="self-start">
          {labels.contact.emailCta}
        </TextLink>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {contact.links.map((link) => (
            <li key={link.label}>
              <TextLink href={link.href}>{link.label}</TextLink>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-6 font-mono text-sm break-all text-background/70">{contact.email}</p>
    </Section>
  );
}
