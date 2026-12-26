import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { BRANCHES } from "@/lib/content/branches";
import { IconTitle, SectionShell } from "./section-shell";
import { Star, ArrowRight } from "@/components/ui/icons";
import surface from "./surface.module.css";
import styles from "./popular-topics.module.css";

/**
 * Hand-picked: the topics people search for most. Unknown slugs are skipped.
 * Seven, so that with the "all topics" card they fill two rows of four; at
 * three to a row the last two are left out, for two rows of three.
 */
export const POPULAR_TOPIC_SLUGS = [
  "the-simple-pendulum",
  "newtons-three-laws",
  "vectors-and-projectile-motion",
  "energy-and-work",
  "momentum-and-collisions",
  "angular-momentum",
  "kepler",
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
      title={<IconTitle icon={Star}>{t("title")}</IconTitle>}
      intro={t("intro")}
    >
      <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:gap-3 lg:grid-cols-3 xl:grid-cols-4">
        {topics.map((topic, i) => (
          <li key={topic.slug} className={i >= 5 ? "lg:max-xl:hidden" : undefined}>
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
              {t("allTopics")} <span aria-hidden="true" className={styles.arrow}><ArrowRight size="1em" className="inline-block align-[-0.125em]" /></span>
            </span>
            <span className={styles.module}>{t("allTopicsMeta", { count: total })}</span>
          </Link>
        </li>
      </ul>
    </SectionShell>
  );
}
