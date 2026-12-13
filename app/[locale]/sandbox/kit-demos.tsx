"use client";

import { useState } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Field, Input } from "@/components/ui/field";
import {
  PanelDock,
  PanelGroup,
  PanelReadout,
  PanelSection,
  PanelSegmented,
  PanelSide,
  PanelSlider,
  PanelSwitch,
  PanelValueButton,
  Transport,
} from "@/components/playgrounds/_panel";
import surface from "@/components/sections/surface.module.css";

/** Dialogs: a centred card, a bottom sheet and a destructive confirm. */
export function DialogDemo() {
  const [open, setOpen] = useState<null | "center" | "sheet" | "danger">(null);
  const close = () => setOpen(null);

  return (
    <div className="flex flex-col gap-3 md:flex-row md:flex-wrap">
      <Button variant="secondary" size="cta-row" onClick={() => setOpen("center")}>
        Open dialog
      </Button>
      <Button variant="ghost" size="cta-row" onClick={() => setOpen("sheet")}>
        Open sheet
      </Button>
      <Button variant="danger" size="cta-row" onClick={() => setOpen("danger")}>
        Open danger confirm
      </Button>

      <Dialog
        open={open === "center" || open === "sheet"}
        onClose={close}
        variant={open === "sheet" ? "sheet" : "center"}
        eyebrow="§ Sandbox"
        title="Name this pendulum"
        description="A dialog with a field in its body and actions in the footer. Esc, the backdrop or the close button dismiss it."
        closeLabel="Close"
        footer={
          <>
            <Button variant="ghost" size="cta-row" onClick={close}>
              Cancel
            </Button>
            <Button variant="primary" size="cta-row" onClick={close}>
              Save
            </Button>
          </>
        }
      >
        <Field label="Name" htmlFor="sandbox-dialog-name" hint="Shown in the scene's caption.">
          <Input id="sandbox-dialog-name" data-autofocus placeholder="Foucault" />
        </Field>
      </Dialog>

      <Dialog
        open={open === "danger"}
        onClose={close}
        tone="danger"
        size="sm"
        title="Delete all saved scenes?"
        description="This cannot be undone."
        footer={
          <>
            <Button variant="ghost" size="cta-row" onClick={close}>
              Keep them
            </Button>
            <Button variant="danger-solid" size="cta-row" onClick={close}>
              Delete
            </Button>
          </>
        }
      />
    </div>
  );
}

type Model = "small" | "full" | "damped";

/** The playground control kit in a static frame, with local state only. */
export function PanelDemo() {
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);
  const [length, setLength] = useState(1.2);
  const [trail, setTrail] = useState(true);
  const [vectors, setVectors] = useState(false);
  const [model, setModel] = useState<Model>("full");
  const [sideOpen, setSideOpen] = useState(true);

  const period = 2 * Math.PI * Math.sqrt(length / 9.81);

  return (
    <div className={clsx(surface.well, "relative h-[34rem] overflow-hidden md:h-[30rem]")}>
      <div
        aria-hidden="true"
        className="absolute inset-0 grid place-items-center font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]"
      >
        {playing ? "Running" : "Paused"} · {speed}× · L = {length.toFixed(2)} m
      </div>

      <PanelSide
        title="Pendulum"
        open={sideOpen}
        onOpenChange={setSideOpen}
        openLabel="Details"
        closeLabel="Close details"
      >
        <PanelSection title="Model">
          <PanelSegmented<Model>
            label="Model"
            value={model}
            onChange={setModel}
            options={[
              { value: "small", label: "Small angle" },
              { value: "full", label: "Full" },
              { value: "damped", label: "Damped" },
            ]}
          />
        </PanelSection>
        <PanelSection title="Readout">
          <PanelReadout
            items={[
              { label: "Period", value: `${period.toFixed(2)} s` },
              { label: "Length", value: `${length.toFixed(2)} m` },
              { label: "Speed", value: `${speed}×`, wide: true },
            ]}
          />
        </PanelSection>
      </PanelSide>

      <PanelDock
        label="Pendulum controls"
        moreLabel="More controls"
        lessLabel="Fewer controls"
        primary={
          <Transport
            playing={playing}
            onToggle={() => setPlaying((p) => !p)}
            onReset={() => {
              setSpeed(1);
              setLength(1.2);
            }}
            playLabel="Play"
            pauseLabel="Pause"
            resetLabel="Reset"
          />
        }
      >
        <PanelGroup
          label="Speed"
          htmlFor="sandbox-speed"
          value={
            <PanelValueButton label="Reset speed to 1×" onClick={() => setSpeed(1)}>
              {speed}×
            </PanelValueButton>
          }
        >
          <PanelSlider
            id="sandbox-speed"
            label="Speed"
            value={speed}
            min={0.25}
            max={4}
            scale="log"
            detents={[0.5, 1, 2]}
            valueText={`${speed}×`}
            onChange={setSpeed}
          />
        </PanelGroup>
        <PanelGroup label="Length" htmlFor="sandbox-length" value={`${length.toFixed(2)} m`}>
          <PanelSlider
            id="sandbox-length"
            label="Length"
            value={length}
            min={0.2}
            max={3}
            step={0.05}
            valueText={`${length.toFixed(2)} m`}
            onChange={setLength}
          />
        </PanelGroup>
        <PanelGroup>
          <PanelSwitch label="Trail" checked={trail} onChange={setTrail} />
          <PanelSwitch label="Vectors" checked={vectors} onChange={setVectors} />
        </PanelGroup>
      </PanelDock>
    </div>
  );
}
