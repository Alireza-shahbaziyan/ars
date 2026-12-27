interface ContactRowProps {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  /** Force LTR direction for values like phone numbers. */
  ltrValue?: boolean;
}

/** Contact line: tracked label, oversized value, optional link. */
export function ContactRow({ label, value, href, external, ltrValue }: ContactRowProps) {
  return (
    <div className="grid gap-x-10 gap-y-2 border-t border-rule py-7 md:grid-cols-12">
      <p className="label text-faint md:col-span-3">{label}</p>
      <div className="md:col-span-9">
        {href ? (
          <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="display display-sub link-underline break-words"
            dir={ltrValue ? "ltr" : undefined}
          >
            {value}
          </a>
        ) : (
          <p className="display display-sub break-words" dir={ltrValue ? "ltr" : undefined}>
            {value}
          </p>
        )}
      </div>
    </div>
  );
}
