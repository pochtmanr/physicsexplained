import { SearchCommand } from "@/components/search/search-command";
import { NavShell } from "./nav-shell";

/**
 * Site chrome at the top of every page: the floating pill nav (see
 * nav-shell.tsx) and the search dialog it opens. The dialog sits beside the
 * nav, not inside it, because the nav's band ignores pointer events so the
 * page stays clickable around the pill.
 */
export function Nav() {
  return (
    <>
      <NavShell />
      <SearchCommand />
    </>
  );
}
