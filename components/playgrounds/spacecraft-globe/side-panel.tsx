"use client";
import { Suspense, useMemo, type CSSProperties, type ReactNode, type RefObject } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowLeft, Eye, EyeOff, Gauge, Mountain, type LucideIcon } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { AskAiLink } from "@/app/[locale]/play/_components/share-buttons";
import { buttonVariants } from "@/components/ui/button";
import { PanelSection, PanelSide } from "@/components/playgrounds/_panel";
import {
  InclinationDiagram,
  OrbitEllipseDiagram,
  PeriodAltitudeChart,
} from "./diagrams";
import { CraftFlags } from "./craft-flags";
import { CraftPhoto } from "./craft-photo";
import {
  EARTH_RADIUS_KM,
  SPACECRAFT,
  SPACECRAFT_IDS,
  eccentricity,
  meanAltitudeKm,
  periodSeconds,
  semiMajorAxisKm,
  type SpacecraftId,
} from "./spacecraft";
import styles from "./side-panel.module.css";

interface Props {
  craft: SpacecraftId;
  visible: readonly SpacecraftId[];
  trueScale: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChangeCraft: (craft: SpacecraftId) => void;
  onToggleVisible: (craft: SpacecraftId) => void;
  /** Written every frame by the parent's onTelemetry; no React state. */
  altitudeRef: RefObject<HTMLSpanElement | null>;
  speedRef: RefObject<HTMLSpanElement | null>;
  anomalyMarkerRef: RefObject<SVGCircleElement | null>;
}

function BackLink({ className }: { className?: string }) {
  const t = useTranslations("play");
  return (
    <Link
      href="/play"
      aria-label={t("back")}
      title={t("back")}
      className={className}
    >
      <ArrowLeft size={15} aria-hidden="true" className="rtl:-scale-x-100" />
    </Link>
  );
}

function LiveMetric({
  icon: Icon,
  label,
  unit,
  children,
}: {
  icon: LucideIcon;
  label: string;
  unit: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.liveItem}>
      <Icon size={14} aria-hidden="true" className="text-[var(--color-cyan)]" />
      <div>
        <div className={styles.liveLabel}>{label}</div>
        <div className={styles.liveValue} dir="ltr">
          {children} {unit}
        </div>
      </div>
    </div>
  );
}

function inclinationKind(deg: number): "nearEquatorial" | "mid" | "high" | "polar" | "sunSync" {
  if (deg >= 96 && deg <= 100) return "sunSync";
  if (deg >= 80) return "polar";
  if (deg >= 55) return "high";
  if (deg >= 25) return "mid";
  return "nearEquatorial";
}

/** The globe's side card: craft picker plus live teaching diagrams. */
export function SidePanel({
  craft: craftId,
  visible,
  trueScale,
  open,
  onOpenChange,
  onChangeCraft,
  onToggleVisible,
  altitudeRef,
  speedRef,
  anomalyMarkerRef,
}: Props) {
  const t = useTranslations("play.spacecraft");
  const tControls = useTranslations("play.controls");
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }), [locale]);
  const nf1 = useMemo(
    () => new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 }),
    [locale],
  );
  const nf3 = useMemo(
    () => new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 }),
    [locale],
  );

  const craft = SPACECRAFT[craftId];
  const periodMin = periodSeconds(craft) / 60;
  const perigeeRadius = EARTH_RADIUS_KM + craft.perigeeKm;
  const apogeeRadius = EARTH_RADIUS_KM + craft.apogeeKm;
  const a = semiMajorAxisKm(craft);
  const e = eccentricity(craft);
  const maxRadius = Math.max(apogeeRadius, EARTH_RADIUS_KM * 1.05);
  const radiusPct = (km: number) => `${Math.max(8, (km / maxRadius) * 100).toFixed(1)}%`;
  const tiltKind = inclinationKind(craft.inclinationDeg);
  const maxLat = Math.min(90, craft.inclinationDeg);

  const periodRows = useMemo(() => {
    return visible
      .map((id) => {
        const item = SPACECRAFT[id];
        return {
          id,
          color: item.color,
          meanAlt: meanAltitudeKm(item),
          periodMinutes: periodSeconds(item) / 60,
        };
      })
      .sort((left, right) => left.meanAlt - right.meanAlt);
  }, [visible]);

  return (
    <PanelSide
      title={t("title")}
      open={open}
      onOpenChange={onOpenChange}
      openLabel={tControls("info")}
      closeLabel={tControls("closeInfo")}
      wide
      headerStart={
        <BackLink className={buttonVariants({ variant: "ghost", size: "icon", className: "nav-link shrink-0" })} />
      }
      headerEnd={
        <Suspense fallback={null}>
          <AskAiLink sceneId="SpacecraftGlobePlayground" aiPromptKey="play.spacecraft.aiPrompt" />
        </Suspense>
      }
      closedExtra={
        <BackLink
          className={`${styles.glassPill} ${buttonVariants({ variant: "ghost", size: "icon", className: "nav-link" })}`}
        />
      }
    >
      <CraftPhoto craftId={craftId} alt={t(`crafts.${craftId}.name`)} color={craft.color} />

      <PanelSection>
        <div className={styles.craftHead} style={{ "--craft": craft.color } as CSSProperties}>
          <p className={styles.craftYear}>{craft.year}</p>
          <h3 className={styles.craftTitle}>{t(`crafts.${craftId}.name`)}</h3>
        </div>
        <p className={styles.story}>{t(`crafts.${craftId}.story`)}</p>
        <p className={styles.nameMeaning}>
          <span className={styles.nameMeaningLabel}>{t("about.nameMeaning")}</span>{" "}
          {t(`crafts.${craftId}.nameMeaning`)}
        </p>
        {(craft.relatedTerms.length > 0 || craft.relatedPhysicists.length > 0) && (
          <div className={styles.related}>
            <span className={styles.relatedLabel}>{t("about.related")}</span>
            <div className={styles.relatedLinks}>
              {craft.relatedTerms.map((slug) => (
                <Link key={slug} href={`/dictionary/${slug}`} className={styles.relatedLink}>
                  {t(`about.terms.${slug}`)}
                </Link>
              ))}
              {craft.relatedPhysicists.map((slug) => (
                <Link key={slug} href={`/physicists/${slug}`} className={styles.relatedLink}>
                  {t(`about.physicists.${slug}`)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </PanelSection>

      <div className={styles.picker} role="listbox" aria-label={t("pickCraft")} aria-multiselectable="true">
        {SPACECRAFT_IDS.map((id) => {
          const active = id === craftId;
          const shown = visible.includes(id);
          const visibilityLabel = shown ? t("hideCraft") : t("showCraft");
          const item = SPACECRAFT[id];
          return (
            <div
              key={id}
              className={styles.pickerTile}
              data-active={active ? "true" : undefined}
              data-hidden={shown ? undefined : "true"}
              style={{ "--craft": item.color } as CSSProperties}
              role="option"
              aria-selected={active}
            >
              <button
                type="button"
                className={styles.pickerSelect}
                onClick={() => onChangeCraft(id)}
                aria-label={t(`crafts.${id}.name`)}
              >
                <CraftFlags id={id} />
                <span className={styles.pickerText}>
                  <span className={styles.pickerName}>{t(`crafts.${id}.name`)}</span>
                  <span className={styles.pickerYear}>{item.year}</span>
                </span>
              </button>
              <button
                type="button"
                className={styles.pickerEye}
                aria-pressed={shown}
                aria-label={visibilityLabel}
                title={visibilityLabel}
                onClick={(event) => {
                  event.stopPropagation();
                  onToggleVisible(id);
                }}
              >
                {shown ? <Eye size={14} aria-hidden="true" /> : <EyeOff size={14} aria-hidden="true" />}
              </button>
            </div>
          );
        })}
      </div>

      <PanelSection title={t("live.title")}>
        <div className={styles.liveGrid}>
          <LiveMetric icon={Mountain} label={t("facts.altitude")} unit={t("units.km")}>
            <span ref={altitudeRef}>{nf.format(craft.perigeeKm)}</span>
          </LiveMetric>
          <LiveMetric icon={Gauge} label={t("facts.speed")} unit={t("units.kmPerS")}>
            <span ref={speedRef}>–</span>
          </LiveMetric>
        </div>
        <p className={styles.liveMeta} dir="ltr">
          {nf.format(craft.perigeeKm)} × {nf.format(craft.apogeeKm)} {t("units.km")} · {nf1.format(periodMin)}{" "}
          {t("units.min")}
        </p>
      </PanelSection>

      <PanelSection title={t("diagrams.orbitShape")}>
        <div className={styles.diagramCard} style={{ "--craft": craft.color } as CSSProperties}>
          <OrbitEllipseDiagram
            key={`ellipse-${craftId}`}
            craft={craft}
            labels={{
              perigee: t("diagrams.perigee"),
              apogee: t("diagrams.apogee"),
              earth: t("diagrams.earth"),
            }}
            markerRef={anomalyMarkerRef}
          />
          <div className={styles.radiusSheet} aria-label={t("diagrams.radiiTitle")}>
            <div className={styles.radiusSheetHead}>
              <span>{t("diagrams.radiiTitle")}</span>
              <span>{t("diagrams.fromCentre")}</span>
            </div>
            {(
              [
                {
                  key: "earth",
                  label: t("diagrams.earthRadius"),
                  km: EARTH_RADIUS_KM,
                  note: t("diagrams.surface"),
                  tone: "earth" as const,
                },
                {
                  key: "perigee",
                  label: t("diagrams.perigeeRadius"),
                  km: perigeeRadius,
                  note: `${t("diagrams.altitude")} ${nf.format(craft.perigeeKm)} ${t("units.km")}`,
                  tone: "craft" as const,
                },
                {
                  key: "apogee",
                  label: t("diagrams.apogeeRadius"),
                  km: apogeeRadius,
                  note: `${t("diagrams.altitude")} ${nf.format(craft.apogeeKm)} ${t("units.km")}`,
                  tone: "craftSoft" as const,
                },
                {
                  key: "a",
                  label: t("diagrams.semiMajor"),
                  km: a,
                  note: `${t("diagrams.eccentricity")} ${nf3.format(e)}`,
                  tone: "axis" as const,
                },
              ] as const
            ).map((row) => (
              <div key={row.key} className={styles.radiusRow} data-tone={row.tone}>
                <div className={styles.radiusMeta}>
                  <span className={styles.radiusLabel}>{row.label}</span>
                  <span className={styles.radiusNote}>{row.note}</span>
                </div>
                <div className={styles.radiusTrack} aria-hidden="true">
                  <span className={styles.radiusFill} style={{ width: radiusPct(row.km) }} />
                </div>
                <span className={styles.radiusValue} dir="ltr">
                  {nf.format(row.km)} {t("units.km")}
                </span>
              </div>
            ))}
          </div>
        </div>
        <p className={styles.caption}>{t("diagrams.orbitShapeHint")}</p>
      </PanelSection>

      <PanelSection title={t("diagrams.tilt")}>
        <div className={styles.tiltLayout} style={{ "--craft": craft.color } as CSSProperties}>
          <div className={styles.diagramCard}>
            <InclinationDiagram
              key={`inc-${craftId}`}
              inclinationDeg={craft.inclinationDeg}
              labels={{
                equator: t("diagrams.equator"),
                orbit: t("diagrams.orbitPlane"),
                angle: t("facts.inclination"),
                latitudes: t("diagrams.latBand"),
              }}
            />
          </div>
          <div className={styles.tiltFacts}>
            <div className={styles.tiltHero}>
              <span className={styles.tiltHeroValue} dir="ltr">
                {nf1.format(craft.inclinationDeg)}°
              </span>
              <span className={styles.tiltHeroLabel}>{t(`diagrams.tiltKinds.${tiltKind}`)}</span>
            </div>
            <dl className={styles.tiltList}>
              <div>
                <dt>{t("diagrams.maxLatitude")}</dt>
                <dd dir="ltr">±{nf1.format(maxLat)}°</dd>
              </div>
              <div>
                <dt>{t("diagrams.covers")}</dt>
                <dd>{t(`diagrams.tiltCovers.${tiltKind}`)}</dd>
              </div>
            </dl>
          </div>
        </div>
        <p className={styles.caption}>{t("diagrams.tiltHint")}</p>
      </PanelSection>

      <PanelSection title={t("diagrams.periodAltitude")}>
        <div className={styles.diagramCard} style={{ "--craft": craft.color } as CSSProperties}>
          <PeriodAltitudeChart
            selected={craftId}
            ids={visible}
            onSelect={onChangeCraft}
            labels={{
              altitude: t("diagrams.meanAltitude"),
              period: t("facts.period"),
            }}
            formatAltitude={(km) => `${nf.format(km)} ${t("units.km")}`}
            formatPeriod={(min) => `${nf1.format(min)} ${t("units.min")}`}
          />
          <div className={styles.periodTableWrap}>
            <table className={styles.periodTable}>
              <thead>
                <tr>
                  <th scope="col">{t("pickCraft")}</th>
                  <th scope="col">{t("diagrams.meanAltitudeShort")}</th>
                  <th scope="col">{t("facts.period")}</th>
                </tr>
              </thead>
              <tbody>
                {periodRows.map((row) => {
                  const active = row.id === craftId;
                  return (
                    <tr key={row.id} data-active={active ? "true" : undefined}>
                      <td>
                        <button
                          type="button"
                          className={styles.periodCraftBtn}
                          style={{ "--craft": row.color } as CSSProperties}
                          onClick={() => onChangeCraft(row.id)}
                          aria-current={active ? "true" : undefined}
                        >
                          <span className={styles.periodDot} aria-hidden="true" />
                          {t(`crafts.${row.id}.name`)}
                        </button>
                      </td>
                      <td dir="ltr">
                        {nf.format(row.meanAlt)} {t("units.km")}
                      </td>
                      <td dir="ltr">
                        {nf1.format(row.periodMinutes)} {t("units.min")}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
        <p className={styles.caption}>{t("diagrams.periodAltitudeHint")}</p>
      </PanelSection>

      <PanelSection>
        <p className="text-xs leading-relaxed text-[var(--color-fg-2)]">
          {trueScale ? t("scaleNoteTrue") : t("scaleNoteExaggerated")}
        </p>
      </PanelSection>
    </PanelSide>
  );
}
