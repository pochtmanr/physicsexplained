"use client";
import { usePathname } from "next/navigation";

// Class mode and the handout are a slide deck and a sheet of paper: no site chrome.
// The pages under /embed are a single figure inside an assistant's chat.
const HIDDEN_SEGMENTS: string[] = ["present", "handout", "embed"];

export function NavGate({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const segments = pathname.split("/").filter(Boolean);
  const hide = segments.some((s) => HIDDEN_SEGMENTS.includes(s));
  if (hide) return null;
  return <>{children}</>;
}
