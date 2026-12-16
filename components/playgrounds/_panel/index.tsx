"use client";

/**
 * The shared playground control panel. Every simulation builds its UI from
 * these pieces so both read as the same instrument:
 *
 *   <PanelDock primary={<Transport …/>} label="…">     bottom-centre glass dock
 *     <PanelGroup label="Speed" value="2×"><PanelSlider …/></PanelGroup>
 *     <PanelGroup><PanelSwitch …/></PanelGroup>
 *   </PanelDock>
 *   <PanelSide title="…" open onOpenChange …>          start-side glass card
 *     <PanelSegmented …/> <PanelSection …/> <PanelReadout …/>
 *   </PanelSide>
 *   <PanelHint items={[…]} />                          top-end pill, lg+ only
 *
 * Panels are positioned against the playground container. The playground
 * shell sets `--panel-top`, where the side card starts. Full playground pages
 * use `PlaygroundSide` (playground-side.tsx), which adds back, share and Ask AI.
 *
 * Styling lives in panel.module.css and uses theme tokens only, so dark and
 * light both work. Strings come from the caller (namespace `play.controls`).
 */

import {
  Fragment,
  useCallback,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import clsx from "clsx";
import { Info, Pause, Play, RotateCcw, SlidersHorizontal, X, type AppIcon } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { SceneRange } from "@/components/physics/_shared/scene-range";
import styles from "./panel.module.css";

/* ------------------------------------------------------------------ dock */

export function PanelDock({
  label,
  primary,
  children,
  moreLabel,
  lessLabel,
  className,
}: {
  /** aria-label of the toolbar. */
  label: string;
  /** Always visible (transport). */
  primary: ReactNode;
  /** Groups; collapsed behind a toggle on small screens. */
  children?: ReactNode;
  moreLabel: string;
  lessLabel: string;
  className?: string;
}) {
  const [collapsed, setCollapsed] = useState(true);
  const groupsId = useId();
  return (
    <div className={clsx(styles.dock, className)}>
      <div
        role="toolbar"
        aria-label={label}
        className={clsx(styles.glass, styles.dockInner, collapsed && styles.collapsed)}
      >
        <div className={styles.dockPrimary}>
          <div className="flex items-center gap-1">{primary}</div>
          {children ? (
            <Button
              variant="ghost"
              size="icon"
              className={styles.dockToggle}
              aria-expanded={!collapsed}
              aria-controls={groupsId}
              aria-label={collapsed ? moreLabel : lessLabel}
              onClick={() => setCollapsed((c) => !c)}
            >
              {collapsed ? <SlidersHorizontal size={15} aria-hidden="true" /> : <X size={15} aria-hidden="true" />}
            </Button>
          ) : null}
        </div>
        {children ? (
          <div id={groupsId} className={styles.dockGroups}>
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
}

/** One labelled control in the dock. `value` shows on the label's end side. */
export function PanelGroup({
  label,
  value,
  htmlFor,
  children,
  className,
}: {
  label?: ReactNode;
  value?: ReactNode;
  htmlFor?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx(styles.group, className)}>
      {label || value ? (
        <div className={styles.groupLabel}>
          {label ? htmlFor ? <label htmlFor={htmlFor}>{label}</label> : <span>{label}</span> : <span />}
          {value !== undefined ? <span className={styles.value} dir="ltr">{value}</span> : null}
        </div>
      ) : null}
      {children}
    </div>
  );
}

/** A tappable value (e.g. "2×" that resets to 1×). Put it in `PanelGroup.value`. */
export function PanelValueButton({
  children,
  onClick,
  label,
}: {
  children: ReactNode;
  onClick: () => void;
  label: string;
}) {
  return (
    <button type="button" className={styles.value} onClick={onClick} aria-label={label} title={label}>
      {children}
    </button>
  );
}

/* ------------------------------------------------------------- transport */

export function Transport({
  playing,
  onToggle,
  onReset,
  playLabel,
  pauseLabel,
  resetLabel,
  children,
}: {
  playing: boolean;
  onToggle: () => void;
  onReset: () => void;
  playLabel: string;
  pauseLabel: string;
  resetLabel: string;
  /** Extra transport buttons after reset. */
  children?: ReactNode;
}) {
  return (
    <>
      <Button
        variant="primary"
        size="icon"
        onClick={onToggle}
        aria-label={playing ? pauseLabel : playLabel}
        aria-pressed={playing}
      >
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" className="ms-0.5" />}
      </Button>
      <Button variant="ghost" size="icon" onClick={onReset} aria-label={resetLabel}>
        <RotateCcw size={15} aria-hidden="true" />
      </Button>
      {children}
    </>
  );
}

/* ---------------------------------------------------------------- slider */

const LOG_STEPS = 1000;
const SNAP_STEPS = 12;

export interface PanelSliderProps {
  id?: string;
  /** Accessible name (the visible label is on the PanelGroup). */
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  /** "log" gives equal travel per doubling (speed, mass). */
  scale?: "linear" | "log";
  /** Values the thumb snaps to (log scale only). */
  detents?: number[];
  /** Text for screen readers, e.g. "2×". */
  valueText?: string;
  className?: string;
}

/** Range slider on the site's `.scene-range` track, with a working fill. */
export function PanelSlider({
  id,
  label,
  value,
  min,
  max,
  step,
  onChange,
  scale = "linear",
  detents = [],
  valueText,
  className,
}: PanelSliderProps) {
  if (scale === "log") {
    const lmin = Math.log10(min);
    const lmax = Math.log10(max);
    const toSlider = (v: number) => Math.round(((Math.log10(v) - lmin) / (lmax - lmin)) * LOG_STEPS);
    const fromSlider = (s: number) => 10 ** (lmin + (s / LOG_STEPS) * (lmax - lmin));
    const clamped = Math.min(Math.max(value, min), max);
    return (
      <SceneRange
        id={id}
        aria-label={label}
        aria-valuetext={valueText}
        min={0}
        max={LOG_STEPS}
        step={1}
        value={toSlider(clamped)}
        className={clsx(styles.slider, className)}
        onChange={(e) => {
          const raw = Number(e.target.value);
          for (const d of detents) {
            if (Math.abs(toSlider(d) - raw) <= SNAP_STEPS) {
              onChange(d);
              return;
            }
          }
          // Two decimals is plenty and keeps URL state short.
          onChange(Math.round(fromSlider(raw) * 100) / 100);
        }}
      />
    );
  }
  return (
    <SceneRange
      id={id}
      aria-label={label}
      aria-valuetext={valueText}
      min={min}
      max={max}
      step={step}
      value={value}
      className={clsx(styles.slider, className)}
      onChange={(e) => onChange(Number(e.target.value))}
    />
  );
}

/* ---------------------------------------------------------------- switch */

export function PanelSwitch({
  label,
  checked,
  onChange,
}: {
  label: ReactNode;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <button type="button" role="switch" aria-checked={checked} className={styles.switch} onClick={() => onChange(!checked)}>
      <span>{label}</span>
      <span className={styles.track} aria-hidden="true" />
    </button>
  );
}

/* ----------------------------------------------------------- toggle card */

/**
 * A switch laid out as a white card: icon well, title, one line of text and
 * the track at the end. Same tile as the spacecraft picker.
 */
export function PanelToggleCard({
  icon: Icon,
  title,
  text,
  checked,
  onChange,
  accent,
}: {
  icon?: AppIcon;
  title: ReactNode;
  text?: ReactNode;
  checked: boolean;
  onChange: (next: boolean) => void;
  /** Tint of the icon and the on state; cyan by default. */
  accent?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      className={styles.toggleCard}
      style={accent ? ({ "--accent": accent } as CSSProperties) : undefined}
      onClick={() => onChange(!checked)}
    >
      {Icon ? (
        <span className={styles.toggleIcon} aria-hidden="true">
          <Icon size={16} />
        </span>
      ) : null}
      <span className={styles.toggleText}>
        <span className={styles.toggleTitle}>{title}</span>
        {text ? <span className={styles.toggleDesc}>{text}</span> : null}
      </span>
      <span className={styles.track} aria-hidden="true" />
    </button>
  );
}

/** A grid of cards (toggle cards, tiles) inside a section. */
export function PanelCardGrid({ columns = 1, children }: { columns?: 1 | 2; children: ReactNode }) {
  return (
    <div className={styles.cardGrid} style={{ "--card-cols": columns } as CSSProperties}>
      {children}
    </div>
  );
}

/** A white card inside a section, for a diagram, a table or a legend. */
export function PanelCard({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={clsx(styles.card, className)}>{children}</div>;
}

/* ------------------------------------------------------------- segmented */

export interface SegmentOption<T extends string> {
  value: T;
  label: ReactNode;
  /** Second line (grid layout only), e.g. a year. */
  meta?: ReactNode;
  /** Colour dot before the label. */
  swatch?: string;
  disabled?: boolean;
}

/**
 * A radiogroup of pills (inline) or tiles (`columns` set). Arrow keys move
 * the selection, as a native radio group would.
 */
export function PanelSegmented<T extends string>({
  label,
  value,
  options,
  onChange,
  columns,
  className,
}: {
  label: string;
  value: T;
  options: SegmentOption<T>[];
  onChange: (v: T) => void;
  /** Lay out as a grid of tiles with this many columns. */
  columns?: number;
  className?: string;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const enabled = options.filter((o) => !o.disabled);
  // With nothing selected the first option still has to be reachable by Tab.
  const tabStop = enabled.find((o) => o.value === value) ?? enabled[0];

  function onKey(e: KeyboardEvent<HTMLDivElement>) {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key) || enabled.length === 0) return;
    e.preventDefault();
    const rtl = getComputedStyle(e.currentTarget).direction === "rtl";
    const at = Math.max(0, enabled.findIndex((o) => o.value === value));
    let next = at;
    if (e.key === "Home") next = 0;
    else if (e.key === "End") next = enabled.length - 1;
    else {
      const delta =
        e.key === "ArrowDown" ? 1
        : e.key === "ArrowUp" ? -1
        : e.key === "ArrowRight" ? (rtl ? -1 : 1)
        : rtl ? 1 : -1;
      next = (at + delta + enabled.length) % enabled.length;
    }
    const target = enabled[next];
    onChange(target.value);
    refs.current[options.indexOf(target)]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label={label}
      onKeyDown={onKey}
      className={clsx(columns ? styles.segmentedGrid : styles.segmented, className)}
      style={columns ? ({ "--seg-cols": columns } as CSSProperties) : undefined}
    >
      {options.map((o, i) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={o === tabStop ? 0 : -1}
            disabled={o.disabled}
            onClick={() => onChange(o.value)}
            className={styles.segment}
          >
            {o.swatch ? (
              <span
                aria-hidden="true"
                className={styles.swatch}
                style={{ background: o.swatch, opacity: active ? 1 : 0.55 }}
              />
            ) : null}
            <span className="min-w-0">
              <span className="block truncate">{o.label}</span>
              {o.meta ? <span className="block text-[var(--color-fg-3)]">{o.meta}</span> : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* --------------------------------------------------------------- readout */

export interface ReadoutItem {
  label: ReactNode;
  /** Value; may contain a `<span ref>` the caller updates every frame. */
  value: ReactNode;
  /** Span both columns. */
  wide?: boolean;
}

export function PanelReadout({ items, columns = 2 }: { items: ReadoutItem[]; columns?: number }) {
  return (
    <dl className={styles.readout} style={{ "--readout-cols": columns } as CSSProperties}>
      {items.map((item, i) => (
        <div key={i} className={styles.readoutItem} style={item.wide ? { gridColumn: "1 / -1" } : undefined}>
          <dt>{item.label}</dt>
          <dd dir="ltr">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ------------------------------------------------------------ side card */

const PHONE_QUERY = "(max-width: 47.99rem)";

/**
 * Open state of a side card, remembered in localStorage under `storageKey`.
 * First visit: open on wider screens, closed on phones so the scene shows.
 * Playgrounds render client-only, so reading storage up front is safe.
 */
export function usePanelOpen(storageKey: string): [boolean, (open: boolean) => void] {
  const [open, setOpen] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const stored = window.localStorage.getItem(storageKey);
      if (stored !== null) return stored === "1";
    } catch {
      // storage blocked: fall through to the default
    }
    return !window.matchMedia(PHONE_QUERY).matches;
  });
  const change = useCallback(
    (next: boolean) => {
      setOpen(next);
      try {
        window.localStorage.setItem(storageKey, next ? "1" : "0");
      } catch {
        // storage blocked: the choice lasts for this visit
      }
    },
    [storageKey],
  );
  return [open, change];
}

export function PanelSide({
  title,
  open,
  onOpenChange,
  openLabel,
  closeLabel,
  children,
  className,
  headerStart,
  headerEnd,
  closedExtra,
  wide = false,
}: {
  title: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Text of the pill that reopens the card. */
  openLabel: string;
  closeLabel: string;
  children: ReactNode;
  className?: string;
  /** Optional control before the title (e.g. back link). */
  headerStart?: ReactNode;
  /** Optional controls between the title and the close button. */
  headerEnd?: ReactNode;
  /** Extra chrome shown next to the opener when the card is closed. */
  closedExtra?: ReactNode;
  /** Slightly wider card for denser teaching diagrams. */
  wide?: boolean;
}) {
  const headingId = useId();

  if (!open) {
    return (
      <div className={styles.sideOpener}>
        {closedExtra}
        <button
          type="button"
          onClick={() => onOpenChange(true)}
          aria-expanded={false}
          className={clsx(styles.glass, styles.opener)}
        >
          <Info size={14} aria-hidden="true" className="text-[var(--color-cyan)]" />
          {openLabel}
        </button>
      </div>
    );
  }

  return (
    <aside
      aria-labelledby={headingId}
      className={clsx(styles.glass, styles.side, wide && styles.sideWide, className)}
    >
      <div className={styles.sideHeader}>
        <div className={styles.sideHeaderLead}>
          {headerStart}
          <h2
            id={headingId}
            className="min-w-0 truncate font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]"
          >
            {title}
          </h2>
        </div>
        <div className={styles.sideHeaderTrail}>
          {headerEnd}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onOpenChange(false)}
            aria-label={closeLabel}
            aria-expanded
          >
            <X size={15} aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div className={styles.sideBody}>{children}</div>
    </aside>
  );
}

/** A sunken block inside the side card, with an optional cyan mono title. */
export function PanelSection({ title, children }: { title?: ReactNode; children: ReactNode }) {
  return (
    <section className={styles.section}>
      {title ? <h3 className={clsx(styles.sectionTitle, "mb-2")}>{title}</h3> : null}
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ hint */

/** Small glass pill of usage hints at the top end. Wide screens only. */
export function PanelHint({ items }: { items: ReactNode[] }) {
  return (
    <div className={clsx(styles.glass, styles.hint)}>
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 ? <i aria-hidden="true" className={styles.hintDot} /> : null}
          <span>{item}</span>
        </Fragment>
      ))}
    </div>
  );
}
