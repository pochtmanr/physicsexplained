import { Fragment, type ReactNode } from "react";
import { PICTURE_LINK, PictureCard } from "@/components/content/picture-card";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import type { ExhibitFigure } from "@/lib/content/physicist-exhibits";
import { ImageCredit } from "./image-credit";

/**
 * Blocks of an article with its pictures among them. `figures[i].at` is the
 * index of the block a picture belongs to; its card comes right after it.
 */
export function FigureFlow({
  blocks,
  figures,
  locale,
  termLinks,
}: {
  blocks: readonly ReactNode[];
  figures: readonly ExhibitFigure[];
  locale: Locale;
  /** The link text for each dictionary term a picture names. */
  termLinks: ReadonlyMap<string, string>;
}) {
  return blocks.map((block, i) => (
    <Fragment key={i}>
      {block}
      {figures
        .filter((figure) => Math.min(figure.at, blocks.length - 1) === i)
        .map((figure) => {
          const termLink = figure.term ? termLinks.get(figure.term) : undefined;
          return (
            // The whole picture, never cropped: these are documents and diagrams.
            <PictureCard
              key={figure.src}
              src={figure.src}
              width={figure.width}
              height={figure.height}
              alt={figure.alt[locale]}
              title={figure.title[locale]}
              text={figure.caption[locale]}
              source={figure.source}
              fit="contain"
            >
              {termLink ? (
                <Link href={`/dictionary/${figure.term}`} className={PICTURE_LINK}>
                  {termLink}
                </Link>
              ) : null}
              <span className="mt-3 block">
                <ImageCredit source={figure.source} />
              </span>
            </PictureCard>
          );
        })}
    </Fragment>
  ));
}
