"use client";

import { useId } from "react";
import { useTranslations } from "next-intl";
import { Pause, Play, Trash2 } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelDock, PanelGroup, PanelSegmented, PanelSlider, PanelSwitch } from "@/components/playgrounds/_panel";
import type { FoilMetal } from "@/lib/physics/quantum/electron-diffraction";
import { PARTICLE_SYMBOL, driveText, roundSig } from "./format";
import {
  BENCHES,
  FOIL_IDS,
  PARTICLE_IDS,
  RATE_MAX,
  RATE_MIN,
  TARGET_IDS,
  benchOf,
  particlePatch,
  targetPatch,
  type ParticleId,
  type TargetId,
} from "./physics";
import { PRESETS } from "./presets";
import type { MatterWaveLabState } from "./schema";

interface Props {
  state: MatterWaveLabState;
  playing: boolean;
  onTogglePlay: () => void;
  onClear: () => void;
  onChange: (next: Partial<MatterWaveLabState>) => void;
}

/** The bench's dock: the target and the run always, then the beam and the record of the path. */
export function Controls({ state, playing, onTogglePlay, onClear, onChange }: Props) {
  const t = useTranslations("play.matter-wave-lab");
  const tControls = useTranslations("play.controls");
  const ids = { drive: useId(), which: useId(), rate: useId() };
  const bench = benchOf(state.particle, state.target);
  const driveLabel = t(state.particle === "electron" ? "controls.voltage" : "controls.speed");
  const whichText = `${Math.round(state.which * 100)} %`;
  const rateText = `${state.rate < 10 ? roundSig(state.rate, 2) : Math.round(state.rate)} /s`;

  return (
    <PanelDock
      label={tControls("toolbar")}
      moreLabel={tControls("moreControls")}
      lessLabel={tControls("lessControls")}
      primary={
        <>
          <PanelSegmented<TargetId>
            label={t("targetLabel")}
            value={state.target}
            onChange={(target) => onChange(targetPatch(state.particle, state.target, target))}
            options={TARGET_IDS.map((id) => ({
              value: id,
              label: t(`targets.${id}`),
              disabled: id === "foil" && !BENCHES[state.particle].foil,
            }))}
          />
          <Button
            variant="primary"
            size="icon"
            onClick={onTogglePlay}
            aria-label={playing ? tControls("pause") : tControls("play")}
            aria-pressed={playing}
          >
            {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" className="ms-0.5" />}
          </Button>
          <Button variant="ghost" size="icon" onClick={onClear} aria-label={t("clear")} title={t("clear")}>
            <Trash2 size={15} aria-hidden="true" />
          </Button>
        </>
      }
    >
      <PanelGroup label={t("controls.particle")}>
        <PanelSegmented<ParticleId>
          label={t("controls.particle")}
          value={state.particle}
          onChange={(particle) => onChange(particlePatch(particle, state.target))}
          options={PARTICLE_IDS.map((id) => ({
            value: id,
            label: (
              <>
                <span aria-hidden="true" className="normal-case" title={t(`particles.${id}`)}>
                  {PARTICLE_SYMBOL[id]}
                </span>
                <span className="sr-only">{t(`particles.${id}`)}</span>
              </>
            ),
          }))}
        />
      </PanelGroup>
      <PanelGroup label={driveLabel} htmlFor={ids.drive} value={driveText(state.particle, state.drive)}>
        <PanelSlider
          id={ids.drive}
          label={driveLabel}
          value={state.drive}
          min={bench.drive[0]}
          max={bench.drive[1]}
          scale="log"
          detents={Object.values(PRESETS)
            .filter((p) => p.particle === state.particle && (p.target === "foil") === (state.target === "foil"))
            .map((p) => p.drive!)}
          valueText={driveText(state.particle, state.drive)}
          onChange={(v) => onChange({ drive: roundSig(v) })}
        />
      </PanelGroup>
      {state.target === "two" ? (
        <PanelGroup label={t("controls.which")} htmlFor={ids.which} value={whichText}>
          <PanelSlider
            id={ids.which}
            label={t("controls.whichLong")}
            value={state.which}
            min={0}
            max={1}
            step={0.01}
            valueText={whichText}
            onChange={(which) => onChange({ which })}
          />
        </PanelGroup>
      ) : null}
      {state.target === "foil" ? (
        <PanelGroup label={t("controls.metal")}>
          <PanelSegmented<FoilMetal>
            label={t("controls.metal")}
            value={state.metal}
            onChange={(metal) => onChange({ metal })}
            options={FOIL_IDS.map((id) => ({ value: id, label: t(`metals.${id}`) }))}
          />
        </PanelGroup>
      ) : null}
      <PanelGroup label={t("controls.rate")} htmlFor={ids.rate} value={rateText}>
        <PanelSlider
          id={ids.rate}
          label={t("controls.rateLong")}
          value={state.rate}
          min={RATE_MIN}
          max={RATE_MAX}
          scale="log"
          valueText={rateText}
          onChange={(v) => onChange({ rate: Math.min(RATE_MAX, roundSig(v, 2)) })}
        />
      </PanelGroup>
      <PanelGroup>
        <PanelSwitch label={t("controls.curve")} checked={state.curve} onChange={(curve) => onChange({ curve })} />
      </PanelGroup>
    </PanelDock>
  );
}
