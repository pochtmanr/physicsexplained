"use client";
import { ArrowRight } from "@/components/ui/icons";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { SECTION_TITLE } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";

const PROMPTS = [
  "Explain Noether's theorem like I'm 16",
  "Show me a pendulum losing energy to damping",
  "What's the difference between a capacitor and a conductor?",
  "Plot y = sin(x)/x from -10 to 10",
  "Why do planets move in ellipses?",
  "What is isochronism?",
];

function greetingFor(hour: number): string {
  if (hour < 5) return "Good night";
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export function EmptyState({
  onPick,
  userName,
}: {
  /** Puts the question in the message box; the reader sends it. */
  onPick: (q: string) => void;
  userName: string | null;
}) {
  const [greeting, setGreeting] = useState<string>(() => greetingFor(new Date().getHours()));
  useEffect(() => {
    setGreeting(greetingFor(new Date().getHours()));
  }, []);

  return (
    <div className="mx-auto w-full max-w-3xl px-2 text-center">
      <h1
        className={clsx(
          SECTION_TITLE,
          "!mt-0 !text-2xl md:!text-3xl xl:!text-4xl [@media(max-height:480px)]:!text-xl",
        )}
      >
        {greeting}
        {userName ? (
          <>
            {" "}
            <span className="font-display italic text-[var(--color-cyan)]">
              {userName}
            </span>
          </>
        ) : null}
        , what do you want to learn today?
      </h1>
      {/* Two columns where the conversation is wide enough (the chat screen is
          the container), one column of the first four where it is not; none on a
          screen too short to show them above the message box. */}
      <div className="mt-6 grid grid-cols-1 gap-2 text-start md:mt-8 @2xl:grid-cols-2 [@media(max-height:560px)]:hidden">
        {PROMPTS.map((p, i) => (
          <button
            key={p}
            type="button"
            onClick={() => onPick(p)}
            className={clsx(
              surface.card,
              "group min-h-11 items-center gap-3 px-4 py-2.5 text-start",
              i < 4 ? "flex" : "hidden @2xl:flex",
              "hover:border-[var(--color-cyan)] hover:shadow-[0_18px_44px_-22px_color-mix(in_srgb,var(--color-cyan)_45%,transparent)]",
              "focus-visible:border-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]",
            )}
          >
            <span className="min-w-0 flex-1 text-sm leading-snug text-[var(--color-fg-1)] transition-colors duration-[var(--duration-fast)] group-hover:text-[var(--color-fg-0)]">
              {p}
            </span>
            <span
              aria-hidden="true"
              className="shrink-0 text-[var(--color-fg-3)] transition-colors duration-[var(--duration-fast)] group-hover:text-[var(--color-cyan)] rtl:-scale-x-100"
            >
              <ArrowRight size={14} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
