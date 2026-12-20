import { useTranslations } from "next-intl";
import type { ImageCredit as Credit } from "@/lib/content/physicist-portraits";

const LINK =
  "nav-link underline decoration-[var(--color-fg-4)] underline-offset-2 transition-colors hover:text-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none";

/** "Justus Sustermans, 1636. Public domain", linked to the source. */
export function ImageCredit({ source }: { source: Credit }) {
  const t = useTranslations("common.pages.physicists");
  const license =
    source.license === "Public domain"
      ? t("publicDomain")
      : source.license === "Copyrighted free use"
        ? t("freeUse")
        : source.license === "No known copyright restrictions"
          ? t("noKnownRestrictions")
          : source.license;
  return (
    <span className="text-xs leading-snug text-[var(--color-fg-3)]">
      <a
        href={source.sourceUrl}
        target="_blank"
        rel="noreferrer"
        title={t("imageSource")}
        className={LINK}
      >
        <bdi>{source.credit}</bdi>
      </a>
      {". "}
      {source.licenseUrl ? (
        <a href={source.licenseUrl} target="_blank" rel="license noreferrer" className={LINK}>
          <bdi>{license}</bdi>
        </a>
      ) : (
        license
      )}
      {source.modified ? `. ${t("modified")}` : null}
    </span>
  );
}
