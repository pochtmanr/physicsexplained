"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { finishWelcome, saveSurveyAnswers } from "@/app/actions/profile";
import { Notice } from "@/components/account/notice";
import {
  BranchesField,
  CountryField,
  GoalsField,
  HeardFromField,
  LevelField,
  RoleField,
  StudyField,
} from "@/components/profile/survey-fields";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Atom, Bookmark, Sparkles, Target, type AppIcon } from "@/components/ui/icons";
import { guessCountry } from "@/lib/profile/country-guess";
import type { Survey } from "@/lib/profile/survey";

const STEPS = ["intro", "about", "interests", "last"] as const;

/** What the account gives, each with a picture of the product. */
const CARDS: readonly { id: "save" | "train" | "ask" | "app"; Icon: AppIcon; src: string; fit: string }[] = [
  { id: "save", Icon: Bookmark, src: "/images/app/ipad-topic.avif", fit: "object-top" },
  { id: "train", Icon: Target, src: "/images/welcome/train.avif", fit: "object-top" },
  { id: "ask", Icon: Sparkles, src: "/images/welcome/ask.avif", fit: "object-bottom" },
  { id: "app", Icon: Atom, src: "/images/app/duo-playground.webp", fit: "object-center" },
];

/**
 * The welcome flow shown once after the first sign-in: what the account gives,
 * then three short steps of optional questions. Continue saves the step's
 * answers; any way out (Finish, Skip for now, skipping the last step) marks
 * the flow as seen and goes on to where the reader was heading.
 */
export function WelcomeFlow({
  name,
  next,
  branches,
  initial,
}: {
  /** The reader's first name, when the sign-in provider gave one. */
  name: string | null;
  /** Where to go afterwards: a path on this site, already checked on the server. */
  next: string;
  /** The site's branch slugs, in order. */
  branches: readonly string[];
  initial: Survey;
}) {
  const t = useTranslations("dashboard.welcome");
  const tSurvey = useTranslations("dashboard.survey");
  const locale = useLocale();
  const [index, setIndex] = useState(0);
  const [survey, setSurvey] = useState<Survey>(initial);
  const [guessed, setGuessed] = useState(false);
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const step = STEPS[index];
  const change = (patch: Partial<Survey>) => {
    if ("country" in patch) setGuessed(false);
    setSurvey((s) => ({ ...s, ...patch }));
  };

  // Preselect a country from what the browser already tells every site.
  useEffect(() => {
    if (initial.country) return;
    let zone: string | undefined;
    try {
      zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    } catch {
      zone = undefined;
    }
    const guess = guessCountry(zone, navigator.languages ?? [], locale);
    if (guess) {
      setSurvey((s) => (s.country ? s : { ...s, country: guess }));
      setGuessed(true);
    }
  }, [initial.country, locale]);

  // Each step starts at its heading, for a keyboard and for a screen reader.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headingRef.current?.focus();
    window.scrollTo({ top: 0 });
  }, [index]);

  const leave = () => window.location.assign(next);

  /** Marks the flow as seen, with the last answers when there are any, and leaves. */
  const finish = async (answers?: Partial<Survey>) => {
    setPending(true);
    try {
      await finishWelcome(answers);
    } catch {
      /* the server sets a cookie so the flow does not come straight back */
    }
    leave();
  };

  const answersOf = (which: (typeof STEPS)[number]): Partial<Survey> =>
    which === "about"
      ? { role: survey.role, level: survey.level, field: survey.field }
      : which === "interests"
        ? { branches: survey.branches, goals: survey.goals, exam: survey.exam }
        : { country: survey.country, heardFrom: survey.heardFrom };

  const onContinue = async () => {
    if (step === "last") return finish(answersOf("last"));
    if (step !== "intro") {
      setPending(true);
      try {
        const res = await saveSurveyAnswers(answersOf(step));
        setFailed(!res.ok);
      } catch {
        setFailed(true);
      }
      setPending(false);
    }
    setIndex((i) => i + 1);
  };

  const onSkip = () => {
    if (step === "last") return void finish();
    setIndex((i) => i + 1);
  };

  const title =
    step === "intro" ? (name ? t("intro.title", { name }) : t("intro.titlePlain")) : t(`${step}.title`);

  return (
    <div className={clsx(surface.shell, "relative z-10 flex w-full max-w-[56rem] flex-col gap-2 p-2 md:p-3")}>
      <div className="flex items-center justify-between gap-4 px-2 pt-2 md:px-3">
        <p className={SECTION_TAG}>{t("progress", { step: index + 1, total: STEPS.length })}</p>
        <div className="flex gap-1.5" aria-hidden="true">
          {STEPS.map((id, i) => (
            <span
              key={id}
              className={clsx(
                "h-1.5 w-8 rounded-full transition-colors duration-[var(--duration-base)]",
                i <= index ? "bg-[var(--color-cyan)]" : "bg-[var(--color-fg-4)]",
              )}
            />
          ))}
        </div>
      </div>

      <div className={clsx(surface.card, "p-5 md:p-8")}>
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="text-2xl leading-tight tracking-tight text-[var(--color-fg-0)] outline-none md:text-3xl"
        >
          {title}
        </h1>
        <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-[var(--color-fg-2)]">{t(`${step}.text`)}</p>

        {step === "intro" ? (
          <>
            <ul className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-2 md:gap-3">
              {CARDS.map(({ id, Icon, src, fit }) => (
                <li
                  key={id}
                  className={clsx(surface.tray, "flex min-w-0 items-center gap-3 p-2 sm:flex-col sm:items-stretch sm:gap-0")}
                >
                  <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-[var(--radius-tile)] bg-[#0b0e14] sm:aspect-[16/9] sm:w-auto">
                    <Image src={src} alt="" fill sizes="(min-width: 640px) 400px, 96px" className={clsx("object-cover", fit)} />
                  </div>
                  <div className="min-w-0 py-1 pe-2 sm:px-3 sm:pt-4 sm:pb-3">
                    <p className="flex items-center gap-2 text-base text-[var(--color-fg-0)]">
                      <Icon aria-hidden="true" size={16} className="shrink-0 text-[var(--color-cyan)]" />
                      {t(`intro.cards.${id}.title`)}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-fg-2)]">{t(`intro.cards.${id}.text`)}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-5 max-w-[60ch] text-sm leading-relaxed text-[var(--color-fg-2)]">{t("intro.next")}</p>
          </>
        ) : (
          <div className="mt-7 flex flex-col gap-7">
            {step === "about" ? (
              <>
                <RoleField value={survey} onChange={change} />
                <LevelField value={survey} onChange={change} />
                <StudyField value={survey} onChange={change} />
              </>
            ) : null}
            {step === "interests" ? (
              <>
                <BranchesField value={survey} onChange={change} branches={branches} />
                <GoalsField value={survey} onChange={change} />
              </>
            ) : null}
            {step === "last" ? (
              <>
                <CountryField value={survey} onChange={change} guessed={guessed} />
                <HeardFromField value={survey} onChange={change} />
              </>
            ) : null}
            <p className="text-xs leading-relaxed text-[var(--color-fg-3)]">{tSurvey("optional")}</p>
          </div>
        )}

        {failed ? (
          <Notice tone="amber" className="mt-5">
            {t("error")}
          </Notice>
        ) : null}
      </div>

      <div className="flex flex-col-reverse gap-2 px-1 pb-1 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {index > 0 ? (
            <Button variant="ghost" size="cta" disabled={pending} onClick={() => setIndex((i) => i - 1)} className="flex-1 sm:flex-none">
              <ArrowLeft aria-hidden="true" size={16} className="rtl:-scale-x-100" />
              {t("back")}
            </Button>
          ) : null}
          <Button
            variant="ghost"
            size="cta"
            disabled={pending}
            onClick={step === "intro" ? () => void finish() : onSkip}
            className="flex-1 sm:flex-none"
          >
            {step === "intro" ? t("skipAll") : t("skip")}
          </Button>
        </div>
        <Button variant="primary" size="cta" disabled={pending} onClick={() => void onContinue()} data-autofocus>
          {pending ? t("saving") : step === "last" ? t("finish") : t("continue")}
          {pending ? null : <ArrowRight aria-hidden="true" size={16} className="rtl:-scale-x-100" />}
        </Button>
      </div>
    </div>
  );
}
