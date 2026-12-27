import type { ProjectData } from "@/types/portfolio";

interface ProjectVisualProps {
  item: ProjectData;
}

/**
 * CSS-based editorial visual for a project — no stock photography.
 * Monochrome composition built from grid rules and display typography.
 */
export function ProjectVisual({ item }: ProjectVisualProps) {
  return (
    <div className="relative aspect-4/3 w-full overflow-hidden border border-rule bg-surface md:aspect-16/10">
      {/* structural grid */}
      <div aria-hidden className="absolute inset-0 grid grid-cols-4">
        {[0, 1, 2, 3].map((column) => (
          <div key={column} className="border-e border-on-surface/20 last:border-e-0" />
        ))}
      </div>
      <div aria-hidden className="absolute inset-0 grid grid-rows-3">
        {[0, 1, 2].map((row) => (
          <div key={row} className="border-b border-on-surface/20 last:border-b-0" />
        ))}
      </div>

      {/* oversized outlined numeral */}
      <span
        aria-hidden
        className="display absolute start-6 top-4 text-[clamp(5rem,14vw,11rem)] leading-none text-transparent [-webkit-text-stroke:1px_rgba(3,32,61,0.45)]"
      >
        {item.index}
      </span>

      {/* wordmark */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6">
        <p className="label text-on-surface/75">{item.visualLabel}</p>
        <p className="display text-[clamp(2.25rem,8vw,6.5rem)] font-extrabold uppercase text-on-surface">
          {item.title}
        </p>
      </div>

      <span className="label absolute bottom-4 end-6 text-on-surface/75">
        {item.technologies.join(" / ")}
      </span>
    </div>
  );
}
