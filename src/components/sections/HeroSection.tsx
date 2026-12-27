import { MicroLabel } from "@/components/shared/MicroLabel";
import type { HeroContent } from "@/types/portfolio";
import { HeroComposition } from "./HeroComposition";

interface HeroSectionProps {
  hero: HeroContent;
}

/**
 * Hero: editorial caption strip, layered name + portrait composition,
 * and the personal headline set in an asymmetric column.
 */
export function HeroSection({ hero }: HeroSectionProps) {
  return (
    <section id="home" aria-labelledby="hero-title">
      <div className="container-page pt-10 pb-16 md:pt-12">
        <div className="flex  flex-wrap items-start justify-between gap-x-10 gap-y-6 border-b border-rule pb-6 px-4">
          <p className="label text-muted max-w-xs">{hero.professionalTitle}</p>
          <div className="flex flex-wrap gap-x-10 gap-y-5">
            {hero.microcopy.map((item) => (
              <MicroLabel key={item.label} label={item.label} value={item.value} />
            ))}
          </div>
        </div>

        <HeroComposition hero={hero} />

        <div className="mt-12 grid gap-x-10 gap-y-6 border-t border-rule pt-8 md:grid-cols-12">
          <p className="body-lg reveal reveal-2 md:col-span-6 md:col-start-7 px-4">
            {hero.headline}
          </p>
        </div>
      </div>
    </section>
  );
}
