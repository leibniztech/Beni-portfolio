import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export function Skills() {
  return (
    <Section id="skills">
      <ul className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {site.skills.map((group) => (
          <Card key={group.category}>
            <h3 className="text-xl font-bold tracking-tight">{group.category}</h3>
            <ul className="mt-4 divide-y divide-border">
              {group.items.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center justify-between gap-4 py-3 font-medium"
                >
                  <span>{skill.name}</span>
                  <span className="rounded-full border-2 border-foreground bg-(--tone) px-2.5 py-0.5 text-xs font-semibold">{skill.level}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
