import { site } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <Container className="flex h-header items-center justify-between gap-6">
        <a href="#hero" className="font-semibold tracking-tight">
          {site.profile.fullName}
        </a>

        <nav aria-label={site.navLabels.primary} className="hidden lg:block">
          <ul className="flex items-center gap-6 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <MobileMenu items={site.nav} labels={site.navLabels} />
      </Container>
    </header>
  );
}
