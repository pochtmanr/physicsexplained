"use client";
import { useId, useMemo } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Pause, Play, RotateCcw } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import {
  PanelDock,
  PanelGroup,
  PanelSegmented,
  PanelSlider,
  PanelSwitch,
} from "@/components/playgrounds/_panel";
import { visibleLineColor } from "@/lib/physics/quantum/bohr";
import { LAMPS, LAMP_IDS, strongestLineIndex, type LampId } from "./lines";
import { BLACKBODY_PRESETS } from "./presets";
import { LAMBDA_MAX, LAMBDA_MIN, STRIP_VISIBLE, STRIP_WIDE, T_MAX, T_MIN, V_MAX, V_MIN } from "./physics";
import { MODE_IDS, type ModeId, type QuantumLightLabState } from "./schema";

interface Props {
  state: QuantumLightLabState;
  playing: boolean;
  reduced: boolean;
  onTogglePlay: () => void;
  onReset: () => void;
  onChange: (next: Partial<QuantumLightLabState>) => void;
}

/** Round a slider temperature: whole kelvin below 1000 K, tens above. */
export function roundTemperature(T: number): number {
  return T < 1000 ? Math.round(T) : Math.round(T / 10) * 10;
}

/** "−0.60" with a true minus sign. */
export const signed = (v: number, digits: number) => v.toFixed(digits).replace("-", "−");

/**
 * The bench's dock: the mode switch and the transport always, then the
 * controls of the mode in front of you.
 */
export function Controls({ state, playing, reduced, onTogglePlay, onReset, onChange }: Props) {
  const t = useTranslations("play.quantum-light-lab");
  const tControls = useTranslations("play.controls");
  const locale = useLocale();
  const nf0 = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);
  const ids = {
    temperature: useId(),
    wavelength: useId(),
    intensity: useId(),
    voltage: useId(),
  };

  const temperatureText = `${nf0.format(state.temperature)} K`;
  const wavelengthText = `${Math.round(state.wavelength)} nm`;
  const intensityText = `${Math.round(state.intensity)} %`;
  const voltageText = `${signed(state.voltage, 2)} V`;

  return (
    <PanelDock
      label={tControls("toolbar")}
      moreLabel={tControls("moreControls")}
      lessLabel={tControls("lessControls")}
      primary={
        <>
          <PanelSegmented<ModeId>
            label={t("modeLabel")}
            value={state.mode}
            onChange={(mode) => onChange({ mode })}
            options={MODE_IDS.map((id) => ({ value: id, label: t(`modes.${id}`) }))}
          />
          {state.mode === "photocell" ? (
            <Button
              variant="primary"
              size="icon"
              onClick={onTogglePlay}
              aria-label={playing ? tControls("pause") : tControls("play")}
              aria-pressed={playing}
              title={reduced && !playing ? t("reducedMotion") : undefined}
            >
              {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" className="ms-0.5" />}
            </Button>
          ) : null}
          <Button variant="ghost" size="icon" onClick={onReset} aria-label={tControls("reset")} title={tControls("reset")}>
            <RotateCcw size={15} aria-hidden="true" />
          </Button>
        </>
      }
    >
      {state.mode === "blackbody" ? (
        <>
          <PanelGroup label={t("controls.temperature")} htmlFor={ids.temperature} value={temperatureText}>
            <PanelSlider
              id={ids.temperature}
              label={t("controls.temperature")}
              value={state.temperature}
              min={T_MIN}
              max={T_MAX}
              scale="log"
              detents={Object.values(BLACKBODY_PRESETS).map((p) => p.T)}
              valueText={temperatureText}
              onChange={(v) => onChange({ temperature: roundTemperature(v) })}
            />
          </PanelGroup>
          <PanelGroup>
            <PanelSwitch
              label={t("controls.rayleighJeans")}
              checked={state.rayleighJeans}
              onChange={(rayleighJeans) => onChange({ rayleighJeans })}
            />
          </PanelGroup>
        </>
      ) : null}

      {state.mode === "photocell" ? (
        <>
          <PanelGroup label={t("controls.wavelength")} htmlFor={ids.wavelength} value={wavelengthText}>
            <PanelSlider
              id={ids.wavelength}
              label={t("controls.wavelength")}
              value={state.wavelength}
              min={LAMBDA_MIN}
              max={LAMBDA_MAX}
              step={1}
              valueText={wavelengthText}
              onChange={(wavelength) => onChange({ wavelength })}
            />
          </PanelGroup>
          <PanelGroup label={t("controls.intensity")} htmlFor={ids.intensity} value={intensityText}>
            <PanelSlider
              id={ids.intensity}
              label={t("controls.intensity")}
              value={state.intensity}
              min={0}
              max={100}
              step={5}
              valueText={intensityText}
              onChange={(intensity) => onChange({ intensity })}
            />
          </PanelGroup>
          <PanelGroup label={t("controls.voltage")} htmlFor={ids.voltage} value={voltageText}>
            <PanelSlider
              id={ids.voltage}
              label={t("controls.voltageLong")}
              value={state.voltage}
              min={V_MIN}
              max={V_MAX}
              step={0.05}
              valueText={voltageText}
              onChange={(v) => onChange({ voltage: Math.round(v * 100) / 100 })}
            />
          </PanelGroup>
        </>
      ) : null}

      {state.mode === "spectrometer" ? (
        <>
          <PanelGroup label={t("controls.lamp")}>
            <PanelSegmented<LampId>
              label={t("controls.lamp")}
              value={state.lamp}
              onChange={(lamp) => onChange({ lamp, line: strongestLineIndex(lamp, state.wide ? STRIP_WIDE : STRIP_VISIBLE) })}
              options={LAMP_IDS.map((id) => {
                const strongest = LAMPS[id].lines[strongestLineIndex(id)];
                const visible = LAMPS[id].lines
                  .filter((l) => visibleLineColor(l.nm))
                  .sort((a, b) => b.intensity - a.intensity)[0];
                return {
                  value: id,
                  label: (
                    <>
                      <span aria-hidden="true">{LAMPS[id].symbol}</span>
                      <span className="sr-only">{t(`lamps.${id}`)}</span>
                    </>
                  ),
                  swatch: visibleLineColor((visible ?? strongest).nm) ?? undefined,
                };
              })}
            />
          </PanelGroup>
          <PanelGroup>
            <PanelSwitch label={t("controls.wide")} checked={state.wide} onChange={(wide) => onChange({ wide })} />
          </PanelGroup>
        </>
      ) : null}
    </PanelDock>
  );
}
