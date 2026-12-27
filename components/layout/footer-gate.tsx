"use client";
import { usePathname } from "next/navigation";

const HIDDEN_SEGMENTS = ["ask", "dashboard", "present", "handout", "embed"];

export function FooterGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const segments = pathname.split("/").filter(Boolean);
  // A running simulation fills the window; the pages about it scroll and keep the footer.
  const running = segments.at(-1) === "run" && segments.includes("play");
  const hide = running || segments.some((s) => HIDDEN_SEGMENTS.includes(s));
  if (hide) return null;
  return <>{children}</>;
}
