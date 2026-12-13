"use client";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { SECTION_TAG, SECTION_TITLE } from "@/components/sections/section-shell";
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
  onPick: (q: string) => void;
  userName: string | null;
}) {
  const [greeting, setGreeting] = useState<string>(() => greetingFor(new Date().getHours()));
  useEffect(() => {
    setGreeting(greetingFor(new Date().getHours()));
  }, []);

  return (
    <div className="mx-auto w-full max-w-3xl px-4 text-center">
      <div className={SECTION_TAG}>Physics.Ask</div>
      <h1 className={clsx(SECTION_TITLE, "!text-3xl md:!text-4xl")}>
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
      <div className={clsx(surface.tray, "mt-10 hidden p-2 text-start md:block md:p-3")}>
        <div className="grid grid-cols-2 gap-2 md:gap-3">
          {PROMPTS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onPick(p)}
              className={clsx(
                surface.card,
                "group flex min-h-16 items-start gap-3 px-4 py-3.5 text-start",
                "hover:border-[var(--color-cyan)] hover:shadow-[0_18px_44px_-22px_color-mix(in_srgb,var(--color-cyan)_45%,transparent)]",
                "focus-visible:border-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]",
              )}
            >
              <span className="min-w-0 flex-1 text-sm leading-relaxed text-[var(--color-fg-1)] transition-colors duration-[var(--duration-fast)] group-hover:text-[var(--color-fg-0)]">
                {p}
              </span>
              <span
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-[var(--color-fg-3)] transition-colors duration-[var(--duration-fast)] group-hover:text-[var(--color-cyan)] rtl:-scale-x-100"
              >
                →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
