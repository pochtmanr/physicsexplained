"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";
import { CalendarDays, KeyRound, Mail, Pencil, Settings, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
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
            <Pencil size={18} strokeWidth={1.6} />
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
            <Pencil size={14} strokeWidth={1.6} aria-hidden="true" />
            <span data-label>{t("profile.edit")}</span>
          </Button>
          {action ?? (
            <Link
              href="/dashboard/account"
              aria-label={t("profile.settings")}
              className={buttonVariants({ className: clsx("nav-link", OVER_PICTURE) })}
            >
              <Settings size={14} strokeWidth={1.6} aria-hidden="true" />
              <span data-label>{t("profile.settings")}</span>
            </Link>
          )}
        </div>
      </div>

      <dl className={styles.facts}>
        {memberSince ? (
          <Fact icon={<CalendarDays size={16} strokeWidth={1.6} />} label={t("profile.joined")} value={memberSince} />
        ) : null}
        <Fact
          icon={<Sparkles size={16} strokeWidth={1.6} />}
          label={t("profile.planLabel")}
          value={planLabel}
          note={planNote}
        />
        <Fact
          icon={<ProviderIcon provider={provider} />}
          label={t("profile.signedInWith")}
          value={providerName}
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

function Fact({ icon, label, value, note }: { icon: ReactNode; label: string; value: string; note?: string | null }) {
  return (
    <div className={clsx(surface.card, styles.fact)}>
      <span aria-hidden="true" className={styles.factIcon}>
        {icon}
      </span>
      <div className="min-w-0">
        <dt className={styles.factLabel}>{label}</dt>
        <dd className={styles.factValue}>
          {value}
          {note ? <span className={styles.factNote}>{note}</span> : null}
        </dd>
      </div>
    </div>
  );
}

/** Brand marks in one colour (Simple Icons, CC0); a key for anything else. */
function ProviderIcon({ provider }: { provider: string }) {
  if (provider === "email") return <Mail size={16} strokeWidth={1.6} />;
  if (provider === "google" || provider === "apple") {
    return (
      <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" focusable="false">
        <path d={provider === "google" ? GOOGLE : APPLE} />
      </svg>
    );
  }
  return <KeyRound size={16} strokeWidth={1.6} />;
}

const GOOGLE =
  "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z";
const APPLE =
  "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701";
