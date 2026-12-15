"use client";
import { useId, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Trash2 } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import {
  PanelDock,
  PanelGroup,
  PanelSegmented,
  PanelSlider,
  PanelSwitch,
  PanelValueButton,
  Transport,
} from "@/components/playgrounds/_panel";
import { DEFAULT_RATE, MAX_RATE, MIN_RATE, type BlackHoleState } from "./schema";

export type DragMode = "turn" | "throw";

interface Props {
  state: BlackHoleState;
  isPlaying: boolean;
  dragMode: DragMode;
  hasParticles: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onClear: () => void;
  onChangeDragMode: (mode: DragMode) => void;
  onChange: (next: Partial<BlackHoleState>) => void;
}

/** The black hole's dock: same kit and layout as the other playgrounds. */
export function Controls({
  state,
  isPlaying,
  dragMode,
  hasParticles,
  onTogglePlay,
  onReset,
  onClear,
  onChangeDragMode,
  onChange,
}: Props) {
  const t = useTranslations("play.black-hole");
  const tControls = useTranslations("play.controls");
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }), [locale]);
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
        >
          <Button
            variant="ghost"
            size="icon"
            onClick={onClear}
            disabled={!hasParticles}
            aria-label={t("clear")}
            title={t("clear")}
          >
            <Trash2 size={15} aria-hidden="true" />
          </Button>
        </Transport>
      }
    >
      <PanelGroup label={t("dragTo")}>
        <PanelSegmented<DragMode>
          label={t("dragTo")}
          value={dragMode}
          onChange={onChangeDragMode}
          options={[
            { value: "turn", label: t("dragTurn") },
            { value: "throw", label: t("dragThrow") },
          ]}
        />
      </PanelGroup>

      <PanelGroup
        label={t("timeRate")}
        htmlFor={rateId}
        value={
          <PanelValueButton
            label={t("rateReset", { rate: nf.format(DEFAULT_RATE) })}
            onClick={() => onChange({ rate: DEFAULT_RATE })}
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
          scale="log"
          detents={[1, DEFAULT_RATE, 16]}
          valueText={rateText}
          onChange={(rate) => onChange({ rate })}
        />
      </PanelGroup>

      <PanelGroup>
        <PanelSwitch label={t("lensing")} checked={state.lensing} onChange={(lensing) => onChange({ lensing })} />
        <PanelSwitch label={t("doppler")} checked={state.doppler} onChange={(doppler) => onChange({ doppler })} />
        <PanelSwitch label={t("redshift")} checked={state.redshift} onChange={(redshift) => onChange({ redshift })} />
      </PanelGroup>

      <PanelGroup>
        <PanelSwitch label={t("guides")} checked={state.guides} onChange={(guides) => onChange({ guides })} />
        <PanelSwitch label={t("skyGrid")} checked={state.skyGrid} onChange={(skyGrid) => onChange({ skyGrid })} />
      </PanelGroup>
    </PanelDock>
  );
}
