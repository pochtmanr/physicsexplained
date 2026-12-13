"use client";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { PanelSection, PanelSide } from "@/components/playgrounds/_panel";
import type { PresetId } from "./presets";
import { PRESET_IDS } from "./presets";

interface Props {
  open: boolean;
  activePreset: PresetId | "custom";
  onOpenChange: (open: boolean) => void;
}

export function InfoPanel({ open, activePreset, onOpenChange }: Props) {
  const t = useTranslations("play.orbital-mechanics.info");
  const tPresets = useTranslations("play.orbital-mechanics.presets");
  const tPresetsInfo = useTranslations("play.orbital-mechanics.presetsInfo");
  const tControls = useTranslations("play.controls");

  const interactions = t.raw("interactions") as string[];

  return (
    <PanelSide
      title={t("title")}
      open={open}
      onOpenChange={onOpenChange}
      openLabel={tControls("info")}
      closeLabel={tControls("closeInfo")}
    >
      <div className="space-y-3 px-1 text-sm leading-relaxed text-[var(--color-fg-1)]">
        <p>{t("intro")}</p>
        <p>{t("chaos")}</p>
      </div>

      <PanelSection title={t("interactionsTitle")}>
        <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--color-fg-1)]">
          {interactions.map((line, i) => (
            <li key={i} className="flex gap-2">
              <span aria-hidden="true" className="inline-block text-[var(--color-cyan-dim)] rtl:-scale-x-100">
                ›
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </PanelSection>

      <PanelSection title={t("scenariosTitle")}>
        <ul className="space-y-1.5">
          {PRESET_IDS.map((id) => {
            const active = activePreset === id;
            return (
              <li
                key={id}
                aria-current={active ? "true" : undefined}
                className={clsx(
                  "rounded-[var(--radius-tile)] border px-3 py-2 text-xs leading-relaxed transition-colors duration-[var(--duration-fast)]",
                  active
                    ? "border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_10%,transparent)]"
                    : "border-transparent",
                )}
              >
                <div
                  className={clsx(
                    "font-mono text-[11px] uppercase tracking-wider",
                    active ? "text-[var(--color-cyan)]" : "text-[var(--color-fg-0)]",
                  )}
                >
                  {tPresets(id)}
                </div>
                <div className="mt-0.5 text-[var(--color-fg-2)]">{tPresetsInfo(id)}</div>
              </li>
            );
          })}
        </ul>
      </PanelSection>
    </PanelSide>
  );
}
