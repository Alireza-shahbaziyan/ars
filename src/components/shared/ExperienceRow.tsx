import type { ExperienceColumns, ExperienceItem } from "@/types/portfolio";

interface ExperienceRowProps {
  item: ExperienceItem;
  columns: ExperienceColumns;
}

/** One experience entry in the editorial table: company, period, position, contributions. */
export function ExperienceRow({ item, columns }: ExperienceRowProps) {
  return (
    <article className="grid gap-x-10 gap-y-6 border-t border-rule py-10 lg:grid-cols-12">
      <header className="lg:col-span-2">
        <h3 className="display display-sub">{item.company}</h3>
      </header>

      <div className="lg:col-span-2">
        <p className="label text-faint lg:hidden">{columns.period}</p>
        <p className="mt-1">{item.period}</p>
      </div>

      <div className="lg:col-span-3">
        <p className="label text-faint lg:hidden">{columns.position}</p>
        <p className="mt-1">{item.position}</p>
      </div>

      <div className="lg:col-span-5">
        <p className="label text-faint lg:hidden">{columns.contributions}</p>
        <ul className="mt-1 space-y-2.5">
          {item.contributions.map((contribution) => (
            <li key={contribution} className="flex gap-3 px-4">
              <span aria-hidden className="mt-3 h-px w-4 shrink-0 bg-rule-strong" />
              <span>{contribution}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
