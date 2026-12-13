import clsx from "clsx";
import Image from "next/image";
import { Heart } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SUPPORT_PRODUCTS, storePlatforms } from "@/components/support/products";
import { PrimaryProductLink } from "@/components/support/primary-product-link";
import surface from "@/components/sections/surface.module.css";

/**
 * Compact "from our team" promo rendered under the Terms group in the essay
 * sidebar. A card in the AsideLinks tray, with the same rounded rows.
 */
export async function SupportAside() {
  const t = await getTranslations("common.aside");
  const tStores = await getTranslations("common.stores");

  return (
    <div className={clsx(surface.card, "p-1.5")}>
      <h3 className="flex px-2.5 pt-2 pb-1.5 items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
        <Heart aria-hidden="true" size={12} strokeWidth={1.5} />
        {t("fromOurTeam")}
      </h3>
      <ul>
        {SUPPORT_PRODUCTS.map((product) => {
          const stores = storePlatforms(product);
          const label = t(`products.${product.key}`);
          return (
            <li
              key={product.key}
              className="flex items-start gap-2.5 rounded-[calc(var(--radius-tile)-4px)] px-2.5 py-2 transition-colors hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] motion-reduce:transition-none"
            >
              <Image
                src={product.logo}
                alt=""
                width={20}
                height={20}
                className="mt-0.5 size-5 shrink-0 rounded-md border border-[var(--color-fg-4)] object-cover"
              />
              <div className="min-w-0">
                <PrimaryProductLink
                  links={product.links}
                  ctaLabels={{ web: label }}
                  className="group block"
                  ctaClassName="block font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]"
                >
                  <span className="block text-sm leading-tight text-[var(--color-fg-1)] transition-colors group-hover:text-[var(--color-cyan)]">
                    {product.name}
                  </span>
                </PrimaryProductLink>
                {stores.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5">
                    {stores.map((platform) => (
                      <a
                        key={platform}
                        href={product.links[platform]}
                        target="_blank"
                        rel="noopener"
                        aria-label={tStores(platform, { name: product.name })}
                        className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)] underline decoration-[var(--color-fg-4)] underline-offset-2 transition-colors hover:text-[var(--color-cyan)]"
                      >
                        {tStores(`${platform}Short`)}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
