import type { ExpertiseContent } from "@/types/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionShell } from "@/components/shared/SectionShell";

interface ExpertiseSectionProps {
  content: ExpertiseContent;
  kicker: string;
}

/** Numbered expertise grid — structured rows, not conventional cards. */
export function ExpertiseSection({ content, kicker }: ExpertiseSectionProps) {
  return (
    <SectionShell id="expertise" labelledBy="expertise-title">
      <SectionHeading
        id="expertise-title"
        kicker={kicker}
        title={content.heading}
        description={content.description}
      />

      <ul className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2 xl:grid-cols-4">
        {content.items.map((item) => (
          <li
            key={item.index}
            className="border-t border-rule pt-5 xl:border-t-0 xl:border-s xl:ps-6 px-4"
          >
            <p className="label text-faint">{item.index}</p>
            <h3 className="display display-sub mt-3">{item.title}</h3>
            <p className="mt-3 text-sm md:text-base">{item.description}</p>
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
