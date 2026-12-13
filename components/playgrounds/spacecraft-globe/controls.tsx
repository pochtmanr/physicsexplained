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
import { DEFAULT_RATE, MAX_RATE, MIN_RATE, type SpacecraftState } from "./schema";

interface Props {
  state: SpacecraftState;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onChangeRate: (rate: number) => void;
  onChangeTrueScale: (trueScale: boolean) => void;
}

/** The globe's dock: same kit and layout as the orbital-mechanics dock. */
export function Controls({
  state,
  isPlaying,
  onTogglePlay,
  onReset,
  onChangeRate,
  onChangeTrueScale,
}: Props) {
  const t = useTranslations("play.spacecraft");
  const tControls = useTranslations("play.controls");
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale), [locale]);
  const rateId = useId();

  const rateText = `×${nf.format(state.rate)}`;

  return (
    <PanelDock
      label={tControls("toolbar")}
      moreLabel={tControls("moreControls")}
      lessLabel={tControls("lessControls")}
      primary={
        <Transport
          playing={isPlaying}
          onToggle={onTogglePlay}
          onReset={onReset}
          playLabel={tControls("play")}
          pauseLabel={tControls("pause")}
          resetLabel={tControls("reset")}
        />
      }
    >
      <PanelGroup
        label={t("timeRate")}
        htmlFor={rateId}
        value={
          <PanelValueButton
            label={t("rateReset", { rate: nf.format(DEFAULT_RATE) })}
            onClick={() => onChangeRate(DEFAULT_RATE)}
          >
            {rateText}
          </PanelValueButton>
        }
      >
        <PanelSlider
          id={rateId}
          label={t("timeRate")}
          value={state.rate}
          min={MIN_RATE}
          max={MAX_RATE}
          step={60}
          valueText={rateText}
          onChange={onChangeRate}
        />
      </PanelGroup>

      <PanelGroup>
        <PanelSwitch label={t("trueScale")} checked={state.trueScale} onChange={onChangeTrueScale} />
      </PanelGroup>
    </PanelDock>
  );
}
