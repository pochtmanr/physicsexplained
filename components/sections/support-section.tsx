import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { SUPPORT_PRODUCTS, storePlatforms } from "@/components/support/products";
import { PrimaryProductLink } from "@/components/support/primary-product-link";
import { SectionShell } from "./section-shell";
import surface from "./surface.module.css";

export async function SupportSection() {
  const t = await getTranslations("home.support");
  const tStores = await getTranslations("common.stores");

  return (
    <SectionShell
      id="support"
      layout="split-end"
      tag={t("tag")}
      title={t("title")}
      titleClassName="uppercase"
      intro={t("body")}
    >
      <div className="grid gap-2 sm:grid-cols-2 md:gap-3">
        {SUPPORT_PRODUCTS.map((product) => {
          const stores = storePlatforms(product);
          return (
            <div key={product.key} className={`${surface.card} h-full p-5 md:p-6`}>
              <div className="flex items-start gap-4">
                <Image
                  src={product.logo}
                  alt=""
                  width={44}
                  height={44}
                  className="size-11 shrink-0 rounded-lg border border-[var(--color-fg-4)] object-cover"
                />
                <div className="min-w-0">
                  {/* Primary link: web site by default, the visitor's store on phones and tablets. */}
                  <PrimaryProductLink
                    links={product.links}
                    ctaLabels={{
                      web: t(`products.${product.key}.cta.web`),
                      ios: product.links.ios ? tStores("iosCta") : undefined,
                      android: product.links.android
                        ? tStores("androidCta")
                        : undefined,
                    }}
                    className="group block"
                    ctaClassName="mt-2 block font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-3)] transition-colors group-hover:text-[var(--color-cyan)]"
                  >
                    <span className="flex items-center gap-1.5 text-[var(--color-fg-0)]">
                      <span className="text-sm font-medium transition-colors group-hover:text-[var(--color-cyan)]">
                        {product.name}
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        size={14}
                        strokeWidth={1.5}
                        className="shrink-0 text-[var(--color-fg-3)] transition-colors group-hover:text-[var(--color-cyan)]"
                      />
                    </span>
                    <span className="mt-1.5 block text-sm leading-snug text-[var(--color-fg-2)]">
                      {t(`products.${product.key}.description`)}
                    </span>
                  </PrimaryProductLink>
                  {stores.length > 0 && (
                    <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 border-t border-[var(--color-fg-4)]/40 pt-3">
                      {stores.map((platform) => (
                        <li key={platform}>
                          <a
                            href={product.links[platform]}
                            target="_blank"
                            rel="noopener"
                            className="text-xs text-[var(--color-fg-2)] underline decoration-[var(--color-fg-4)] underline-offset-4 transition-colors hover:text-[var(--color-cyan)]"
                          >
                            {tStores(platform, { name: product.name })}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionShell>
  );
}
