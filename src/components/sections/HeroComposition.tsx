import Image from "next/image";
import { siteConfig } from "@/config/site";
import type { HeroContent } from "@/types/portfolio";

interface HeroCompositionProps {
  hero: HeroContent;
}

/**
 * Layered hero composition: oversized name typography with the portrait
 * interleaved between the two name lines (first line behind the portrait,
 * second line in front of it).
 */
export function HeroComposition({ hero }: HeroCompositionProps) {
  return (
    <div className="relative mt-10 grid md:mt-14">
      <h1
        id="hero-title"
        className="display display-hero row-start-1 col-start-1 self-center uppercase"
      >
        <span className="blend-type relative z-20 block">{hero.nameFirst}</span>
        <span className="blend-type relative z-20 block">{hero.nameLast}</span>
      </h1>

      <div className="pointer-events-none relative z-10 row-start-1 col-start-1 flex items-center justify-center">
        <Image
          src={siteConfig.portrait.src}
          alt={hero.portraitAlt}
          width={siteConfig.portrait.width}
          height={siteConfig.portrait.height}
          priority
          sizes="(max-width: 768px) 62vw, 27rem"
          className="portrait reveal h-auto w-[min(62vw,27rem)]"
        />
      </div>
    </div>
  );
}
