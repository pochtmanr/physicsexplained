"use client";
import { useId, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Trash2 } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import {
  PanelDock,
  PanelGroup,
  PanelSlider,
  PanelValueButton,
  Transport,
} from "@/components/playgrounds/_panel";
import { DEFAULT_RATE, MAX_RATE, MIN_RATE, type BlackHoleState } from "./schema";

export type DragMode = "turn" | "throw";

interface Props {
  state: BlackHoleState;
  isPlaying: boolean;
  hasParticles: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onClear: () => void;
  onChange: (next: Partial<BlackHoleState>) => void;
}

/**
 * The black hole's dock: time only (transport and time rate). Drag mode and
 * the view switches live in the side panel.
 */
export function Controls({
  state,
  isPlaying,
  hasParticles,
  onTogglePlay,
  onReset,
  onClear,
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
    </PanelDock>
  );
}
