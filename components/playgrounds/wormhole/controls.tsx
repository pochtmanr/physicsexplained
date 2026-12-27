"use client";
import { useId } from "react";
import { useLocale, useTranslations } from "next-intl";
import { BookOpen, EyeOff, Pause, Play, RotateCcw } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelDock, PanelGroup, PanelSlider } from "@/components/playgrounds/_panel";
import { placeEnd, stopAt, type Stop } from "./explore";
import type { WormholeState } from "./schema";
import { Stops } from "./stops";
import styles from "./wormhole.module.css";

/** The dock while exploring: the three places to fly to, and where you are. */
export function Controls({
  state,
  running,
  onRun,
  onFly,
  onStory,
  onReset,
  onChange,
  onClean,
}: {
  state: WormholeState;
  running: boolean;
  onRun: () => void;
  onFly: (stop: Stop) => void;
  onStory: () => void;
  onReset: () => void;
  onChange: (next: Partial<WormholeState>) => void;
  onClean: () => void;
}) {
  const t = useTranslations("play.wormhole");
  const tControls = useTranslations("play.controls");
  const nf = new Intl.NumberFormat(useLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const placeId = useId();
  const end = placeEnd(state);
  // The slider runs from our side to the other, the way the trip goes.
  const place = Math.min(end, Math.max(-end, state.l));
  const side = t(`stops.${stopAt(state)}`);
  const run = t("flyThrough");
  return (
    <PanelDock
      label={tControls("toolbar")}
      moreLabel={tControls("moreControls")}
      lessLabel={tControls("lessControls")}
      primary={
        <>
          <Button variant="primary" size="icon" onClick={onRun} aria-label={running ? tControls("pause") : run} title={running ? tControls("pause") : run}>
            {running ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" className="ms-0.5" />}
          </Button>
          <Stops state={state} onFly={onFly} />
        </>
      }
    >
      <PanelGroup label={t("place")} htmlFor={placeId} value={`${nf.format(Math.abs(place))} ρ · ${side}`}>
        <PanelSlider
          id={placeId} label={t("place")} valueText={`${nf.format(Math.abs(place))}, ${side}`} value={-place} min={-end} max={end} step={0.05}
          onChange={(v) => onChange({ l: -v })}
        />
      </PanelGroup>
      <PanelGroup className={styles.dockButtons}>
        <Button variant="ghost" size="icon" onClick={onReset} aria-label={tControls("reset")} title={tControls("reset")}>
          <RotateCcw size={15} aria-hidden="true" />
        </Button>
        <Button variant="ghost" size="icon" onClick={onClean} aria-label={t("hideControls")} title={t("hideControls")}>
          <EyeOff size={15} aria-hidden="true" />
        </Button>
        <Button variant="ghost" size="sm" onClick={onStory}>
          <BookOpen size={14} aria-hidden="true" />
          {t("story.label")}
        </Button>
      </PanelGroup>
    </PanelDock>
  );
}
