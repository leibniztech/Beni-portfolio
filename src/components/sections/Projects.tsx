import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { ProjectGrid } from "./ProjectGrid";

export function Projects() {
  return (
    <Section id="projects">
      <ProjectGrid projects={site.projects} labels={site.labels.projects} />
    </Section>
  );
}
