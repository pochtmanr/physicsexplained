"use client";

import { useState, type ReactNode } from "react";
import clsx from "clsx";
import { Pencil, Settings } from "lucide-react";
import { useTranslations } from "next-intl";
import { SECTION_TAG } from "@/components/sections/section-shell";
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
  /** Already formatted, so server and browser cannot disagree on the date. */
  memberSince: string | null;
  /** The button beside Edit; a link to the account page when left out. */
  action?: ReactNode;
}

/** The reader, on a background they choose: first card of the dashboard and the account page. */
export function ProfileCard({
  tag,
  title,
  displayName,
  ownAvatarUrl,
  avatarId,
  coverId,
  planLabel,
  memberSince,
  action,
}: Props) {
  const t = useTranslations("dashboard.home");
  const [editing, setEditing] = useState(false);
  // What was just saved, shown at once; the server's answer follows.
  const [saved, setSaved] = useState<ProfileLook | null>(null);
  const look = saved ?? { avatarId, coverId };

  return (
    <header className={styles.card} data-theme={coverTheme(look.coverId)}>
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
        <h1 className="mt-2 text-3xl leading-[1.1] tracking-tight break-words text-[var(--color-fg-0)] md:text-4xl">
          {title}
        </h1>
        <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--color-fg-1)]">
          <span>{t("profile.plan", { plan: planLabel })}</span>
          {memberSince ? (
            <>
              <span aria-hidden="true" className="size-1 rounded-full bg-[var(--color-fg-3)]" />
              <span>{t("profile.memberSince", { date: memberSince })}</span>
            </>
          ) : null}
        </p>
      </div>

      <div className={styles.actions}>
        <Button onClick={() => setEditing(true)} aria-haspopup="dialog" className={OVER_PICTURE}>
          <Pencil size={13} strokeWidth={1.6} aria-hidden="true" />
          {t("profile.edit")}
        </Button>
        {action ?? (
          <Link href="/dashboard/account" className={buttonVariants({ className: clsx("nav-link", OVER_PICTURE) })}>
            <Settings size={13} strokeWidth={1.6} aria-hidden="true" />
            {t("profile.settings")}
          </Link>
        )}
      </div>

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
