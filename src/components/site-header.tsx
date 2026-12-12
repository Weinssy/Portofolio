"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { CloseIcon, MenuIcon } from "@/components/icons";
import { useLanguage } from "@/components/language-provider";
import { UI_COPY } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale, setLocale } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const navItems = [
    { href: "/", label: UI_COPY.nav.home[locale], active: pathname === "/" },
    {
      href: "/projects",
      label: UI_COPY.nav.projects[locale],
      active: pathname.startsWith("/projects"),
    },
    { href: "/#process", label: UI_COPY.nav.process[locale], active: false },
    { href: "/#contact", label: UI_COPY.nav.contact[locale], active: false },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#262626] bg-[#0a0a0a]/95">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-[#b91c1c] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {UI_COPY.skipToContent[locale]}
      </a>

      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-2 px-4 py-2.5 sm:gap-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="inline-flex min-h-[44px] shrink-0 flex-col justify-center leading-tight transition-opacity hover:opacity-90 active:opacity-75"
        >
          <span className="whitespace-nowrap text-[10px] font-bold tracking-[0.12em] text-[#ef4444] sm:text-[11px] sm:tracking-[0.14em]">
            {UI_COPY.hero.roleTop[locale]}
          </span>
          <span className="whitespace-nowrap text-[10px] font-semibold tracking-[0.12em] text-[#f4f2ee] sm:text-[11px] sm:tracking-[0.14em]">
            {UI_COPY.hero.roleBottom[locale]}
          </span>
        </Link>

        <nav
          aria-label={UI_COPY.nav.primaryAria[locale]}
          className="hidden items-center gap-1 md:flex"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`inline-flex min-h-[44px] items-center px-3.5 text-xs font-semibold uppercase tracking-[0.12em] transition-colors active:opacity-75 ${
                item.active
                  ? "text-[#ef4444]"
                  : "text-[#f4f2ee] hover:text-[#ef4444]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.11em] text-[#f4f2ee] lg:flex">
            <span>{UI_COPY.nav.availability[locale]}</span>
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rotate-45 bg-[#ef4444]"
            />
          </div>

          <div
            role="group"
            aria-label={UI_COPY.nav.languageLabel[locale]}
            className="inline-flex items-center gap-1 border border-[#6b6863] bg-[#121212] p-0.5"
          >
            <button
              type="button"
              aria-pressed={locale === "en"}
              onClick={() => setLocale("en")}
              className={`min-h-[44px] min-w-[44px] px-2.5 text-xs font-bold tracking-[0.08em] transition-colors ${
                locale === "en"
                  ? "bg-[#b91c1c] text-white active:bg-[#991b1b]"
                  : "text-[#b0aca6] hover:text-[#f4f2ee] active:bg-[#1a1a1a]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={locale === "id"}
              onClick={() => setLocale("id")}
              className={`min-h-[44px] min-w-[44px] px-2.5 text-xs font-bold tracking-[0.08em] transition-colors ${
                locale === "id"
                  ? "bg-[#b91c1c] text-white active:bg-[#991b1b]"
                  : "text-[#b0aca6] hover:text-[#f4f2ee] active:bg-[#1a1a1a]"
              }`}
            >
              ID
            </button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#6b6863] bg-[#121212] px-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#f4f2ee] transition-colors hover:border-[#ef4444] active:bg-[#1a1a1a] md:hidden"
          >
            {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            <span>
              {mobileOpen
                ? UI_COPY.nav.closeMenu[locale]
                : UI_COPY.nav.menu[locale]}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label={UI_COPY.nav.mobileAria[locale]}
          className="border-t border-[#262626] bg-[#121212] px-4 py-4 md:hidden"
        >
          <div className="mb-3 flex items-center gap-2 border-b border-[#262626] pb-3 text-xs font-semibold uppercase tracking-[0.1em] text-[#f4f2ee]">
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rotate-45 bg-[#ef4444]"
            />
            <span>{UI_COPY.nav.availability[locale]}</span>
          </div>
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={item.active ? "page" : undefined}
                  className={`flex min-h-[46px] items-center justify-between border-b border-[#262626] px-2 text-sm font-semibold uppercase tracking-[0.1em] transition-colors active:bg-[#1a1a1a] ${
                    item.active
                      ? "text-[#ef4444]"
                      : "text-[#f4f2ee] hover:text-[#ef4444]"
                  }`}
                >
                  <span>{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
