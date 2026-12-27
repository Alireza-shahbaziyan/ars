import type { ReactNode } from "react";

interface SectionShellProps {
  id: string;
  children: ReactNode;
  /** Id of the heading that names this section (for assistive tech). */
  labelledBy?: string;
  /** Hide the top separator when the section already follows a rule. */
  rule?: boolean;
}

/**
 * Consistent editorial section frame: full-width hairline separator,
 * shared page grid and vertical rhythm.
 */
export function SectionShell({
  id,
  children,
  labelledBy,
  rule = true,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={rule ? "border-t border-rule" : undefined}
    >
      <div className="container-page section-pad">{children}</div>
    </section>
  );
}
