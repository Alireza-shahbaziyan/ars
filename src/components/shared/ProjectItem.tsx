import type { ProjectData } from "@/types/portfolio";
import { ProjectVisual } from "./ProjectVisual";

interface ProjectItemProps {
  item: ProjectData;
}

/** Selected-work entry: large CSS visual plus concise editorial summary. */
export function ProjectItem({ item }: ProjectItemProps) {
  return (
    <article className="grid gap-x-10 gap-y-8 md:grid-cols-12">
      <div className="md:col-span-7">
        <ProjectVisual item={item} />
      </div>
      <div className="md:col-span-5">
        <p className="label text-faint">
          <span className="text-muted">{item.index}</span> — {item.subtitle}
        </p>
        <h3 className="display display-sub mt-3">{item.title}</h3>
        <p className="body-lg mt-5">{item.description}</p>

        <ul className="mt-6 space-y-2.5">
          {item.responsibilities.map((responsibility) => (
            <li key={responsibility} className="flex gap-3">
              <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-rule-strong" />
              <span>{responsibility}</span>
            </li>
          ))}
        </ul>

        <ul className="mt-8 flex flex-wrap gap-2">
          {item.technologies.map((technology) => (
            <li key={technology} className="label bg-surface px-3 py-1.5 text-on-surface">
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
