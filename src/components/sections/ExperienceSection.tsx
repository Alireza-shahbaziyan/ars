import type { ExperienceColumns, ExperienceContent } from "@/types/portfolio";
import { ExperienceRow } from "@/components/shared/ExperienceRow";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionShell } from "@/components/shared/SectionShell";

interface ExperienceSectionProps {
  content: ExperienceContent;
  kicker: string;
  columns: ExperienceColumns;
}

/** Editorial experience table with a thin-ruled column header. */
export function ExperienceSection({ content, kicker, columns }: ExperienceSectionProps) {
  return (
    <SectionShell id="experience" labelledBy="experience-title">
      <SectionHeading
        id="experience-title"
        kicker={kicker}
        title={content.heading}
        description={content.description}
      />

      <div className="mt-14">
        <div className="hidden gap-x-10 pb-3 lg:grid lg:grid-cols-12">
          <p className="label text-faint lg:col-span-2">{columns.company}</p>
          <p className="label text-faint lg:col-span-2">{columns.period}</p>
          <p className="label text-faint lg:col-span-3">{columns.position}</p>
          <p className="label text-faint lg:col-span-5">{columns.contributions}</p>
        </div>
        {content.items.map((item) => (
          <ExperienceRow key={item.company} item={item} columns={columns} />
        ))}
      </div>
    </SectionShell>
  );
}
