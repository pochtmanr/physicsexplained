"use client";
import { useTranslations } from "next-intl";
import { STOPS, stopAt, type Stop } from "./explore";
import type { WormholeState } from "./schema";
import styles from "./wormhole.module.css";

/** Our side, the throat and the other side: press one to fly there. */
export function Stops({ state, onFly }: { state: WormholeState; onFly: (stop: Stop) => void }) {
  const t = useTranslations("play.wormhole");
  const at = stopAt(state);
  return (
    <div className={styles.stops} role="group" aria-label={t("flyTo")}>
      {STOPS.map((stop) => (
        <button key={stop} type="button" className={styles.stop} data-stop={stop} aria-current={stop === at ? "location" : undefined} onClick={() => onFly(stop)}>
          <span aria-hidden="true" />
          {t(`stops.${stop}`)}
        </button>
      ))}
    </div>
  );
}
