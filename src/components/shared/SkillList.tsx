import type { SkillCategory as SkillCategoryType } from "@/types/portfolio";

interface SkillListProps {
  category: SkillCategoryType;
}

/** Compact skill category: label followed by a clean text list. */
export function SkillList({ category }: SkillListProps) {
  return (
    <div className="border-t border-rule py-6">
      <h3 className="label text-faint">{category.title}</h3>
      <ul className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
        {category.skills.map((skill, position) => (
          <li key={skill} className="flex items-baseline gap-3">
            {position > 0 ? (
              <span aria-hidden className="text-faint">
                ·
              </span>
            ) : null}
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
