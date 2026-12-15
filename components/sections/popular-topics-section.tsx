import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BRANCHES } from "@/lib/content/branches";
import { SectionShell } from "./section-shell";
import surface from "./surface.module.css";
import styles from "./popular-topics.module.css";

/** Hand-picked: the topics people search for most. Unknown slugs are skipped. */
export const POPULAR_TOPIC_SLUGS = [
  "the-simple-pendulum",
  "newtons-three-laws",
  "vectors-and-projectile-motion",
  "energy-and-work",
  "momentum-and-collisions",
  "angular-momentum",
  "kepler",
  "universal-gravitation",
  "the-wave-equation",
  "doppler-and-shock-waves",
  "bernoullis-principle",
  "the-principle-of-least-action",
] as const;

/** A plain list of links to the most-read topics, for readers and for search engines. */
export async function PopularTopicsSection() {
  const t = await getTranslations("home.popularTopics");
  const items = (await getTranslations("home.topics")).raw("items") as Record<
    string,
    { title: string; subtitle: string; eyebrow: string } | undefined
  >;

  const topics = POPULAR_TOPIC_SLUGS.flatMap((slug) => {
    for (const branch of BRANCHES) {
      const topic = branch.topics.find((x) => x.slug === slug && x.status === "live");
      if (topic) {
        const item = items[slug];
        return [
          {
            slug,
            href: `/${branch.slug}/${slug}`,
            module: (item?.eyebrow ?? topic.eyebrow).split("·").pop()!.trim(),
            title: item?.title ?? topic.title,
            subtitle: item?.subtitle ?? topic.subtitle,
          },
        ];
      }
    }
    return [];
  });
  const total = BRANCHES.filter((b) => b.status === "live").reduce((n, b) => n + b.topics.length, 0);

  return (
    <SectionShell
      id="popular-topics"
      tag={t("tag")}
      title={
        <>
          {t("titleLead")}{" "}
          <span className="font-display italic text-[var(--color-cyan)]">{t("titleHighlight")}</span>
        </>
      }
      intro={t("intro")}
    >
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-3 xl:grid-cols-4">
        {topics.map((topic) => (
          <li key={topic.slug}>
            <Link href={topic.href} className={`${surface.card} ${styles.link}`}>
              <span className={styles.module}>{topic.module}</span>
              <span className={styles.title}>{topic.title}</span>
              <span className={styles.subtitle}>{topic.subtitle}</span>
            </Link>
          </li>
        ))}
        <li>
          <Link href="/branches" className={`${surface.card} ${styles.link} ${styles.all}`}>
            <span className={styles.title}>
              {t("allTopics")} <span aria-hidden="true" className={styles.arrow}>→</span>
            </span>
            <span className={styles.module}>{t("allTopicsMeta", { count: total })}</span>
          </Link>
        </li>
      </ul>
    </SectionShell>
  );
}
