import type { ReactNode } from "react";
import { SPACECRAFT, type SpacecraftId } from "./spacecraft";
import styles from "./side-panel.module.css";

type FlagKind = "ussr" | "usa" | "russia" | "japan" | "eu";

const FLAG_TITLE: Record<FlagKind, string> = {
  ussr: "USSR",
  usa: "United States",
  russia: "Russia",
  japan: "Japan",
  eu: "European Union",
};

const FLAG_IMG_SRC: Partial<Record<FlagKind, string>> = {
  ussr: "/play/spacecraft/flags/ussr.svg",
  usa: "/play/spacecraft/flags/usa.png",
  eu: "/play/spacecraft/flags/eu.svg",
};

/** Circular flag avatar for the craft picker (replaces the glyph icon). */
export function CraftFlags({ id }: { id: SpacecraftId }) {
  const flag = SPACECRAFT[id].flag;
  if (typeof flag === "object") {
    return (
      <span className={styles.flagAvatarStack} title="International">
        {flag.stack.map((kind) => (
          <span key={kind} className={styles.flagAvatar}>
            <Flag kind={kind} />
          </span>
        ))}
      </span>
    );
  }
  return (
    <span className={styles.flagAvatar} title={FLAG_TITLE[flag]}>
      <Flag kind={flag} />
    </span>
  );
}

function Flag({ kind }: { kind: FlagKind }) {
  const src = FLAG_IMG_SRC[kind];
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- small local flag asset
      <img src={src} alt="" className={styles.flagImg} />
    );
  }
  if (kind === "russia") return <RussiaFlag />;
  return <JapanFlag />;
}

function FlagSvg({ children, ariaLabel }: { children: ReactNode; ariaLabel: string }) {
  return (
    <svg viewBox="0 0 24 16" className={styles.flagSvg} aria-label={ariaLabel} role="img">
      {children}
    </svg>
  );
}

function RussiaFlag() {
  return (
    <FlagSvg ariaLabel="Russia">
      <rect width="24" height="5.33" fill="#FFFFFF" />
      <rect y="5.33" width="24" height="5.34" fill="#0039A6" />
      <rect y="10.67" width="24" height="5.33" fill="#D52B1E" />
    </FlagSvg>
  );
}

function JapanFlag() {
  return (
    <FlagSvg ariaLabel="Japan">
      <rect width="24" height="16" fill="#FFFFFF" />
      <circle cx="12" cy="8" r="4.2" fill="#BC002D" />
    </FlagSvg>
  );
}
