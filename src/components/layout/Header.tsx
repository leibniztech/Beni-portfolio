import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <Container className="flex h-header items-center justify-between gap-6">
        <a href="#hero" className="font-display text-xl transition-colors duration-180 hover:text-accent">
          {site.profile.fullName}
        </a>

        <DesktopNav items={site.nav} label={site.navLabels.primary} />

        <MobileMenu items={site.nav} labels={site.navLabels} />
      </Container>
    </header>
  );
}
