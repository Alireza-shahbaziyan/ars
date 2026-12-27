import type { ReactNode } from "react";

interface SocialLinkProps {
  href: string;
  label: string;
  children: ReactNode;
}

/** External profile link with an accessible label and hover underline. */
export function SocialLink({ href, label, children }: SocialLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="link-underline inline-flex items-baseline gap-2"
    >
      <span>{children}</span>
      <span aria-hidden className="text-faint">
        ↗
      </span>
    </a>
  );
}
