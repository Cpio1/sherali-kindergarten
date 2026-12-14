"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { navIds } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { SiteImage } from "@/lib/images";
import { WhatsAppLink } from "@/components/shared/Actions";
import { A11yPanel, A11yToggle } from "@/components/shared/A11yPanel";
import { LanguageSwitch, Logo } from "@/components/shared/Brand";
import { CloseIcon, MenuIcon } from "@/components/shared/Icons";
import { useScrolledPast } from "@/components/shared/hooks";
import {
  goToSection,
  useActiveSection,
  useHeaderHeight,
} from "@/components/shared/navigation";

// Метки пунктов меню — разные формы, а не одинаковые точки.
const dotTones = [
  "bg-sun rounded-full",
  "bg-green rounded-[60%_40%_55%_45%]",
  "bg-peach rounded-[50%_50%_50%_0]",
  "bg-sun rounded-[0_50%_50%_50%]",
  "bg-green rounded-full",
  "bg-peach rounded-[40%_60%_45%_55%]",
];

export function MobileHeader({ logo }: { logo: SiteImage | null }) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);
  const scrolled = useScrolledPast(4);
  const active = useActiveSection();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const eye = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const closeA11y = useCallback(() => setA11yOpen(false), []);
  useHeaderHeight(header);

  // Escape и нажатие вне меню закрывают его; фокус возвращается на кнопку.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panel.current?.contains(target) && !toggle.current?.contains(target))
        setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-50 bg-milk pt-[env(safe-area-inset-top)] transition-shadow ${
        scrolled || open || a11yOpen
          ? "shadow-[0_6px_20px_-12px_rgba(36,60,48,0.45)]"
          : ""
      }`}
    >
      <div className="mx-auto flex min-h-16 max-w-[720px] flex-wrap items-center gap-x-2 gap-y-1 px-3 py-2 min-[380px]:px-4 sm:px-5">
        <a
          href="#home"
          aria-label={t.brand.homeLink}
          className="mr-auto flex min-h-11 items-center gap-2 rounded-full"
          onClick={(event) => {
            setOpen(false);
            goToSection("home", event);
          }}
        >
          <Logo logo={logo} size={36} />
          {/* на самых узких экранах остаётся только логотип — кнопки важнее */}
          <span className="hidden text-xl font-extrabold text-green min-[380px]:inline">
            {t.brand.short}
          </span>
        </a>
        {/* кнопки — одной группой: при крупном шрифте переносятся вместе и остаются справа */}
        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitch compact />
          <A11yToggle
            open={a11yOpen}
            onToggle={() => {
              setOpen(false);
              setA11yOpen((value) => !value);
            }}
            labelClass="sr-only"
            buttonRef={eye}
          />
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.menuClose : t.menuOpen}
            onClick={() => {
              setA11yOpen(false);
              setOpen((value) => !value);
            }}
            className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors ${open ? "bg-green text-white" : "bg-sun text-ink"}`}
          >
            {open ? (
              <CloseIcon className="size-6" />
            ) : (
              <MenuIcon className="size-6" />
            )}
          </button>
        </div>
      </div>

      {/* затемнение страницы под открытым меню; нажатие закрывает меню */}
      <div
        aria-hidden="true"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[var(--header-h,64px)] bg-ink/25"
      />
      <div
        ref={panel}
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-h,64px))] overflow-y-auto rounded-b-[32px] border-t border-green/10 bg-milk shadow-[0_20px_30px_-20px_rgba(36,60,48,0.5)]"
      >
        <nav
          aria-label={t.navLabel}
          className="mx-auto max-w-[720px] px-4 pt-2 pb-5 sm:px-5"
        >
          <ul className="grid gap-1 sm:grid-cols-2 sm:gap-x-3">
            {navIds.map((id, i) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? "true" : undefined}
                  onClick={(event) => {
                    setOpen(false);
                    goToSection(id, event);
                  }}
                  className={`flex min-h-12 items-center gap-3 rounded-full px-4 text-[1.0625rem] font-bold text-ink transition-colors ${
                    active === id ? "bg-sun" : "hover:bg-mint active:bg-mint"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`size-3 shrink-0 ${dotTones[i % dotTones.length]}`}
                  />
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
          <WhatsAppLink className="mt-4 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-green px-5 text-center font-bold text-white">
            {t.hero.primary}
          </WhatsAppLink>
        </nav>
      </div>
      <A11yPanel open={a11yOpen} onClose={closeA11y} returnFocus={eye} mobile />
    </header>
  );
}
