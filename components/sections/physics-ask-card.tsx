import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowUpRight } from "@/components/ui/icons";
import styles from "./physics-ask-card.module.css";

type Variant = "default" | "inverted" | "accent";
type Tone = "ask" | "play" | "train";

interface PhysicsAskCardProps {
  href: string;
  title: string;
  body: string;
  variant?: Variant;
  tone?: Tone;
  background: ReactNode;
  /** When true, the body text gets a translucent backdrop so an underlying image can show through unfiltered. */
  imageBleed?: boolean;
  /** A button-styled label under the copy. Not a link of its own: the whole card is the link. */
  cta?: ReactNode;
  className?: string;
}

export function PhysicsAskCard({
  href,
  title,
  body,
  variant = "default",
  tone = "ask",
  background,
  imageBleed = false,
  cta,
  className,
}: PhysicsAskCardProps) {
  const variantClass =
    variant === "inverted"
      ? styles.inverted
      : variant === "accent"
        ? styles.accent
        : "";

  const toneClass =
    tone === "play" ? styles.tonePlay : tone === "train" ? styles.toneTrain : styles.toneAsk;

  const topRow = (
    <div className={styles.topRow}>
      <span aria-hidden="true" className={styles.arrow}>
        <ArrowUpRight size={18} className="rtl:-scale-x-100" />
      </span>
    </div>
  );
  const copy = (
    <div className={imageBleed ? styles.copyBlock : undefined}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.copy}>{body}</p>
      {cta ? <div className={styles.cta}>{cta}</div> : null}
    </div>
  );

  return (
    <Link
      href={href}
      className={[
        styles.card,
        variantClass,
        toneClass,
        imageBleed ? styles.imageBleed : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {background}
      <div className={styles.body}>
        {topRow}
        {copy}
      </div>
    </Link>
  );
}
