import type { ProjectData } from "@/types/portfolio";

export type ProjectVisualVariant = 0 | 1 | 2;

interface ProjectVisualProps {
  item: ProjectData;
  variant: ProjectVisualVariant;
}

/** Per-project composition: grid density, wordmark alignment, corner placement. */
const variants = [
  {
    cols: 4,
    rows: 3,
    grid: "grid-cols-4 grid-rows-3",
    wordmark: "items-center text-center",
    numeral: "start-0 top-0",
    meta: "bottom-0 end-0",
  },
  {
    cols: 3,
    rows: 2,
    grid: "grid-cols-3 grid-rows-2",
    wordmark: "items-end text-end",
    numeral: "end-0 top-0",
    meta: "bottom-0 start-0",
  },
  {
    cols: 5,
    rows: 4,
    grid: "grid-cols-5 grid-rows-4",
    wordmark: "items-start text-start",
    numeral: "start-0 bottom-0",
    meta: "top-0 end-0",
  },
] as const;

/**
 * CSS-based editorial visual for a project — no stock photography.
 * Monochrome composition built from grid rules and display typography.
 * All content sits inside a uniform padding box (`p-6 md:p-8`).
 */
export function ProjectVisual({ item, variant }: ProjectVisualProps) {
  const composition = variants[variant];

  return (
    <div className="relative aspect-4/3 w-full overflow-hidden border border-rule bg-surface md:aspect-16/10">
      {/* structural grid — full-bleed decoration */}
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

      {/* padded content box — equal inset on all four sides */}
      <div className="absolute inset-0 p-6 md:p-8">
        <div className="relative h-full w-full">
          <span
            aria-hidden
            className={`display absolute ${composition.numeral} text-[clamp(4.5rem,12vw,10rem)] leading-none text-transparent [-webkit-text-stroke:1px_var(--color-rule)]`}
          >
            {item.index}
          </span>

          <div
            className={`absolute inset-0 flex flex-col justify-center gap-3 ${composition.wordmark}`}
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
      </div>
    </div>
  );
}
