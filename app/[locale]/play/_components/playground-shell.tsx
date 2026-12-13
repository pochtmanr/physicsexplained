interface Props {
  /** Localized title, for the page heading. */
  title: string;
  /** The playground component itself */
  children: React.ReactNode;
}

/**
 * Frames a playground: the scene fills the container and its side card
 * (components/playgrounds/_panel/playground-side) owns the visible title and
 * navigation. `--panel-top` tells the panel kit where that card starts.
 */
export function PlaygroundShell({ title, children }: Props) {
  return (
    <div className="absolute inset-0 [--panel-top:1rem] md:[--panel-top:1.25rem]">
      <h1 className="sr-only">{title}</h1>
      {children}
    </div>
  );
}
