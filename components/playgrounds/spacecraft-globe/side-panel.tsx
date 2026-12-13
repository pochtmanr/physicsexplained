"use client";
import { useMemo, type RefObject } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  PanelReadout,
  PanelSection,
  PanelSegmented,
  PanelSide,
} from "@/components/playgrounds/_panel";
import { SPACECRAFT, SPACECRAFT_IDS, periodSeconds, type SpacecraftId } from "./spacecraft";

interface Props {
  craft: SpacecraftId;
  trueScale: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChangeCraft: (craft: SpacecraftId) => void;
  /** Written every frame by the parent's onTelemetry; no React state. */
  altitudeRef: RefObject<HTMLSpanElement | null>;
  speedRef: RefObject<HTMLSpanElement | null>;
}

/** The globe's side card: same kit and layout as the orbital-mechanics info card. */
export function SidePanel({
  craft: craftId,
  trueScale,
  open,
  onOpenChange,
  onChangeCraft,
  altitudeRef,
  speedRef,
}: Props) {
  const t = useTranslations("play.spacecraft");
  const tControls = useTranslations("play.controls");
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);
  const nf1 = useMemo(
    () => new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    [locale],
  );

  const craft = SPACECRAFT[craftId];
  const periodMin = periodSeconds(craft) / 60;

  return (
    <PanelSide
      title={t("pickCraft")}
      open={open}
      onOpenChange={onOpenChange}
      openLabel={tControls("info")}
      closeLabel={tControls("closeInfo")}
    >
      <PanelSegmented
        label={t("pickCraft")}
        value={craftId}
        columns={2}
        onChange={onChangeCraft}
        options={SPACECRAFT_IDS.map((id) => ({
          value: id,
          label: t(`crafts.${id}.name`),
          meta: SPACECRAFT[id].year,
          swatch: SPACECRAFT[id].color,
        }))}
      />

      <p className="px-1 text-sm leading-relaxed text-[var(--color-fg-1)]">
        {t(`crafts.${craftId}.story`)}
      </p>

      <PanelReadout
        items={[
          {
            label: t("facts.orbit"),
            value: `${nf.format(craft.perigeeKm)} × ${nf.format(craft.apogeeKm)} ${t("units.km")}`,
            wide: true,
          },
          { label: t("facts.inclination"), value: `${nf1.format(craft.inclinationDeg)}°` },
          { label: t("facts.period"), value: `${nf1.format(periodMin)} ${t("units.min")}` },
          {
            label: t("facts.altitude"),
            value: (
              <>
                <span ref={altitudeRef}>{nf.format(craft.perigeeKm)}</span> {t("units.km")}
              </>
            ),
          },
          {
            label: t("facts.speed"),
            value: (
              <>
                <span ref={speedRef}>–</span> {t("units.kmPerS")}
              </>
            ),
          },
        ]}
      />

      <PanelSection>
        <p className="text-xs leading-relaxed text-[var(--color-fg-2)]">
          {trueScale ? t("scaleNoteTrue") : t("scaleNoteExaggerated")}
        </p>
      </PanelSection>
    </PanelSide>
  );
}
