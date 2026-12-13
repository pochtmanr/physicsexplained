import { getTranslations } from "next-intl/server";
import { getTrainGroups, type TrainGroup } from "./catalogue";

/** The training groups with topic titles in `locale`, where a translation exists. */
export async function getLocalizedTrainGroups(locale: string): Promise<TrainGroup[]> {
  const t = await getTranslations({ locale, namespace: "home.topics" });
  const items = t.raw("items") as Record<string, { title?: string } | undefined>;
  return getTrainGroups().map((g) => ({
    ...g,
    topicTitle: items[g.topicSlug]?.title ?? g.topicTitle,
  }));
}
