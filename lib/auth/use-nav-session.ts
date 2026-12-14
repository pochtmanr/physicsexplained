"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";
import { resolveAvatarUrl } from "@/lib/profile/appearance";
import { hasSessionCookie } from "./session-cookie";

export interface NavAccountInfo {
  name: string;
  email: string | null;
  avatarUrl: string | null;
}

/**
 * Who is signed in, for the navbar and the phone menu.
 *
 * The session is read in the browser, not on the server: the layout these sit
 * in is statically generated, and reading cookies there would make every page
 * dynamic. The Supabase client is only downloaded when a session cookie exists.
 *
 * `account` is undefined until known, null when signed out.
 */
export function useNavSession(): {
  account: NavAccountInfo | null | undefined;
  /** Look at the cookie again, e.g. after signing out. */
  recheck: () => void;
} {
  const pathname = usePathname();
  const [account, setAccount] = useState<NavAccountInfo | null | undefined>(undefined);
  const [hasCookie, setHasCookie] = useState<boolean | undefined>(undefined);

  const recheck = useCallback(() => setHasCookie(hasSessionCookie()), []);

  // Re-checked on navigation, so signing in is picked up without a reload.
  useEffect(() => {
    setHasCookie(hasSessionCookie());
  }, [pathname]);

  useEffect(() => {
    if (hasCookie === undefined) return;
    if (!hasCookie) {
      setAccount(null);
      return;
    }
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    import("@/lib/supabase-browser")
      .then(({ createClient }) => {
        if (cancelled) return;
        const supabase = createClient();
        const apply = (
          user: { email?: string; user_metadata?: Record<string, unknown> } | null | undefined,
        ) => {
          if (cancelled) return;
          if (!user) return setAccount(null);
          const meta = user.user_metadata ?? {};
          const fullName = typeof meta.full_name === "string" ? meta.full_name : null;
          setAccount({
            name: fullName ?? user.email ?? "",
            email: user.email ?? null,
            avatarUrl: resolveAvatarUrl(meta),
          });
        };
        supabase.auth.getSession().then(({ data }) => apply(data.session?.user));
        const { data } = supabase.auth.onAuthStateChange((_event, session) => apply(session?.user));
        unsubscribe = () => data.subscription.unsubscribe();
      })
      .catch(() => {
        // Client unavailable (missing env, blocked script): show the sign-in link.
        if (!cancelled) setAccount(null);
      });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [hasCookie]);

  return { account, recheck };
}
