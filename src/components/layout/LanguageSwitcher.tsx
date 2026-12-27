"use client";

import type { MouseEvent } from "react";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { localeRoutes } from "@/config/site";
import type { LanguageStrings, Locale } from "@/types/portfolio";

const locales: readonly Locale[] = ["fa", "en"];

interface LanguageSwitcherProps {
  locale: Locale;
  strings: LanguageStrings;
}

/**
 * Language dropdown built on native <details>/<summary>: keyboard
 * accessible and functional without JavaScript. Client behaviour only
 * adds outside-click closing and keeps the current section hash.
 */
export function LanguageSwitcher({ locale, strings }: LanguageSwitcherProps) {
  const detailsRef = useRef<HTMLDetailsElement>(null);
  const router = useRouter();

  useEffect(() => {
    const details = detailsRef.current;
    if (!details) return;
    const onPointerDown = (event: PointerEvent) => {
      if (details.open && !details.contains(event.target as Node)) {
        details.open = false;
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && details.open) {
        details.open = false;
        details.querySelector("summary")?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function onOptionClick(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    const hash = window.location.hash;
    if (!hash) return;
    event.preventDefault();
    if (detailsRef.current) detailsRef.current.open = false;
    router.push(`${localeRoutes[target]}${hash}`);
  }

  return (
    <details ref={detailsRef} className="group relative">
      <summary
        aria-label={`${strings.label} — ${strings[locale]}`}
        className="label flex cursor-pointer list-none items-center gap-2 border border-rule px-4 py-2.5 transition-colors hover:border-accent [&::-webkit-details-marker]:hidden"
      >
        <span>{strings[locale]}</span>
        <svg
          aria-hidden
          viewBox="0 0 8 5"
          className="h-[5px] w-[8px] transition-transform group-open:rotate-180"
        >
          <path d="M0 0l4 5 4-5z" fill="currentColor" />
        </svg>
      </summary>

      <ul className="absolute end-0 top-full z-50 mt-1 min-w-full border border-rule bg-surface p-1.5 text-on-surface">
        {locales.map((option) => (
          <li key={option}>
            <a
              href={localeRoutes[option]}
              onClick={(event) => onOptionClick(event, option)}
              aria-current={option === locale ? "true" : undefined}
              className="label flex items-center gap-2 whitespace-nowrap px-4 py-2.5 transition-colors hover:bg-on-surface hover:text-surface"
            >
              <span aria-hidden className={option === locale ? "opacity-100" : "opacity-0"}>
                ●
              </span>
              {strings[option]}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
