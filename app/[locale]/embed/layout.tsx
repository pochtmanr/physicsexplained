import { EMBED_THEME_SCRIPT } from "@/lib/embed/paths";

/**
 * Frame-only pages: one figure or one playground, shown inside the connector's
 * widget in Claude and ChatGPT. The locale layout leaves out the site chrome
 * and the cookie banner for these paths (nav-gate, footer-gate, outside-embed),
 * and only these paths may be framed (lib/security/response-headers.mjs).
 *
 * Nothing here may read a session, cookies or the account: the frame is a
 * cross-site one, where storage is partitioned or blocked.
 */
export default function EmbedLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EMBED_THEME_SCRIPT }} />
      {children}
    </>
  );
}
