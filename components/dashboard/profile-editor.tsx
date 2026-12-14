"use client";

import { useId, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { Notice } from "@/components/account/notice";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import {
  AVATAR_KEY,
  AVATARS,
  avatarUrlFor,
  COVER_KEY,
  COVERS,
  OWN_AVATAR,
  type AvatarId,
  type CoverId,
} from "@/lib/profile/appearance";
import { coverTheme, ProfileAvatar, ProfileCover } from "./profile-look";
import styles from "./profile-card.module.css";

export interface ProfileLook {
  avatarId: AvatarId;
  coverId: CoverId;
}

interface Props {
  title: string;
  displayName: string;
  ownAvatarUrl: string | null;
  initial: ProfileLook;
  onClose: () => void;
  onSaved: (look: ProfileLook) => void;
}

/** Choose the picture and background, with a preview. Nothing is kept until Save. */
export function ProfileEditor({ title, displayName, ownAvatarUrl, initial, onClose, onSaved }: Props) {
  const t = useTranslations("dashboard.home.editor");
  const router = useRouter();
  const [look, setLook] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [failed, setFailed] = useState(false);

  const save = async () => {
    setSaving(true);
    setFailed(false);
    try {
      // Through the browser client, so the navbar hears about it at once.
      const { createClient } = await import("@/lib/supabase-browser");
      const { error } = await createClient().auth.updateUser({
        data: { [AVATAR_KEY]: look.avatarId, [COVER_KEY]: look.coverId },
      });
      if (error) throw error;
    } catch (e) {
      console.error("[profile]", e);
      setFailed(true);
      setSaving(false);
      return;
    }
    onSaved(look);
    // The side menu's picture comes from the server.
    router.refresh();
  };

  const close = () => {
    if (!saving) onClose();
  };

  const avatarLabel = (id: AvatarId) =>
    id === OWN_AVATAR ? t(ownAvatarUrl ? "ownPhoto" : "ownInitial") : t(`avatars.${id}`);

  return (
    <Dialog
      open
      onClose={close}
      title={t("title")}
      description={t("text")}
      variant="sheet"
      size="lg"
      closeLabel={t("close")}
      footer={
        <>
          <Button onClick={close} disabled={saving} size="hero">
            {t("cancel")}
          </Button>
          <Button variant="primary" onClick={save} disabled={saving} size="hero">
            {saving ? t("saving") : t("save")}
          </Button>
        </>
      }
    >
      <div aria-hidden="true" className={styles.preview} data-theme={coverTheme(look.coverId)}>
        <ProfileCover id={look.coverId} sizes="52rem" />
        <ProfileAvatar url={avatarUrlFor(look.avatarId, ownAvatarUrl)} name={displayName} />
        <span className="min-w-0 truncate text-xl tracking-tight text-[var(--color-fg-0)]">{title}</span>
      </div>

      <fieldset disabled={saving} className="mt-5 min-w-0">
        <legend className={styles.legend}>{t("picture")}</legend>
        <div className={styles.avatars}>
          {AVATARS.map((id) => (
            <Choice
              key={id}
              group="avatar"
              label={avatarLabel(id)}
              checked={look.avatarId === id}
              onChoose={() => setLook((l) => ({ ...l, avatarId: id }))}
            >
              <ProfileAvatar url={avatarUrlFor(id, ownAvatarUrl)} name={displayName} className={styles.choiceAvatar} />
            </Choice>
          ))}
        </div>
      </fieldset>

      <fieldset disabled={saving} className="mt-5 min-w-0">
        <legend className={styles.legend}>{t("background")}</legend>
        <div className={styles.covers}>
          {COVERS.map(({ id }) => (
            <Choice
              key={id}
              group="cover"
              label={t(`covers.${id}`)}
              checked={look.coverId === id}
              onChoose={() => setLook((l) => ({ ...l, coverId: id }))}
            >
              <span className={styles.choiceCover}>
                <ProfileCover id={id} sizes="13rem" />
              </span>
            </Choice>
          ))}
        </div>
      </fieldset>

      {failed ? (
        <Notice tone="red" className="mt-4">
          {t("failed")}
        </Notice>
      ) : null}
    </Dialog>
  );
}

/** One option: a real radio button, so arrow keys and screen readers work. */
function Choice({
  group,
  label,
  checked,
  onChoose,
  children,
}: {
  group: string;
  label: string;
  checked: boolean;
  onChoose: () => void;
  children: ReactNode;
}) {
  const id = useId();
  return (
    <label htmlFor={id} className={styles.choice}>
      <input
        id={id}
        type="radio"
        name={`profile-${group}`}
        checked={checked}
        onChange={onChoose}
        className="sr-only"
      />
      <span className={styles.swatch}>
        {children}
        <span aria-hidden="true" className={styles.tick}>
          <Check size={12} strokeWidth={2.5} />
        </span>
      </span>
      <span className={styles.choiceLabel}>{label}</span>
    </label>
  );
}
