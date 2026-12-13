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
import { SPACECRAFT, SPACECRAFT_IDS, periodSeconds, type SpacecraftId } from "./spacecraft";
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

  const craft = SPACECRAFT[craftId];
  const periodMin = periodSeconds(craft) / 60;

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

      <PanelSection title={t("about.title")}>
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
        <div className={styles.diagramCard}>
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
        </div>
        <p className={styles.caption}>{t("diagrams.orbitShapeHint")}</p>
      </PanelSection>

      <PanelSection title={t("diagrams.tilt")}>
        <div className={styles.diagramCard}>
          <InclinationDiagram
            key={`inc-${craftId}`}
            inclinationDeg={craft.inclinationDeg}
            labels={{
              equator: t("diagrams.equator"),
              orbit: t("diagrams.orbitPlane"),
              angle: t("facts.inclination"),
            }}
          />
        </div>
        <p className={styles.caption}>{t("diagrams.tiltHint")}</p>
      </PanelSection>

      <PanelSection title={t("diagrams.periodAltitude")}>
        <div className={styles.diagramCard}>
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
