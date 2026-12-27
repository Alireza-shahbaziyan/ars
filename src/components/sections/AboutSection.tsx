import type { AboutContent } from "@/types/portfolio";
import { SectionShell } from "@/components/shared/SectionShell";

interface AboutSectionProps {
  content: AboutContent;
  kicker: string;
}

/** Editorial about section: asymmetric columns and a large pull quote. */
export function AboutSection({ content, kicker }: AboutSectionProps) {
  return (
    <SectionShell id="about" labelledBy="about-title">
      <div className="grid gap-x-10 gap-y-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="label text-muted">{kicker}</p>
          <h2 id="about-title" className="display display-title mt-4">
            {content.heading}
          </h2>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {content.paragraphs.map((paragraph, position) => (
            <p key={paragraph} className={position === 0 ? "body-lg" : "body-lg mt-6"}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>

      <figure className="mt-16 border-t border-rule pt-10">
        <blockquote className="display display-sub max-w-4xl">
          {content.pullQuote}
        </blockquote>
      </figure>
    </SectionShell>
  );
}
