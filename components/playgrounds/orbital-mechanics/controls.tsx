"use client";
import { useId, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  PanelDock,
  PanelGroup,
  PanelSlider,
  PanelSwitch,
  PanelValueButton,
  Transport,
} from "@/components/playgrounds/_panel";
import type { OrbitalState } from "./schema";

interface Props {
  state: OrbitalState;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onChangeSpeed: (s: number) => void;
  onChangeTrails: (b: boolean) => void;
  onChangePlaceMass: (m: number) => void;
  onReset: () => void;
}

export function Controls({
  state,
  isPlaying,
  onTogglePlay,
  onChangeSpeed,
  onChangeTrails,
  onChangePlaceMass,
  onReset,
}: Props) {
  const t = useTranslations("play.controls");
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }), [locale]);
  const massId = useId();
  const speedId = useId();

  const speedText = `${nf.format(state.speed)}×`;

  return (
    <PanelDock
      label={t("toolbar")}
      moreLabel={t("moreControls")}
      lessLabel={t("lessControls")}
      primary={
        <Transport
          playing={isPlaying}
          onToggle={onTogglePlay}
          onReset={onReset}
          playLabel={t("play")}
          pauseLabel={t("pause")}
          resetLabel={t("reset")}
        />
      }
    >
      <PanelGroup label={t("mass")} htmlFor={massId} value={nf.format(state.placeMass)}>
        <PanelSlider
          id={massId}
          label={t("mass")}
          scale="log"
          value={state.placeMass}
          min={0.1}
          max={50}
          detents={[0.5, 1, 5, 20]}
          valueText={nf.format(state.placeMass)}
          onChange={onChangePlaceMass}
        />
      </PanelGroup>

      <PanelGroup
        label={t("speed")}
        htmlFor={speedId}
        value={
          <PanelValueButton label={t("speedReset")} onClick={() => onChangeSpeed(1)}>
            {speedText}
          </PanelValueButton>
        }
      >
        <PanelSlider
          id={speedId}
          label={t("speed")}
          scale="log"
          value={state.speed}
          min={0.1}
          max={10}
          detents={[0.25, 0.5, 1, 2, 4]}
          valueText={speedText}
          onChange={onChangeSpeed}
        />
      </PanelGroup>

      <PanelGroup>
        <PanelSwitch label={t("trails")} checked={state.trails} onChange={onChangeTrails} />
      </PanelGroup>
    </PanelDock>
  );
}
