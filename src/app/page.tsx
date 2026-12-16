import { Section } from "@/components/ui/Section";
import { SECTION_IDS } from "@/content/types";

/**
 * The single page. Each section is an empty shell with its anchor for now;
 * real section components replace these one at a time.
 */
export default function Home() {
  return (
    <main id="main">
      {SECTION_IDS.map((id) => (
        <Section key={id} id={id} />
      ))}
    </main>
  );
}
