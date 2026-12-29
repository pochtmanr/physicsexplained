import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "@/components/ui/icons";
import styles from "./physics-ask-card.module.css";
import surface from "./surface.module.css";

interface PhysicsAskCardProps {
  href: string;
  title: string;
  body: string;
  children: ReactNode;
}

export function PhysicsAskCard({ href, title, body, children }: PhysicsAskCardProps) {
  return (
    <Link href={href} className={`nav-link ${surface.card} ${styles.card}`}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h3 className={styles.title}>
            {title}
            <ArrowRight aria-hidden="true" size={20} className="shrink-0 rtl:-scale-x-100" />
          </h3>
          <p className={styles.copy}>{body}</p>
        </div>
        <div aria-hidden="true" dir="ltr" className={styles.art}>
          {children}
        </div>
      </div>
    </Link>
  );
}
