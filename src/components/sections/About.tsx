import { site } from "@/content/site";
import { Section } from "@/components/ui/Section";
import { PlaceholderBox } from "@/components/ui/PlaceholderBox";
import { isPlaceholder } from "@/lib/content";

export function About() {
  const { profile, labels } = site;
  const video = profile.introVideo;

  return (
    <Section id="about">
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-4 text-lg leading-relaxed text-muted">
          {profile.about.map((paragraph) => (
            <p key={paragraph} className="max-w-prose">
              {paragraph}
            </p>
          ))}
        </div>

        <figure className="reveal overflow-hidden rounded-2xl border-2 border-foreground shadow-[6px_6px_0_var(--tone)]">
          {isPlaceholder(video.src) ? (
            <PlaceholderBox label={video.src} className="aspect-video w-full" />
          ) : (
            <video
              controls
              preload="metadata"
              poster={isPlaceholder(video.poster) ? undefined : video.poster}
              title={labels.about.videoTitle}
              className="aspect-video w-full bg-surface"
            >
              <source src={video.src} />
              {video.captions && (
                <track kind="captions" src={video.captions} srcLang="en" default />
              )}
              {labels.about.videoFallback}
            </video>
          )}
        </figure>
      </div>
    </Section>
  );
}
