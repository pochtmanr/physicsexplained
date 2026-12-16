"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { BookOpenText } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";

interface BranchIntroButtonProps {
  /** Button text, e.g. "Introduction". */
  label: string;
  /** Dialog heading: the branch name. */
  title: string;
  /** Small line above the heading. */
  eyebrow: string;
  /** aria-label of the dialog's close button. */
  closeLabel: string;
  /** The introduction, one string per paragraph. */
  paragraphs: readonly string[];
  /** The branch's animated figure, shown in a well at the top of the dialog. */
  figure?: ReactNode;
}

/**
 * The "Introduction" button in a branch hero. It opens a dialog with a short
 * encyclopedic introduction to the branch: its scope, its history and the
 * order of its modules, under the branch's animated figure. The text is translated on the server and passed in.
 */
export function BranchIntroButton({
  label,
  title,
  eyebrow,
  closeLabel,
  paragraphs,
  figure,
}: BranchIntroButtonProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        variant="secondary"
        size="sm"
        className="self-start"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
      >
        <BookOpenText size={16} aria-hidden="true" />
        {label}
      </Button>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        title={title}
        eyebrow={eyebrow}
        closeLabel={closeLabel}
        size="lg"
        variant="sheet"
        media={
          figure ? (
            <div className={clsx(surface.well, "relative h-40 overflow-hidden md:h-56")}>
              <div className="absolute inset-4">{figure}</div>
            </div>
          ) : undefined
        }
      >
        <div className="space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-base leading-relaxed text-[var(--color-fg-1)]">
              {p}
            </p>
          ))}
        </div>
      </Dialog>
    </>
  );
}
