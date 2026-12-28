
import type { HeroContent } from "@/types/portfolio";

interface HeroCompositionProps {
  hero: HeroContent;
}

/**
 * Oversized layered typography composition.
 */
export function HeroComposition({ hero }: HeroCompositionProps) {
  return (
    <div className="relative mt-10 grid md:mt-14">
      <h1
        id="hero-title"
        className="display display-hero row-start-1 col-start-1 self-center uppercase"
      >
        <span className="relative z-20 block text-accent">
          {hero.nameFirst}
        </span>
        <span className="relative z-20 block ">
          {hero.nameLast}
        </span>
      </h1>
    </div>
  );
}
