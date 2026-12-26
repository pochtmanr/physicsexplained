"use client";

import { usePathname } from "next/navigation";
import { isEmbedPath } from "@/lib/embed/paths";

/**
 * Renders its children everywhere except on the frame-only pages. Wraps the
 * cookie banner, and with it Google Analytics: a figure shown inside an
 * assistant's chat asks for no consent and loads no analytics.
 */
export function OutsideEmbed({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  if (isEmbedPath(pathname)) return null;
  return <>{children}</>;
}
