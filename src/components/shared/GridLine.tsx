interface GridLineProps {
  /** Vertical rules instead of the default horizontal hairline. */
  vertical?: boolean;
}

/** Thin light-gray grid rule — the base unit of the page grid. */
export function GridLine({ vertical = false }: GridLineProps) {
  return vertical ? (
    <span aria-hidden className="block h-full w-px bg-rule" />
  ) : (
    <hr className="hairline" />
  );
}
