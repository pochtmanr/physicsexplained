"use client";
import { useMemo, type CSSProperties, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowRight, ArrowUpRight, Atom, BookOpen, Globe, Layers, Moon, RotateCcw, Sparkles, Target } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import { PanelCard, PanelCardGrid, PanelReadout, PanelSection, PanelSegmented, PanelSlider, PanelToggleCard } from "@/components/playgrounds/_panel";
import { PlaygroundSide } from "@/components/playgrounds/_panel/playground-side";
import { closingSeconds, lengthParts, power, speedParts, timeParts, verdict } from "./format";
import { placeEnd, stopAt, type Stop } from "./explore";
import { BridgeGraphs, ShapeGraphs, betaOf, type FrameListeners, type GraphLabels } from "./graphs";
import { safeSpeed, throatTensionPa, tideG, tunnelHalf, type Shape, type WormholeKind } from "./physics";
import { KINDS, LIMITS, VIEWS, type ViewId, type WormholeState } from "./schema";
import styles from "./side-panel.module.css";

export type DragMode = "orbit" | "look";

interface Props {
  state: WormholeState;
  open: boolean;
  dragMode: DragMode;
  listeners: FrameListeners;
  /** The mouth is behind the traveller. */
  away: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (next: Partial<WormholeState>) => void;
  onKind: (kind: WormholeKind) => void;
  onDragMode: (mode: DragMode) => void;
  onLookBack: () => void;
  onFly: (stop: Stop) => void;
  onStory: () => void;
}

const TOPICS = ["einsteins-field-equations", "the-schwarzschild-metric", "singularity-theorems", "penrose-diagrams"] as const;

const THEORIES = [
  ["flamm", 1916, "exact"],
  ["einsteinRosen", 1935, "exact"],
  ["wheeler", 1957, "idea"],
  ["fullerWheeler", 1962, "exact"],
  ["ellis", 1973, "exotic"],
  ["morrisThorne", 1988, "exotic"],
  ["erEpr", 2013, "idea"],
  ["gaoJafferisWall", 2017, "idea"],
] as const;
const TAG_COLOR = { exact: "var(--color-cyan)", exotic: "var(--color-magenta)", idea: "var(--color-amber)" } as const;
const VERDICT_COLOR = { fine: "var(--color-cyan)", hard: "var(--color-amber)", deadly: "var(--color-magenta)" } as const;
/** The full list, with licences: SOURCES.md. */
const CREDITS = [
  { id: "sky", href: "https://svs.gsfc.nasa.gov/4851" },
  { id: "nebula", href: "https://commons.wikimedia.org/wiki/File:NGC_3372a-12k_res.jpg" },
  { id: "planets", href: "https://www.solarsystemscope.com/textures/" },
  { id: "licence", href: "https://creativecommons.org/licenses/by/4.0/" },
] as const;
/** Masses in Suns: a small black hole, Sagittarius A*, M87*. */
const MASSES = { ten: 10, sgrA: 4.3e6, m87: 6.5e9 } as const;

const DRAWING = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;
/** A small drawing of what each view shows. */
const VIEW_PICTURE: Record<ViewId, ReactNode> = {
  eye: (
    <>
      <path d="M4 14c4.5-6.5 9-9.5 14-9.5s9.5 3 14 9.5c-4.5 6.5-9 9.5-14 9.5S8.5 20.5 4 14Z" />
      <circle cx="18" cy="14" r="4.5" />
    </>
  ),
  shape: (
    <>
      <ellipse cx="18" cy="5" rx="13" ry="3" />
      <ellipse cx="18" cy="23" rx="13" ry="3" />
      <path d="M5 5c7 1.5 9.5 5 9.5 9S12 21.5 5 23M31 5c-7 1.5-9.5 5-9.5 9s2.5 7.5 9.5 9" />
    </>
  ),
  outside: (
    <>
      <circle cx="18" cy="14" r="5" />
      <path d="M3 14c6-8.5 11-10.5 15-10.5S27 6 33 17M3 14c6 8.5 11 10.5 15 10.5S27 22 33 11" />
    </>
  ),
};

/** Our side, the throat and the other side on one line, with the traveller on it. */
function PlaceMap({ state, labels }: { state: WormholeState; labels: Record<Stop | "you", string> }) {
  const bridge = state.kind === "bridge";
  const end = placeEnd(state);
  const at = Math.min(1, Math.max(0, 0.5 - state.l / (2 * end)));
  return (
    <div className={styles.map} data-bridge={bridge || undefined}>
      <div className={styles.mapLine} role="img" aria-label={`${labels.you}: ${labels[stopAt(state)]}`}>
        <span className={styles.mapThroat} />
        <span className={styles.mapYou} style={{ insetInlineStart: `${(at * 100).toFixed(1)}%` }} />
      </div>
      <div className={styles.mapNames} aria-hidden="true">
        <span>{labels.ours}</span>
        <span>{labels.throat}</span>
        <span>{labels.other}</span>
      </div>
    </div>
  );
}

function Slider({ label, text, ...rest }: { label: string; text: string; value: number; min: number; max: number; scale?: "linear" | "log"; step?: number; detents?: number[]; onChange: (v: number) => void }) {
  return (
    <div>
      <div className={styles.sliderHead}>
        <span>{label}</span>
        <output dir="ltr">{text}</output>
      </div>
      <PanelSlider label={label} valueText={text} {...rest} />
    </div>
  );
}

export function SidePanel({ state, open, dragMode, listeners, away, onOpenChange, onChange, onKind, onDragMode, onLookBack, onFly, onStory }: Props) {
  const t = useTranslations("play.wormhole");
  const locale = useLocale();
  const nf = useMemo(() => new Intl.NumberFormat(locale, { maximumSignificantDigits: 3 }), [locale]);
  const unit = (part: { value: number; unit: string }) => `${nf.format(part.value)} ${t(`units.${part.unit}`)}`;

  const { kind } = state;
  const bridge = kind === "bridge";
  const shape = useMemo<Shape>(
    () => ({ kind: kind === "ellis" ? "ellis" : "film", a: state.length / 2, width: state.width }),
    [kind, state.length, state.width],
  );
  const beta = betaOf(state.speed);
  const tide = tideG(shape, tunnelHalf(shape), beta, state.throat);
  const outcome = verdict(tide);
  const labels = useMemo(
    () =>
      Object.fromEntries(
        ["profile", "matter", "energy", "pressure", "sum", "tide", "oneG", "place", "kruskal", "ours", "other", "singularity", "pulse", "you", "throat", "clock"].map(
          (key) => [key, t(`graphs.${key}`)],
        ),
      ) as unknown as GraphLabels,
    [t],
  );

  return (
    <PlaygroundSide title={t("title")} sceneId="WormholePlayground" aiPromptKey="play.wormhole.aiPrompt" open={open} onOpenChange={onOpenChange} openLabel={t("controls")} exitLabel={t("exit")}>
      <PanelSegmented<WormholeKind>
        label={t("pickKind")}
        value={kind}
        onChange={onKind}
        columns={3}
        options={KINDS.map((id) => ({ value: id, label: t(`kinds.${id}.short`), meta: t(`kinds.${id}.year`) }))}
      />

      <PanelSection>
        <div className={styles.head}>
          <p className={styles.kicker}>{t(`kinds.${kind}.kicker`)}</p>
          <h3 className={styles.name}>{t(`kinds.${kind}.name`)}</h3>
        </div>
        <p className={styles.story}>{t(`kinds.${kind}.story`)}</p>
        <button type="button" className={styles.button} onClick={onStory}>
          <BookOpen size={14} aria-hidden="true" />
          {t("playStory")}
        </button>
      </PanelSection>

      <PanelSection title={t("viewTitle")}>
        <PanelSegmented<ViewId>
          label={t("viewTitle")}
          value={state.view}
          onChange={(view) => onChange({ view })}
          columns={3}
          options={VIEWS.filter((v) => v !== "outside" || !bridge).map((id) => ({
            value: id,
            label: (
              <span className={styles.view}>
                <svg viewBox="0 0 36 28" aria-hidden="true" {...DRAWING}>{VIEW_PICTURE[id]}</svg>
                {t(`views.${id}`)}
              </span>
            ),
          }))}
        />
        <p className={styles.caption}>{t(`viewHints.${state.view}`)}</p>
      </PanelSection>

      <PanelSection title={t("whereTitle")}>
        <PanelCard>
          <PlaceMap state={state} labels={{ ours: t("stops.ours"), throat: t("stops.throat"), other: t("stops.other"), you: t("graphs.you") }} />
        </PanelCard>
        <div className={styles.readout}>
          <PanelReadout
            items={[
              { label: t("fromThroat"), value: `${nf.format(Math.abs(state.l))} ${bridge ? "rₛ" : "ρ"}`, wide: bridge },
              ...(bridge ? [] : [{ label: t("thatIs"), value: unit(lengthParts(Math.abs(state.l) * state.throat)) }]),
            ]}
          />
        </div>
        {bridge ? null : (
          <div className={styles.buttons}>
            <button type="button" className={styles.button} onClick={() => onFly(stopAt(state) === "ours" ? "other" : "ours")}>
              <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
              {t(stopAt(state) === "ours" ? "flyThrough" : "where.home")}
            </button>
            <button type="button" className={styles.button} onClick={onLookBack}>
              <RotateCcw size={14} aria-hidden="true" />
              {t(away ? "where.turn" : "lookBack")}
            </button>
          </div>
        )}
        <div className={styles.drag}>
          <span>{t("dragTitle")}</span>
          <PanelSegmented<DragMode>
            label={t("dragTitle")}
            value={dragMode}
            onChange={onDragMode}
            options={[
              { value: "orbit", label: t("dragOrbit") },
              { value: "look", label: t("dragLook") },
            ]}
          />
        </div>
        <p className={styles.caption}>{t(bridge ? "dragHintBridge" : "dragHint")}</p>
      </PanelSection>

      {kind === "film" ? (
        <PanelSection title={t("shapeTitle")}>
          <div className={styles.sliders}>
            <Slider
              label={t("length")} text={`${nf.format(state.length)} ρ`} value={state.length} scale="log" detents={[0.01, 1]}
              {...LIMITS.length} onChange={(length) => onChange({ length })}
            />
            <Slider
              label={t("width")} text={`${nf.format(state.width)} ρ`} value={state.width} scale="log" detents={[0.05, 0.43]}
              {...LIMITS.width} onChange={(width) => onChange({ width })}
            />
          </div>
          <p className={styles.caption}>{t("shapeHint")}</p>
        </PanelSection>
      ) : null}

      <PanelSection title={t("overlaysTitle")}>
        <PanelCardGrid>
          <PanelToggleCard icon={Globe} title={t("overlays.grid.title")} text={t("overlays.grid.text")} checked={state.grid} onChange={(grid) => onChange({ grid })} />
          {bridge ? null : (
            <>
              <PanelToggleCard icon={Target} title={t("overlays.rings.title")} text={t("overlays.rings.text")} checked={state.rings} onChange={(rings) => onChange({ rings })} />
              <PanelToggleCard icon={Moon} title={t("overlays.markers.title")} text={t("overlays.markers.text")} accent="var(--color-blue)" checked={state.markers} onChange={(markers) => onChange({ markers })} />
              <PanelToggleCard icon={Sparkles} title={t("overlays.rays.title")} text={t("overlays.rays.text")} checked={state.rays} onChange={(rays) => onChange({ rays })} />
              <PanelToggleCard icon={Atom} title={t("overlays.exotic.title")} text={t("overlays.exotic.text")} accent="var(--color-magenta)" checked={state.exotic} onChange={(exotic) => onChange({ exotic })} />
            </>
          )}
          <PanelToggleCard icon={Layers} title={t("overlays.inset.title")} text={t("overlays.inset.text")} checked={state.inset} onChange={(inset) => onChange({ inset })} />
        </PanelCardGrid>
      </PanelSection>

      {bridge ? (
        <PanelSection title={t("life.title")}>
          <p className={styles.story}>{t("life.text")}</p>
          <PanelReadout
            items={(Object.keys(MASSES) as (keyof typeof MASSES)[]).map((id) => ({
              label: t(`life.${id}`),
              value: unit(timeParts(closingSeconds(MASSES[id]))),
              wide: true,
            }))}
          />
        </PanelSection>
      ) : (
        <PanelSection title={t("trip.title")}>
          <div className={styles.sliders}>
            <Slider
              label={t("trip.throat")} text={unit(lengthParts(state.throat))} value={state.throat} scale="log" detents={[1000]}
              {...LIMITS.throat} onChange={(throat) => onChange({ throat })}
            />
            <Slider
              label={t("trip.speed")} text={unit(speedParts(state.speed * 1000))} value={state.speed} scale="log" detents={[1]}
              {...LIMITS.speed} onChange={(speed) => onChange({ speed })}
            />
          </div>
          <div className={styles.verdict} style={{ "--verdict": VERDICT_COLOR[outcome] } as CSSProperties}>
            <span aria-hidden="true" />
            <p>{t(`trip.${outcome}`)}</p>
          </div>
          <PanelReadout
            items={[
              { label: t("trip.tide"), value: `${power(tide, locale)} g` },
              { label: t("trip.safe"), value: unit(speedParts(safeSpeed(shape, state.throat))) },
              { label: t("trip.tension"), value: `−${power(throatTensionPa(state.throat), locale)} Pa`, wide: true },
            ]}
          />
          <p className={styles.caption}>{t("trip.hint")}</p>
        </PanelSection>
      )}

      <PanelSection title={t("graphs.title")}>
        <div className={styles.graphs}>
          {bridge ? (
            <BridgeGraphs labels={labels} listeners={listeners} />
          ) : (
            <ShapeGraphs shape={shape} throat={state.throat} beta={beta} labels={labels} listeners={listeners} />
          )}
        </div>
        <p className={styles.caption}>{t(bridge ? "graphs.bridgeHint" : "graphs.hint")}</p>
      </PanelSection>

      <PanelSection title={t("theories.title")}>
        <PanelCard>
        <ol className={styles.theories}>
          {THEORIES.map(([id, year, tag]) => (
            <li key={id} className={styles.theory}>
              <span className={styles.year} dir="ltr">{year}</span>
              <div>
                <p className={styles.theoryName}>{t(`theories.${id}.name`)}</p>
                <p>{t(`theories.${id}.text`)}</p>
                <p className={styles.tag} style={{ "--tag": TAG_COLOR[tag] } as CSSProperties}>{t(`theories.tags.${tag}`)}</p>
              </div>
            </li>
          ))}
        </ol>
        </PanelCard>
      </PanelSection>

      <PanelSection title={t("readMore")}>
        <div className={styles.links}>
          {TOPICS.map((slug) => (
            <Link key={slug} href={`/relativity/${slug}`} className={styles.link}>
              <span>{t(`topics.${slug}`)}</span>
              <ArrowUpRight size={13} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          ))}
        </div>
      </PanelSection>

      <PanelSection>
        <p className="text-xs leading-relaxed text-[var(--color-fg-2)]">{t("modelNote")}</p>
        <p className={styles.credits}>
          {t("credits.title")}{" "}
          {CREDITS.map(({ id, href }, i) => (
            <span key={id}>
              {i ? "; " : null}
              <a href={href} target="_blank" rel="noreferrer">{t(`credits.${id}`)}</a>
            </span>
          ))}
          .
        </p>
      </PanelSection>
    </PlaygroundSide>
  );
}
