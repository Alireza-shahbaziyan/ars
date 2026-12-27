import type { ProjectsContent } from "@/types/portfolio";
import { ProjectItem } from "@/components/shared/ProjectItem";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionShell } from "@/components/shared/SectionShell";

interface ProjectsSectionProps {
  content: ProjectsContent;
  kicker: string;
}

/** Selected work: large visual blocks with concise editorial summaries. */
export function ProjectsSection({ content, kicker }: ProjectsSectionProps) {
  return (
    <SectionShell id="work" labelledBy="work-title">
      <SectionHeading
        id="work-title"
        kicker={kicker}
        title={content.heading}
        description={content.description}
      />

      <div className="mt-14 space-y-20">
        {content.items.map((item) => (
          <ProjectItem key={item.index} item={item} />
        ))}
      </div>
    </SectionShell>
  );
}
