import type { ProjectData } from "@/types/portfolio";

export type ProjectVisualVariant = 0 | 1 | 2;

interface ProjectVisualProps {
  item: ProjectData;
  variant: ProjectVisualVariant;
}

/** Per-project composition: grid density, wordmark alignment, numeral placement. */
const variants = [
  {
    cols: 4,
    rows: 3,
    grid: "grid-cols-4 grid-rows-3",
    wordmark: "items-center text-center",
    numeral: "start-6 top-4",
    meta: "bottom-4 end-6",
  },
  {
    cols: 3,
    rows: 2,
    grid: "grid-cols-3 grid-rows-2",
    wordmark: "items-end text-end",
    numeral: "end-6 top-4",
    meta: "bottom-4 start-6",
  },
  {
    cols: 5,
    rows: 4,
    grid: "grid-cols-5 grid-rows-4",
    wordmark: "items-start text-start",
    numeral: "start-6 bottom-4",
    meta: "top-4 end-6",
  },
] as const;

/**
 * CSS-based editorial visual for a project — no stock photography.
 * Monochrome composition built from grid rules and display typography.
 */
export function ProjectVisual({ item, variant }: ProjectVisualProps) {
  const composition = variants[variant];

  return (
    <div className="relative aspect-4/3 w-full overflow-hidden border border-rule bg-surface md:aspect-16/10">
      {/* structural grid */}
      <div aria-hidden className={`absolute inset-0 grid ${composition.grid}`}>
        {Array.from({ length: composition.cols * composition.rows }, (_, cell) => {
          const isLastColumn = (cell + 1) % composition.cols === 0;
          const isLastRow = cell >= composition.cols * (composition.rows - 1);
          return (
            <div
              key={cell}
              className={`border-rule ${isLastColumn ? "" : "border-e"} ${isLastRow ? "" : "border-b"}`}
            />
          );
        })}
      </div>

      {/* oversized outlined numeral */}
      <span
        aria-hidden
        className={`display absolute ${composition.numeral} text-[clamp(5rem,14vw,11rem)] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-rule)]`}
      >
        {item.index}
      </span>

      {/* wordmark */}
      <div
        className={`absolute inset-0 flex flex-col justify-center gap-3 px-6 ${composition.wordmark}`}
      >
        <p className="label text-muted">{item.category}</p>
        <p className="display text-[clamp(2.25rem,8vw,6.5rem)] font-extrabold uppercase text-on-surface">
          {item.title}
        </p>
      </div>

      {item.technologies.length > 0 ? (
        <span className={`label absolute ${composition.meta} text-muted`}>
          {item.technologies.join(" / ")}
        </span>
      ) : null}
    </div>
  );
}
