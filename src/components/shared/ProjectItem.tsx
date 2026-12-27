import type { ProjectData } from "@/types/portfolio";
import { ProjectVisual, type ProjectVisualVariant } from "./ProjectVisual";

interface ProjectItemProps {
  item: ProjectData;
  variant: ProjectVisualVariant;
  ctaLabel: string;
}

/** Selected-work entry: large CSS visual, summary and live-website CTA. */
export function ProjectItem({ item, variant, ctaLabel }: ProjectItemProps) {
  return (
    <article className="grid gap-x-10 gap-y-8 md:grid-cols-12">
      <div className="md:col-span-7">
        <ProjectVisual item={item} variant={variant} />
      </div>

      <div className="md:col-span-5">
        <p className="label text-faint">
          <span className="text-muted">{item.index}</span> — {item.category}
        </p>

        <h3 className="display display-sub mt-3">
          <a
            href={item.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline"
          >
            {item.title}
          </a>
        </h3>

        <div className="mt-5 space-y-4">
          {item.description.map((paragraph) => (
            <p key={paragraph} className="body-lg">
              {paragraph}
            </p>
          ))}
        </div>

        {item.technologies.length > 0 ? (
          <ul className="mt-8 flex flex-wrap gap-2">
            {item.technologies.map((technology) => (
              <li key={technology} className="label bg-surface px-3 py-1.5 text-on-surface">
                {technology}
              </li>
            ))}
          </ul>
        ) : null}

        <a
          href={item.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="label mt-8 inline-flex items-center gap-2 bg-accent px-6 py-3 text-paper transition-colors hover:bg-ink"
        >
          {ctaLabel}
          <span aria-hidden>↗</span>
        </a>
      </div>
    </article>
  );
}
