import { KillSwitchBanner } from "@/components/ask/kill-switch-banner";

/**
 * The chat fills the frame's page area exactly, so the transcript scrolls
 * inside it and the composer stays at the foot. Sign-in, the chat list and
 * the side menu come from the signed-in layout above.
 */
export default function AskLayout({ children }: { children: React.ReactNode }) {
  const enabled = process.env.ASK_ENABLED === "true";
  return (
    <main className="flex h-[calc(100dvh-var(--nav-h))] min-h-0 w-full min-w-0 flex-col overflow-hidden md:h-[calc(100dvh-var(--nav-h)-1.5rem)]">
      {!enabled && <KillSwitchBanner />}
      {children}
    </main>
  );
}
