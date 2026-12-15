import clsx from "clsx";

export interface FigureLabelProps {
  section?: string;
  figure: string;
  className?: string;
}

export function FigureLabel({ section, figure, className }: FigureLabelProps) {
  return (
    <div
      className={clsx(
        "ui-eyebrow text-xs text-[var(--color-fg-3)]",
        className,
      )}
    >
      {section ? `§ ${section} · ${figure}` : figure}
    </div>
  );
}
