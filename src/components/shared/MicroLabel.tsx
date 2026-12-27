interface MicroLabelProps {
  label: string;
  value: string;
}

/** Small editorial caption: tracked label above a plain value. */
export function MicroLabel({ label, value }: MicroLabelProps) {
  return (
    <div>
      <p className="label text-faint">{label}</p>
      <p className="mt-1 text-sm">{value}</p>
    </div>
  );
}
