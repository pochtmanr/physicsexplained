"use client";
import { useRef, useState, type RefObject } from "react";
import { Paperclip, X, FileText, ArrowRight } from "@/components/ui/icons";
import clsx from "clsx";
import { Button } from "@/components/ui/button";

interface ComposerProps {
  value: string;
  onChange: (v: string) => void;
  onSubmit: () => void;
  disabled?: boolean;
  /** The message box, for a caller that puts text in it and moves the cursor there. */
  inputRef?: RefObject<HTMLTextAreaElement | null>;
}

type AttachKind = "image" | "pdf";
interface Attachment {
  file: File;
  kind: AttachKind;
  url: string | null; // object URL for images, null for PDFs
}

const ACCEPT = "image/png,image/jpeg,image/webp,image/gif,application/pdf";

function detectKind(f: File): AttachKind | null {
  if (f.type.startsWith("image/")) return "image";
  if (f.type === "application/pdf" || f.name.toLowerCase().endsWith(".pdf")) return "pdf";
  return null;
}

export function Composer({
  value, onChange, onSubmit, disabled = false, inputRef,
}: ComposerProps) {
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!disabled && value.trim()) onSubmit();
    }
  };

  const onPickFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const kind = detectKind(f);
    if (!kind) {
      e.target.value = "";
      return;
    }
    if (attachment?.url) URL.revokeObjectURL(attachment.url);
    setAttachment({
      file: f,
      kind,
      url: kind === "image" ? URL.createObjectURL(f) : null,
    });
    e.target.value = "";
  };

  const removeAttachment = () => {
    if (attachment?.url) URL.revokeObjectURL(attachment.url);
    setAttachment(null);
  };

  const canSend = !disabled && value.trim().length > 0;

  return (
    <div
      className={clsx(
        "flex flex-col rounded-[var(--radius-tray)] border",
        "border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)]",
        "transition-[border-color,box-shadow] duration-[var(--duration-fast)] ease-out",
        "focus-within:border-[var(--color-cyan)] focus-within:ring-4 focus-within:ring-[color-mix(in_srgb,var(--color-cyan)_18%,transparent)]",
      )}
    >
      {attachment && (
        <div className="m-2 mb-0 flex items-center gap-3 rounded-[var(--radius-tile)] bg-[var(--color-surface-3)] p-2 pe-3">
          <div className="relative shrink-0">
            {attachment.kind === "image" && attachment.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={attachment.url}
                alt={attachment.file.name}
                className="h-12 w-12 rounded-[10px] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-[10px] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)]">
                <FileText size={20} className="text-[var(--color-cyan-dim)]" aria-hidden="true" />
              </div>
            )}
            <Button
              variant="icon"
              size="icon"
              onClick={removeAttachment}
              aria-label="Remove attachment"
              className="absolute -top-1.5 -end-1.5 !h-5 !w-5 bg-[var(--color-surface-1)]"
            >
              <X size={10} aria-hidden="true" />
            </Button>
          </div>
          <div className="min-w-0 flex-1">
            <div className="truncate text-xs text-[var(--color-fg-1)]">
              {attachment.file.name}
            </div>
            <div className="mt-0.5 ui-eyebrow text-[10px] text-[var(--color-fg-3)]">
              {attachment.kind === "pdf" ? "PDF · " : "Image · "}
              Preview only · backend wiring pending
            </div>
          </div>
        </div>
      )}

      <textarea
        ref={inputRef}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKey}
        placeholder={disabled ? "Waiting for response…" : "Ask a physics question…"}
        rows={2}
        maxLength={4000}
        readOnly={disabled}
        autoFocus
        className="min-h-[64px] max-h-[min(240px,30dvh)] w-full resize-none border-0 bg-transparent px-4 pt-3 pb-1 text-base text-[var(--color-fg-0)] placeholder:text-[var(--color-fg-3)] focus:outline-none md:text-sm [@media(max-height:480px)]:min-h-[40px] [@media(max-height:480px)]:pt-2"
      />
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        onChange={onPickFile}
      />

      <div className="flex items-center gap-2 px-2 pb-2">
        <Button
          variant="icon"
          size="icon-lg"
          onClick={() => fileInputRef.current?.click()}
          disabled={disabled}
          title="Attach image or PDF"
          aria-label="Attach image or PDF"
          className="shrink-0"
        >
          <Paperclip size={15} aria-hidden="true" />
        </Button>

        <span className="hidden min-w-0 truncate ui-eyebrow text-[10px] text-[var(--color-fg-3)] md:inline-block [@media(max-height:480px)]:!hidden">
          Enter to send · Shift+Enter newline
        </span>

        <Button
          variant="primary"
          size="icon-lg"
          onClick={onSubmit}
          disabled={!canSend}
          aria-label={disabled ? "Sending" : "Send"}
          title={disabled ? "Sending…" : "Send"}
          className="ms-auto shrink-0"
        >
          <ArrowRight
            size={16}
            aria-hidden="true"
            className="transition-transform duration-[180ms] ease-out group-hover:translate-x-0.5 group-disabled:translate-x-0 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
          />
        </Button>
      </div>
    </div>
  );
}
