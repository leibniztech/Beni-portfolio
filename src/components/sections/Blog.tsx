import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { TextLink } from "@/components/ui/TextLink";
import { formatMonth } from "@/lib/content";

export function Blog() {
  const { blog, labels } = site;

  return (
    <Section id="blog">
      <ul className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {blog.map((post) => (
          <Card key={post.slug} className="flex flex-col">
            <p className="font-mono text-sm text-muted">
              {formatMonth(post.date)}
              {post.readingMinutes > 0 &&
                ` · ${post.readingMinutes} ${labels.blog.minutesRead}`}
            </p>
            <h3 className="mt-2 text-xl font-bold tracking-tight">{post.title}</h3>
            <p className="mt-2 text-muted">{post.summary}</p>
            {post.tags.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <li key={tag} className="rounded-full border-2 border-foreground bg-(--tone) px-2.5 py-0.5 text-xs font-semibold">
                    {tag}
                  </li>
                ))}
              </ul>
            )}
            <TextLink
              href={post.href}
              className="mt-auto pt-4 text-sm"
            >
              {labels.blog.readPost}
            </TextLink>
          </Card>
        ))}
      </ul>
    </Section>
  );
}
