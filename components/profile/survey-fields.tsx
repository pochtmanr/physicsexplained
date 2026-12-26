"use client";

import { useId, useMemo, type ReactNode } from "react";
import clsx from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { branchIcon } from "@/components/ui/branch-icons";
import { Field, Input, Select } from "@/components/ui/field";
import { Check } from "@/components/ui/icons";
import { countryOptions } from "@/lib/profile/country-guess";
import {
  EXAM_MAX,
  FIELD_MAX,
  FIELD_SUGGESTIONS,
  GOALS,
  HEARD_FROM,
  LEVELS,
  ROLES,
  type Survey,
} from "@/lib/profile/survey";

/**
 * The profile questions, one group each. The welcome flow shows a few per
 * step; the account page shows them all in one dialog. Every group edits the
 * same `Survey` value through `onChange`.
 */

export interface SurveyFieldProps {
  value: Survey;
  onChange: (patch: Partial<Survey>) => void;
}

const CHIP =
  "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-start text-sm " +
  "border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[var(--color-fg-1)] " +
  "transition-[border-color,background-color,color] duration-[var(--duration-fast)] ease-out " +
  "hover:border-[var(--color-fg-3)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-0)] " +
  "aria-pressed:border-[var(--color-cyan)] aria-pressed:bg-[var(--color-accent-soft)] aria-pressed:text-[var(--color-fg-0)]";

const LEGEND = "text-base text-[var(--color-fg-0)]";
const HINT = "mt-1 text-sm text-[var(--color-fg-3)]";

function Group({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <fieldset className="min-w-0">
      <legend className={LEGEND}>{label}</legend>
      {hint ? <p className={HINT}>{hint}</p> : null}
      <div className="mt-3 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  );
}

function Chip({
  pressed,
  onClick,
  icon,
  children,
}: {
  pressed: boolean;
  onClick: () => void;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <button type="button" aria-pressed={pressed} onClick={onClick} className={CHIP}>
      {pressed ? <Check aria-hidden="true" size={14} className="shrink-0 text-[var(--color-cyan)]" /> : icon}
      <span>{children}</span>
    </button>
  );
}

/** Adds the item when it is missing, removes it when it is there. */
function toggled<T>(list: readonly T[], item: T): T[] {
  return list.includes(item) ? list.filter((x) => x !== item) : [...list, item];
}

export function RoleField({ value, onChange }: SurveyFieldProps) {
  const t = useTranslations("dashboard.survey.role");
  return (
    <Group label={t("label")}>
      {ROLES.map((role) => (
        <Chip
          key={role}
          pressed={value.role === role}
          onClick={() => onChange({ role: value.role === role ? null : role })}
        >
          {t(`options.${role}`)}
        </Chip>
      ))}
    </Group>
  );
}

export function LevelField({ value, onChange }: SurveyFieldProps) {
  const t = useTranslations("dashboard.survey.level");
  return (
    <fieldset className="min-w-0">
      <legend className={LEGEND}>{t("label")}</legend>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2 sm:grid-cols-3">
        {LEVELS.map((level) => {
          const pressed = value.level === level;
          return (
            <button
              key={level}
              type="button"
              aria-pressed={pressed}
              onClick={() => onChange({ level: pressed ? null : level })}
              className={clsx(CHIP, "!items-start !rounded-[var(--radius-tile)] flex-col !gap-1 !py-3")}
            >
              <span className="flex items-center gap-2 text-[var(--color-fg-0)]">
                {pressed ? <Check aria-hidden="true" size={14} className="shrink-0 text-[var(--color-cyan)]" /> : null}
                {t(`options.${level}`)}
              </span>
              <span className="text-xs leading-relaxed text-[var(--color-fg-2)]">{t(`hints.${level}`)}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function StudyField({ value, onChange }: SurveyFieldProps) {
  const t = useTranslations("dashboard.survey.field");
  const id = useId();
  return (
    <Field label={<span className={LEGEND}>{t("label")}</span>} htmlFor={id}>
      <Input
        id={id}
        value={value.field ?? ""}
        maxLength={FIELD_MAX}
        placeholder={t("placeholder")}
        autoComplete="off"
        onChange={(e) => onChange({ field: e.target.value || null })}
      />
      <div className="flex flex-wrap gap-2">
        {FIELD_SUGGESTIONS.map((key) => {
          const name = t(`suggestions.${key}`);
          return (
            <Chip key={key} pressed={value.field === name} onClick={() => onChange({ field: value.field === name ? null : name })}>
              {name}
            </Chip>
          );
        })}
      </div>
    </Field>
  );
}

export function BranchesField({ value, onChange, branches }: SurveyFieldProps & { branches: readonly string[] }) {
  const t = useTranslations("dashboard.survey.branches");
  return (
    <Group label={t("label")} hint={t("hint")}>
      {branches.map((slug) => {
        const Icon = branchIcon(slug);
        return (
          <Chip
            key={slug}
            pressed={value.branches.includes(slug)}
            onClick={() => onChange({ branches: toggled(value.branches, slug) })}
            icon={Icon ? <Icon aria-hidden="true" size={16} className="shrink-0 text-[var(--color-fg-2)]" /> : undefined}
          >
            {t.has(`names.${slug}`) ? t(`names.${slug}`) : slug}
          </Chip>
        );
      })}
    </Group>
  );
}

export function GoalsField({ value, onChange }: SurveyFieldProps) {
  const t = useTranslations("dashboard.survey");
  const id = useId();
  return (
    <div className="flex flex-col gap-4">
      <Group label={t("goals.label")} hint={t("goals.hint")}>
        {GOALS.map((goal) => (
          <Chip
            key={goal}
            pressed={value.goals.includes(goal)}
            onClick={() => {
              const goals = toggled(value.goals, goal);
              onChange(goals.includes("exam_prep") ? { goals } : { goals, exam: null });
            }}
          >
            {t(`goals.options.${goal}`)}
          </Chip>
        ))}
      </Group>
      {value.goals.includes("exam_prep") ? (
        <Field label={<span className={LEGEND}>{t("exam.label")}</span>} htmlFor={id}>
          <Input
            id={id}
            value={value.exam ?? ""}
            maxLength={EXAM_MAX}
            placeholder={t("exam.placeholder")}
            autoComplete="off"
            onChange={(e) => onChange({ exam: e.target.value || null })}
          />
        </Field>
      ) : null}
    </div>
  );
}

export function CountryField({ value, onChange, guessed = false }: SurveyFieldProps & { guessed?: boolean }) {
  const t = useTranslations("dashboard.survey.country");
  const locale = useLocale();
  const id = useId();
  const options = useMemo(() => countryOptions(locale), [locale]);
  return (
    <Field label={<span className={LEGEND}>{t("label")}</span>} htmlFor={id} hint={guessed ? t("hint") : undefined}>
      <Select
        id={id}
        value={value.country ?? ""}
        autoComplete="country"
        onChange={(e) => onChange({ country: e.target.value || null })}
        className="max-w-md"
      >
        <option value="">{t("none")}</option>
        {options.map(({ code, name }) => (
          <option key={code} value={code}>
            {name}
          </option>
        ))}
      </Select>
    </Field>
  );
}

export function HeardFromField({ value, onChange }: SurveyFieldProps) {
  const t = useTranslations("dashboard.survey.heardFrom");
  return (
    <Group label={t("label")}>
      {HEARD_FROM.map((source) => (
        <Chip
          key={source}
          pressed={value.heardFrom === source}
          onClick={() => onChange({ heardFrom: value.heardFrom === source ? null : source })}
        >
          {t(`options.${source}`)}
        </Chip>
      ))}
    </Group>
  );
}
