import type { EducationContent, SkillsContent } from "@/types/portfolio";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { SectionShell } from "@/components/shared/SectionShell";
import { SkillList } from "@/components/shared/SkillList";

interface SkillsSectionProps {
  education: EducationContent;
  skills: SkillsContent;
  kicker: string;
}

/** Compact education and technical skills layout. */
export function SkillsSection({ education, skills, kicker }: SkillsSectionProps) {
  return (
    <SectionShell id="skills" labelledBy="skills-title">
      <SectionHeading id="skills-title" kicker={kicker} title={skills.heading} />

      <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-12">
        <div className="md:col-span-4">
          <h3 className="label text-faint">{education.heading}</h3>
          {education.items.map((item) => (
            <div key={item.institution} className="mt-5 border-t border-rule pt-5">
              <p className="display display-sub">{item.institution}</p>
              <p className="mt-2">{item.field}</p>
              <p className="text-muted">{item.degree}</p>
              <p className="label text-faint mt-3">{item.period}</p>
            </div>
          ))}
        </div>

        <ul className="grid gap-x-10 md:col-span-8 md:grid-cols-2">
          {skills.categories.map((category) => (
            <li key={category.title}>
              <SkillList category={category} />
            </li>
          ))}
        </ul>
      </div>
    </SectionShell>
  );
}
