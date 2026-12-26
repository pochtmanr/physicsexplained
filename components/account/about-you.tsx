"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { clearSurveyAnswers, saveSurveyAnswers } from "@/app/actions/profile";
import { DashSection } from "@/components/dashboard/dash-page";
import {
  BranchesField,
  CountryField,
  GoalsField,
  HeardFromField,
  LevelField,
  RoleField,
  StudyField,
} from "@/components/profile/survey-fields";
import surface from "@/components/sections/surface.module.css";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { Pencil } from "@/components/ui/icons";
import { hasAnswers, type Survey } from "@/lib/profile/survey";
import { Notice } from "./notice";
import { SettingRow } from "./site-settings";

const CARD = clsx(surface.card, "h-full px-4 py-1 md:px-5 md:py-2");

/**
 * The reader's optional profile answers on the account page, with a dialog
 * that edits or clears them. The same questions as the welcome flow.
 */
export function AboutYou({ survey, branches }: { survey: Survey; branches: readonly string[] }) {
  const t = useTranslations("dashboard.aboutYou");
  const tSurvey = useTranslations("dashboard.survey");
  const locale = useLocale();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Survey>(survey);
  const [pending, setPending] = useState(false);
  const [note, setNote] = useState<"saved" | "cleared" | null>(null);
  const [failed, setFailed] = useState(false);

  const countryName = useMemo(() => {
    if (!survey.country) return null;
    try {
      return new Intl.DisplayNames([locale], { type: "region" }).of(survey.country) ?? survey.country;
    } catch {
      return survey.country;
    }
  }, [survey.country, locale]);

  const list = new Intl.ListFormat(locale, { style: "long", type: "conjunction" });
  const rows: [keyof Survey, string | null][] = [
    ["role", survey.role ? tSurvey(`role.options.${survey.role}`) : null],
    ["level", survey.level ? tSurvey(`level.options.${survey.level}`) : null],
    ["field", survey.field],
    [
      "branches",
      survey.branches.length
        ? list.format(survey.branches.map((b) => (tSurvey.has(`branches.names.${b}`) ? tSurvey(`branches.names.${b}`) : b)))
        : null,
    ],
    ["goals", survey.goals.length ? list.format(survey.goals.map((g) => tSurvey(`goals.options.${g}`))) : null],
    ...(survey.goals.includes("exam_prep") ? ([["exam", survey.exam]] as [keyof Survey, string | null][]) : []),
    ["country", countryName],
    ["heardFrom", survey.heardFrom ? tSurvey(`heardFrom.options.${survey.heardFrom}`) : null],
  ];

  const start = () => {
    setDraft(survey);
    setFailed(false);
    setOpen(true);
  };

  const run = async (action: () => Promise<{ ok: boolean }>, done: "saved" | "cleared") => {
    setPending(true);
    setFailed(false);
    let ok = false;
    try {
      ok = (await action()).ok;
    } catch {
      ok = false;
    }
    setPending(false);
    if (!ok) return setFailed(true);
    setOpen(false);
    setNote(done);
    router.refresh();
  };

  const answered = hasAnswers(survey);

  return (
    <DashSection
      title={t("title")}
      action={
        <Button variant="ghost" size="sm" onClick={start} aria-haspopup="dialog">
          <Pencil size={14} aria-hidden="true" />
          {answered ? t("edit") : t("add")}
        </Button>
      }
    >
      <div className={CARD}>
        <p className="pt-3 text-sm leading-relaxed text-[var(--color-fg-2)]">{answered ? t("text") : t("empty")}</p>
        {note ? (
          <Notice tone="mint" className="mt-3">
            {t(note)}
          </Notice>
        ) : null}
        {answered ? (
          <dl className="mt-1">
            {rows.map(([key, value], i) => (
              <SettingRow key={key} label={t(`rows.${key}`)} last={i === rows.length - 1}>
                <span className={clsx("min-w-0 text-end", !value && "text-[var(--color-fg-3)]")}>{value ?? t("notSet")}</span>
              </SettingRow>
            ))}
          </dl>
        ) : (
          <div className="pb-3" />
        )}
      </div>

      <Dialog
        open={open}
        onClose={() => (pending ? undefined : setOpen(false))}
        title={t("title")}
        description={tSurvey("optional")}
        variant="sheet"
        size="lg"
        closeLabel={t("close")}
        footer={
          <>
            {answered ? (
              <Button
                variant="danger"
                size="hero"
                disabled={pending}
                onClick={() => void run(clearSurveyAnswers, "cleared")}
                className="md:me-auto"
              >
                {t("clear")}
              </Button>
            ) : null}
            <Button variant="ghost" size="hero" disabled={pending} onClick={() => setOpen(false)}>
              {t("cancel")}
            </Button>
            <Button variant="primary" size="hero" disabled={pending} onClick={() => void run(() => saveSurveyAnswers(draft), "saved")}>
              {pending ? t("saving") : t("save")}
            </Button>
          </>
        }
      >
        <div className="flex flex-col gap-7 pt-2">
          {failed ? <Notice tone="red">{t("error")}</Notice> : null}
          <RoleField value={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} />
          <LevelField value={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} />
          <StudyField value={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} />
          <BranchesField value={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} branches={branches} />
          <GoalsField value={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} />
          <CountryField value={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} />
          <HeardFromField value={draft} onChange={(p) => setDraft((d) => ({ ...d, ...p }))} />
        </div>
      </Dialog>
    </DashSection>
  );
}
