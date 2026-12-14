import { useTranslations } from "next-intl";
import { PICTURE_LINK, PictureCard } from "@/components/content/picture-card";
import { splitCaption } from "@/lib/content/figure-caption";
import type { TermPart } from "@/lib/content/term-article-blocks";
import { figureAnchor, figureIdFromTag } from "@/lib/saved/keys";

export interface TermPictureSource {
  src: string;
  /** A drawing is shown whole on its own ground; a photo fills the frame. */
  drawing: boolean;
}

/** A picture in a dictionary article, with a link to the figure that shows it at work. */
export function TermPicture({
  picture,
  part,
}: {
  picture: TermPictureSource;
  part: Extract<TermPart, { kind: "picture" }>;
}) {
  const t = useTranslations("common.pages.dictionary");
  const { title, text } = splitCaption(part.caption);
  const [width, height] = part.size;
  const figureId = part.works ? figureIdFromTag(part.works) : null;
  return (
    <PictureCard
      src={picture.src}
      width={width}
      height={height}
      alt={title}
      title={title}
      text={text}
      fit={picture.drawing ? "contain" : "cover"}
      focus={part.focus}
    >
      {figureId ? (
        <a href={`#${figureAnchor(figureId)}`} className={PICTURE_LINK}>
          {t("pictureWorks", { figure: part.works! })}
        </a>
      ) : null}
    </PictureCard>
  );
}
