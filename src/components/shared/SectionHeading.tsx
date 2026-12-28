interface SectionHeadingProps {
  /** Rendered as the heading id, referenced by `aria-labelledby`. */
  id: string;
  index?: string;
  kicker: string;
  title: string;
  description?: string;
}

/**
 * Editorial section heading: small-caps kicker in the narrow column,
 * oversized display title in the wide column.
 */
export function SectionHeading({
  id,
  index,
  kicker,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="grid gap-x-10 gap-y-6 md:grid-cols-12">
      <div className="md:col-span-3">
        <p className="label text-muted">
          {index ? <span className="text-faint">{index} — </span> : null}
          {kicker}
        </p>
      </div>
      <div className="md:col-span-9">
        <h2 id={id} className="display display-title ">
          {title}
        </h2>
        {description ? (
          <p className="body-lg text-muted mt-6 max-w-3xl">{description}</p>
        ) : null}
      </div>
    </div>
  );
}
