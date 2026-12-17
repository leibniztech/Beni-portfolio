import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { TextLink } from "@/components/ui/TextLink";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col gap-4 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-display text-lg text-foreground">© {site.profile.fullName}</p>
          <p className="mt-1">{site.footer.note}</p>
        </div>
        <TextLink href="#hero" className="self-start sm:self-auto">
          {site.labels.backToTop}
        </TextLink>
      </Container>
    </footer>
  );
}
