"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";
import { ArrowRight, CalendarDays, KeyRound, Mail, Pencil, Settings, Sparkles } from "@/components/ui/icons";
import { useTranslations } from "next-intl";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { OVER_PICTURE } from "./over-picture";
import { avatarUrlFor, type AvatarId, type CoverId } from "@/lib/profile/appearance";
import { ProfileEditor, type ProfileLook } from "./profile-editor";
import { coverTheme, ProfileAvatar, ProfileCover } from "./profile-look";
import styles from "./profile-card.module.css";

interface Props {
  tag: string;
  title: string;
  /** Full name or email: gives the initial when there is no picture. */
  displayName: string;
  ownAvatarUrl: string | null;
  avatarId: AvatarId;
  coverId: CoverId;
  planLabel: string;
  /** "Renews 14 January", "Ends 2 March", or null on the free plan. */
  planNote: string | null;
  /** Already formatted, so server and browser cannot disagree on the date. */
  memberSince: string | null;
  /** The sign-in provider: "google", "apple", "email"… */
  provider: string;
  /** The button beside Edit; a link to the account page when left out. Wrap its text in `data-label`. */
  action?: ReactNode;
  /** Shown on the account page itself: the sign-in fact then links nowhere. */
  onAccountPage?: boolean;
}

const KNOWN_PROVIDERS = ["google", "apple", "email"] as const;
type KnownProvider = (typeof KNOWN_PROVIDERS)[number];
const isKnown = (p: string): p is KnownProvider => (KNOWN_PROVIDERS as readonly string[]).includes(p);

/** The reader, on a background they choose, over a row of facts: first block of the dashboard and the account page. */
export function ProfileCard({
  tag,
  title,
  displayName,
  ownAvatarUrl,
  avatarId,
  coverId,
  planLabel,
  planNote,
  memberSince,
  provider,
  action,
  onAccountPage = false,
}: Props) {
  const t = useTranslations("dashboard.home");
  const [editing, setEditing] = useState(false);
  // What was just saved, shown at once; the server's answer follows.
  const [saved, setSaved] = useState<ProfileLook | null>(null);
  const look = saved ?? { avatarId, coverId };

  const providerName = isKnown(provider)
    ? t(`profile.providers.${provider}`)
    : provider.charAt(0).toUpperCase() + provider.slice(1);

  return (
    <header className={clsx(surface.shell, styles.frame)}>
      <div className={styles.card} data-theme={coverTheme(look.coverId)}>
        <ProfileCover id={look.coverId} sizes="(min-width: 1100px) 80vw, 100vw" priority />

        <button
          type="button"
          onClick={() => setEditing(true)}
          aria-label={t("profile.editPicture")}
          aria-haspopup="dialog"
          className={styles.avatarButton}
        >
          <ProfileAvatar url={avatarUrlFor(look.avatarId, ownAvatarUrl)} name={displayName} />
          <span aria-hidden="true" className={styles.avatarHint}>
            <Pencil size={18} />
          </span>
        </button>

        <div className={styles.text}>
          <div className={SECTION_TAG}>{tag}</div>
          <h1 className={styles.title}>{title}</h1>
        </div>

        <div className={styles.actions}>
          <Button
            onClick={() => setEditing(true)}
            aria-haspopup="dialog"
            aria-label={t("profile.edit")}
            className={OVER_PICTURE}
          >
            <Pencil size={14} aria-hidden="true" />
            <span data-label>{t("profile.edit")}</span>
          </Button>
          {action ?? (
            <Link
              href="/dashboard/account"
              aria-label={t("profile.settings")}
              className={buttonVariants({ className: clsx("nav-link", OVER_PICTURE) })}
            >
              <Settings size={14} aria-hidden="true" />
              <span data-label>{t("profile.settings")}</span>
            </Link>
          )}
        </div>
      </div>

      <dl className={styles.facts}>
        {memberSince ? (
          <Fact icon={<CalendarDays size={18} />} label={t("profile.joined")} value={memberSince} />
        ) : null}
        <Fact
          icon={<Sparkles size={18} />}
          label={t("profile.planLabel")}
          value={planLabel}
          note={planNote}
          href="/dashboard/billing"
        />
        <Fact
          icon={<ProviderIcon provider={provider} />}
          label={t("profile.signedInWith")}
          value={providerName}
          href={onAccountPage ? undefined : "/dashboard/account"}
          action={<SignOutButton variant="ghost" size="sm" className={styles.factAction} />}
        />
      </dl>

      {editing ? (
        <ProfileEditor
          title={title}
          displayName={displayName}
          ownAvatarUrl={ownAvatarUrl}
          initial={look}
          onClose={() => setEditing(false)}
          onSaved={(next) => {
            setSaved(next);
            setEditing(false);
          }}
        />
      ) : null}
    </header>
  );
}

function Fact({
  icon,
  label,
  value,
  note,
  href,
  action,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  note?: string | null;
  /** Makes the whole fact a link; the action stays its own button on top. */
  href?: string;
  /** A small button at the fact's end, e.g. Sign out beside the provider. */
  action?: ReactNode;
}) {
  const body = (
    <>
      {value}
      {note ? <span className={styles.factNote}>{note}</span> : null}
    </>
  );
  return (
    <div className={clsx(surface.card, styles.fact)} data-link={href ? "true" : undefined}>
      <span aria-hidden="true" className={styles.factIcon}>
        {icon}
      </span>
      <div className="min-w-0">
        <dt className={styles.factLabel}>{label}</dt>
        <dd className={styles.factValue}>
          {href ? (
            <Link href={href} className={clsx("nav-link", styles.factLink)}>
              {body}
            </Link>
          ) : (
            body
          )}
        </dd>
      </div>
      {action ? <div className={styles.factEnd}>{action}</div> : null}
      {href && !action ? (
        <ArrowRight size={14} aria-hidden="true" className={clsx(styles.factArrow, "rtl:-scale-x-100")} />
      ) : null}
    </div>
  );
}

/** Google's "G" in its own four colours, Apple's mark in one colour, a key for anything else. */
function ProviderIcon({ provider }: { provider: string }) {
  if (provider === "email") return <Mail size={18} />;
  if (provider === "google") {
    return (
      <svg viewBox="0 0 48 48" width={18} height={18} focusable="false">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
      </svg>
    );
  }
  if (provider === "apple") {
    return (
      <svg viewBox="0 0 24 24" width={17} height={17} fill="currentColor" focusable="false">
        <path d={APPLE} />
      </svg>
    );
  }
  return <KeyRound size={18} />;
}

const APPLE =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
