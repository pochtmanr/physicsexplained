"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { clsx } from "clsx";
import {
  BookOpen,
  Dumbbell,
  ChevronDown,
  ChevronRight,
  Gamepad2,
  GitBranch,
  Menu,
  Sparkles,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { BRANCHES } from "@/lib/content/branches";
import { useNavSession } from "@/lib/auth/use-nav-session";
import { useHoverIntent } from "@/lib/hooks/use-hover-intent";
import { useScrollDirection } from "@/lib/hooks/use-scroll-direction";
import { recordVisit, useRecentTopics } from "@/lib/nav/recent";
import {
  buildNavTree,
  findTopic,
  locateBranch,
  nextLiveTopic,
  locateTopic,
  type NavLabels,
  type NavLocation,
} from "@/lib/nav/tree";
import { SearchTrigger } from "@/components/search/search-trigger";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "./logo";
import { MobileSheet } from "./mobile-nav";
import { NavAccount } from "./nav-account";
import { NavMenuBranches } from "./nav-menu-branches";
import { NavPanel } from "./nav-panel";
import { ThemeToggle } from "./theme-toggle";
import styles from "./nav.module.css";

// Full-height app screens: the pill stays put there.
const PINNED_ROUTES = /^\/(ask|play|dashboard)(\/|$)/;

const PANEL_ID = "nav-panel-branches";

/**
 * The site nav: a floating pill with a drill-down menu of every topic.
 *
 *   < 900     logo · search · menu (opens the sheet)
 *   900–1023  every destination as an icon
 *   1024+     the same destinations with their labels
 *
 * What makes it more than a row of links:
 *   - The branches menu opens on hover (with a short delay) or on click,
 *     which pins it.
 *   - On a topic page, once the reader is into the text, the links give way to
 *     branch › module › topic and a reading-progress line.
 *   - Elsewhere it slides away while scrolling down and returns on the way up.
 *   - It remembers recently read topics, in this browser only.
 */
export function NavShell() {
  const t = useTranslations("common.nav");
  const tBranches = useTranslations("home.branches");
  const tTopics = useTranslations("home.topics");
  const pathname = usePathname();

  const tree = useMemo(
    () =>
      buildNavTree(BRANCHES, {
        branches: tBranches.raw("items") as NavLabels["branches"],
        modules: tTopics.raw("modules") as NavLabels["modules"],
        topics: tTopics.raw("items") as NavLabels["topics"],
      }),
    [tBranches, tTopics],
  );

  const location = useMemo(() => locateTopic(tree, pathname), [tree, pathname]);
  const currentBranch = useMemo(() => locateBranch(tree, pathname), [tree, pathname]);

  /* ---- Recently read ---------------------------------------------------- */

  const recentRaw = useRecentTopics();
  const { recent, next } = useMemo(() => {
    const resolved = recentRaw
      .map((r) => findTopic(tree, r.branch, r.topic))
      .filter((r): r is NavLocation => r !== null && r.topic.live);
    return {
      // The page being read is not something to "continue".
      recent: resolved.filter((r) => r.topic.href !== location?.topic.href),
      next: resolved[0] ? nextLiveTopic(tree, resolved[0]) : null,
    };
  }, [recentRaw, tree, location]);

  useEffect(() => {
    if (location?.topic.live) recordVisit(location.branch.slug, location.topic.slug);
  }, [location]);

  /* ---- Menus ------------------------------------------------------------ */

  // null: closed. `pinned` is true once the reader clicked it open.
  const [menu, setMenu] = useState<{ pinned: boolean } | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const { enter: hoverEnter, leave: hoverExit, cancel: hoverCancel } = useHoverIntent();

  const navRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const crumbsRef = useRef<HTMLButtonElement>(null);
  // Set when the menu is opened from the keyboard: focus goes into the panel.
  const focusPanel = useRef(false);

  const closeMenu = useCallback(() => {
    hoverCancel();
    setMenu(null);
  }, [hoverCancel]);
  const closeSheet = useCallback(() => setSheetOpen(false), []);

  // Hover opens after a pause and never unpins a menu the reader clicked open.
  const hoverOpen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hoverEnter(() => setMenu((m) => m ?? { pinned: false }));
  };
  const hoverLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    hoverExit(() => setMenu((m) => (m?.pinned ? m : null)));
  };
  // Click: open and pin; a second click on a pinned menu closes it. A click
  // with no pointer (Enter or Space) also moves focus into the panel.
  const toggle = (fromKeyboard = false) => {
    hoverCancel();
    focusPanel.current = fromKeyboard;
    setMenu((m) => (m?.pinned ? null : { pinned: true }));
  };
  const onTriggerKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowDown") return;
    e.preventDefault();
    hoverCancel();
    focusPanel.current = true;
    setMenu({ pinned: true });
  };

  useEffect(() => {
    if (!menu) return;
    // The menu and the account popover are never open together.
    setAccountOpen(false);
    if (!focusPanel.current) return;
    focusPanel.current = false;
    const panel = document.getElementById(PANEL_ID);
    (
      panel?.querySelector<HTMLElement>('[data-nav-row][data-active="true"]') ??
      panel?.querySelector<HTMLElement>("[data-nav-row]")
    )?.focus();
  }, [menu]);

  const onAccountOpenChange = useCallback(
    (open: boolean) => {
      if (open) {
        hoverCancel();
        setMenu(null);
      }
      setAccountOpen(open);
    },
    [hoverCancel],
  );

  // The panel only exists from 900px up; narrowing past that closes the menu.
  useEffect(() => {
    if (!menu) return;
    const wide = window.matchMedia("(min-width: 900px)");
    const onChange = () => !wide.matches && closeMenu();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [menu, closeMenu]);

  // Any navigation closes whatever is open, including back/forward.
  useEffect(() => {
    closeMenu();
    setSheetOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!menu) return;
    // pointerdown covers mouse, touch and pen; focusin covers tabbing away.
    const onOutside = (e: Event) => {
      if (!navRef.current?.contains(e.target as Node)) closeMenu();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Whichever opener is on show: the crumbs replace the trigger on a
      // topic page once the reader has scrolled.
      const opener = crumbsRef.current?.closest("[inert]") ? triggerRef.current : crumbsRef.current;
      (opener ?? triggerRef.current)?.focus();
      closeMenu();
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu, closeMenu]);

  /* ---- Scroll: condense, hide, context ----------------------------------- */

  const scroll = useScrollDirection();
  const [keyboardInside, setKeyboardInside] = useState(false);

  // On a topic page the pill turns into the reader's position instead of
  // hiding; on app screens it never moves.
  const context = location !== null && scroll.deep;
  const hidden =
    scroll.deep &&
    scroll.down &&
    location === null &&
    !PINNED_ROUTES.test(pathname) &&
    !menu &&
    !sheetOpen &&
    !accountOpen &&
    !keyboardInside;

  // Sticky rails under the nav read --nav-offset, which follows this flag.
  useEffect(() => {
    const root = document.documentElement;
    if (hidden) root.setAttribute("data-nav-hidden", "");
    else root.removeAttribute("data-nav-hidden");
    return () => root.removeAttribute("data-nav-hidden");
  }, [hidden]);

  // Reading progress through <main>, written straight to a CSS variable so
  // scrolling does not re-render the nav.
  useEffect(() => {
    const pill = pillRef.current;
    if (!location || !pill) return;
    let frame = 0;
    const read = () => {
      frame = 0;
      const main = document.querySelector("main");
      if (!main) return;
      const rect = main.getBoundingClientRect();
      const distance = rect.height - window.innerHeight;
      const done = distance > 0 ? Math.min(Math.max(-rect.top / distance, 0), 1) : 0;
      pill.style.setProperty("--nav-progress", done.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      pill.style.removeProperty("--nav-progress");
    };
  }, [location]);

  // The crumbs open the branches menu, or the sheet where there is no menu.
  const openFromCrumbs = (e: React.MouseEvent) => {
    if (window.matchMedia("(min-width: 900px)").matches) toggle(e.detail === 0);
    else setSheetOpen(true);
  };

  const { account, recheck } = useNavSession();

  const sections = [
    { href: "/physicists", label: t("physicists"), Icon: User },
    { href: "/dictionary", label: t("dictionary"), Icon: BookOpen },
    { href: "/train", label: t("train"), Icon: Dumbbell },
    { href: "/play", label: t("play"), Icon: Gamepad2 },
  ] as const;

  const isCurrent = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <nav
      ref={navRef}
      aria-label={t("primaryLabel")}
      className="pointer-events-none sticky top-0 z-50 h-[var(--nav-h)]"
      onFocus={(e) => setKeyboardInside(e.target.matches(":focus-visible"))}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setKeyboardInside(false);
      }}
    >
      <div className="mx-auto w-full max-w-[1232px] px-2 pt-[var(--nav-gap)] md:px-4">
        <div className="relative">
          <div
            ref={pillRef}
            className={clsx(styles.pill, "pointer-events-auto")}
            data-scrolled={scroll.scrolled}
            data-hidden={hidden}
          >
            <div className={styles.progressClip} aria-hidden="true">
              <div className={styles.progress} data-shown={context} />
            </div>

            <Link
              href="/"
              aria-label={t("homeAriaLabel")}
              className="nav-link inline-flex min-w-0 items-center gap-1 rounded-full ps-2 pe-1 font-display text-base leading-none tracking-tight whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] md:ps-3 md:text-lg"
            >
              <Logo className="h-4 w-auto shrink-0 md:h-5" />
              <span className={clsx("truncate", context && "max-[899px]:hidden")}>
                <span className="text-[var(--color-fg-0)]">Physics.</span>
                <span className="text-[var(--color-cyan)]">explained</span>
              </span>
            </Link>

            <div className={styles.middle}>
              {/* Destinations */}
              <div
                data-shown={!context}
                inert={context}
                className="hidden items-center gap-0.5 min-[900px]:flex lg:gap-1"
              >
                <button
                  ref={triggerRef}
                  type="button"
                  className={styles.link}
                  aria-expanded={menu !== null}
                  aria-controls={PANEL_ID}
                  aria-label={t("branches")}
                  title={t("branches")}
                  onClick={(e) => toggle(e.detail === 0)}
                  onKeyDown={onTriggerKey}
                  onPointerEnter={hoverOpen}
                  onPointerLeave={hoverLeave}
                >
                  <GitBranch aria-hidden="true" size={14} strokeWidth={1.5} />
                  <span className="hidden lg:inline">{t("branches")}</span>
                  <ChevronDown aria-hidden="true" strokeWidth={1.5} className={styles.caret} />
                </button>

                {sections.map(({ href, label, Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    aria-label={label}
                    title={label}
                    aria-current={isCurrent(href)}
                    className={clsx("nav-link", styles.link)}
                  >
                    <Icon aria-hidden="true" size={14} strokeWidth={1.5} />
                    <span className="hidden lg:inline">{label}</span>
                  </Link>
                ))}
              </div>

              {/* Where the reader is */}
              <div data-shown={context} inert={!context} className="flex min-w-0">
                {location ? (
                  <button
                    ref={crumbsRef}
                    type="button"
                    className={styles.crumbs}
                    aria-haspopup="true"
                    aria-label={t("youAreHere", {
                      branch: location.branch.title,
                      module: location.module.title,
                      topic: location.topic.title,
                    })}
                    onClick={openFromCrumbs}
                  >
                    <span className="hidden shrink-0 min-[900px]:inline">
                      {location.branch.title}
                    </span>
                    <ChevronRight aria-hidden="true" size={12} strokeWidth={1.5} className="hidden shrink-0 rtl:-scale-x-100 min-[900px]:block" />
                    <span className="hidden shrink-0 lg:inline">{location.module.title}</span>
                    <ChevronRight aria-hidden="true" size={12} strokeWidth={1.5} className="hidden shrink-0 rtl:-scale-x-100 lg:block" />
                    <span className={styles.crumbHere}>{location.topic.title}</span>
                    <ChevronDown aria-hidden="true" strokeWidth={1.5} className={clsx(styles.caret, "shrink-0")} />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1 md:gap-2">
              <div className="max-[359px]:hidden">
                <SearchTrigger />
              </div>
              <div className="hidden md:block">
                <ThemeToggle />
              </div>
              {/* Desktop-only; the sheet carries both on phones. Exactly one
                  accent button shows: "Sign in" when signed out, Ask once in. */}
              <div className="hidden min-[900px]:block">
                <NavAccount
                  open={accountOpen}
                  onOpenChange={onAccountOpenChange}
                  account={account}
                  recheck={recheck}
                />
              </div>
              {account ? (
                // Wrapped, not classed: the button's own inline-flex beats `hidden`.
                <div className="hidden min-[900px]:block">
                  <Link
                    href="/ask"
                    className={buttonVariants({
                      variant: "primary",
                      size: "sm",
                      className: "nav-link !rounded-full",
                    })}
                  >
                    <Sparkles aria-hidden="true" size={14} strokeWidth={1.5} />
                    <span>{t("ask")}</span>
                  </Link>
                </div>
              ) : null}
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                aria-label={t("openMenu")}
                aria-haspopup="dialog"
                aria-expanded={sheetOpen}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-fg-1)] transition-colors duration-[var(--duration-fast)] ease-out hover:text-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] min-[900px]:hidden"
              >
                <Menu aria-hidden="true" size={22} strokeWidth={1.5} />
              </button>
            </div>
          </div>

          {menu ? (
            <div className="hidden min-[900px]:block">
              <NavPanel
                id={PANEL_ID}
                label={t("branches")}
                onPointerEnter={(e) => e.pointerType === "mouse" && hoverCancel()}
                onPointerLeave={hoverLeave}
              >
                <NavMenuBranches
                  tree={tree}
                  location={location}
                  currentBranch={currentBranch}
                  recent={recent}
                  next={next}
                  onNavigate={closeMenu}
                />
              </NavPanel>
            </div>
          ) : null}
        </div>
      </div>

      <MobileSheet
        account={account}
        open={sheetOpen}
        onClose={closeSheet}
        tree={tree}
        location={location}
        recent={recent}
        next={next}
      />
    </nav>
  );
}
