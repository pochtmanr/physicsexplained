"use client";
import { useTranslations } from "next-intl";
import { ArrowLeft, RotateCcw } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import type { Stop } from "./explore";
import styles from "./wormhole.module.css";

/** Says where the traveller is when that is easy to lose, with the way back. */
export function WhereNote({ stop, away, bridge, onTurn, onHome }: { stop: Stop; away: boolean; bridge: boolean; onTurn: () => void; onHome: () => void }) {
  const t = useTranslations("play.wormhole.where");
  const text = stop === "other" ? t(away ? "otherAway" : "other") : stop === "throat" ? t("throat") : away ? t("oursAway") : null;
  return (
    <div className={styles.note} role="status">
      {text ? (
        <div className={styles.noteCard} data-side={stop}>
          <p>{text}</p>
          <div className={styles.noteButtons}>
            {away ? (
              <Button variant="secondary" size="sm" onClick={onTurn}>
                <RotateCcw size={14} aria-hidden="true" />
                {t("turn")}
              </Button>
            ) : null}
            {stop === "ours" || bridge ? null : (
              <Button variant="primary" size="sm" onClick={onHome}>
                <ArrowLeft size={14} aria-hidden="true" className="rtl:-scale-x-100" />
                {t("home")}
              </Button>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
