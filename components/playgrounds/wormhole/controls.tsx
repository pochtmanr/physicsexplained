"use client";
import { useId } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Eye } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelDock, PanelGroup, PanelSlider, Transport } from "@/components/playgrounds/_panel";
import { BRIDGE_T, throatRadius } from "./bridge";
import { CAMERA_OUT } from "./physics";
import type { WormholeState } from "./schema";

/** The dock while exploring: fly through (or send light into the bridge), and where you are. */
export function Controls({
  state,
  running,
  onRun,
  onReset,
  onChange,
  onClean,
}: {
  state: WormholeState;
  running: boolean;
  onRun: () => void;
  onReset: () => void;
  onChange: (next: Partial<WormholeState>) => void;
  onClean: () => void;
}) {
  const t = useTranslations("play.wormhole");
  const tControls = useTranslations("play.controls");
  const nf = new Intl.NumberFormat(useLocale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const placeId = useId();
  const timeId = useId();
  const bridge = state.kind === "bridge";
  const end = CAMERA_OUT + (state.kind === "film" ? state.length / 2 : 0);
  // The slider runs from our side to the other, the way the trip goes.
  const place = Math.min(end, Math.max(bridge ? 0.5 : -end, state.l));
  const side = bridge || place > 0.05 ? t("ourSide") : place < -0.05 ? t("otherSide") : t("throat");
  const run = t(bridge ? "sendLight" : "flyThrough");
  return (
    <PanelDock
      label={tControls("toolbar")}
      moreLabel={tControls("moreControls")}
      lessLabel={tControls("lessControls")}
      primary={
        <Transport playing={running} onToggle={onRun} onReset={onReset} playLabel={run} pauseLabel={tControls("pause")} resetLabel={tControls("reset")}>
          <Button variant="ghost" size="icon" onClick={onClean} aria-label={t("clean.enter")} title={t("clean.enter")}>
            <Eye size={15} aria-hidden="true" />
          </Button>
        </Transport>
      }
    >
      <PanelGroup label={t("place")} htmlFor={placeId} value={`${nf.format(Math.abs(place))} ${bridge ? "rₛ" : "ρ"} · ${side}`}>
        <PanelSlider
          id={placeId} label={t("place")} valueText={`${nf.format(Math.abs(place))}, ${side}`} value={-place} min={-end} max={bridge ? -0.5 : end} step={0.05}
          onChange={(v) => onChange({ l: -v })}
        />
      </PanelGroup>
      {bridge ? (
        <PanelGroup label={t("bridgeTime")} htmlFor={timeId} value={state.time >= 1 ? t("shut") : `r = ${nf.format(throatRadius(state.time))} rₛ`}>
          <PanelSlider
            id={timeId} label={t("bridgeTime")} valueText={nf.format(state.time)} value={state.time} min={BRIDGE_T[0]} max={BRIDGE_T[1]} step={0.01}
            onChange={(time) => onChange({ time })}
          />
        </PanelGroup>
      ) : null}
    </PanelDock>
  );
}
