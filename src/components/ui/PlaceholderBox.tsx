type Props = {
  label: string;
  className?: string;
};

/** Stands in for a photo or video until the real file exists. The parent draws the frame. */
export function PlaceholderBox({ label, className = "" }: Props) {
  return (
    <div
      className={`flex items-center justify-center bg-card p-4 text-center font-mono text-sm text-muted ${className}`}
    >
      {label}
    </div>
  );
}
