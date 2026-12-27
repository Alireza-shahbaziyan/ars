import type { ProjectsContent } from "@/types/portfolio";
import { ProjectItem } from "@/components/shared/ProjectItem";
import type { ProjectVisualVariant } from "@/components/shared/ProjectVisual";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionShell } from "@/components/shared/SectionShell";

interface ProjectsSectionProps {
  content: ProjectsContent;
  kicker: string;
  ctaLabel: string;
}

/** Selected work: large visual blocks with live-website links. */
export function ProjectsSection({ content, kicker, ctaLabel }: ProjectsSectionProps) {
  return (
    <SectionShell id="work" labelledBy="work-title">
      <SectionHeading
        id="work-title"
        kicker={kicker}
        title={content.heading}
        description={content.description}
      />

      <div className="mt-14 space-y-20">
        {content.items.map((item, position) => (
          <ProjectItem
            key={item.liveUrl}
            item={item}
            variant={(position % 3) as ProjectVisualVariant}
            ctaLabel={ctaLabel}
          />
        ))}
      </div>
    </SectionShell>
  );
}
