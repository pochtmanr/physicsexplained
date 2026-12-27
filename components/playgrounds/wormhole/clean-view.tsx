"use client";
import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Circle, Pause, Play, X } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { PanelSegmented, PanelSwitch } from "@/components/playgrounds/_panel";
import type { Aspect } from "./record";
import styles from "./wormhole.module.css";

const HIDE_AFTER_MS = 2200;

/** The only chrome of the clean view: a bar that leaves when the pointer rests. */
export function CleanBar({
  aspect,
  captions,
  story,
  playing,
  recording,
  recordable,
  onAspect,
  onCaptions,
  onToggle,
  onRecord,
  onExit,
}: {
  aspect: Aspect;
  captions: boolean;
  story: boolean;
  playing: boolean;
  recording: boolean;
  recordable: boolean;
  onAspect: (aspect: Aspect) => void;
  onCaptions: (on: boolean) => void;
  onToggle: () => void;
  onRecord: () => void;
  onExit: () => void;
}) {
  const t = useTranslations("play.wormhole.clean");
  const tControls = useTranslations("play.controls");
  const [awake, setAwake] = useState(true);
  useEffect(() => {
    let timer = setTimeout(() => setAwake(false), HIDE_AFTER_MS);
    const wake = () => {
      setAwake(true);
      clearTimeout(timer);
      timer = setTimeout(() => setAwake(false), HIDE_AFTER_MS);
    };
    const events = ["pointermove", "pointerdown", "keydown", "focusin"] as const;
    for (const name of events) window.addEventListener(name, wake);
    return () => {
      clearTimeout(timer);
      for (const name of events) window.removeEventListener(name, wake);
    };
  }, []);
  return (
    <div className={styles.cleanBar} data-awake={awake || undefined}>
      <PanelSegmented<Aspect>
        label={t("frame")}
        value={aspect}
        onChange={onAspect}
        options={(["free", "16:9", "9:16", "1:1"] as const).map((id) => ({ value: id, label: id === "free" ? t("free") : <span dir="ltr">{id}</span>, disabled: recording }))}
      />
      {story ? <PanelSwitch label={t("captions")} checked={captions} onChange={onCaptions} /> : null}
      <Button variant="ghost" size="icon" onClick={onToggle} aria-label={playing ? tControls("pause") : tControls("play")}>
        {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
      </Button>
      {recordable ? (
        <Button variant="ghost" size="sm" onClick={onRecord} aria-pressed={recording}>
          <Circle size={13} filled aria-hidden="true" className="text-[#ff4d4d]" />
          {t(recording ? "stop" : "record")}
        </Button>
      ) : null}
      <Button variant="ghost" size="icon" onClick={onExit} aria-label={t("exit")} title={t("exit")}>
        <X size={15} aria-hidden="true" />
      </Button>
    </div>
  );
}
