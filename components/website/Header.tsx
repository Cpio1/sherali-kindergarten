"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { navIds } from "@/config/site";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { SiteImage } from "@/lib/images";
import { WhatsAppLink } from "@/components/shared/Actions";
import { A11yPanel, A11yToggle } from "@/components/shared/A11yPanel";
import { LanguageSwitch, Logo } from "@/components/shared/Brand";
import { useScrolledPast } from "@/components/shared/hooks";
import { goToSection, useActiveSection, useHeaderHeight } from "@/components/shared/navigation";

export function Header({ logo }: { logo: SiteImage | null }) {
  const { t, lang } = useLanguage();
  const scrolled = useScrolledPast(8);
  const active = useActiveSection();
  const header = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const eye = useRef<HTMLButtonElement>(null);
  const [a11yOpen, setA11yOpen] = useState(false);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const closeA11y = useCallback(() => setA11yOpen(false), []);
  useHeaderHeight(header);

  // Цветная плашка плавно переезжает под активный пункт меню.
  useLayoutEffect(() => {
    const measure = () => {
      // Позиция пункта (li) относительно списка — плашка лежит в той же системе координат.
      const item = list.current?.querySelector<HTMLElement>(`a[href="#${active}"]`)?.parentElement;
      setPill(item ? { left: item.offsetLeft, width: item.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener("resize", measure);
  }, [active, lang]);

  return (
    <header
      ref={header}
      className={`sticky top-0 z-50 bg-milk/95 backdrop-blur-sm transition-shadow duration-300 ${
        scrolled || a11yOpen ? "shadow-[0_6px_24px_-14px_rgba(36,60,48,0.45)]" : ""
      }`}
    >
      <div className="mx-auto flex min-h-[72px] max-w-[1360px] items-center gap-3 px-6 py-2 xl:gap-4 xl:px-8">
        <a
          href="#home"
          onClick={(event) => goToSection("home", event)}
          aria-label={t.brand.homeLink}
          className="flex shrink-0 items-center gap-2.5 rounded-full"
        >
          <Logo logo={logo} size={42} />
          <span className="flex flex-col leading-none">
            <span className="text-[22px] font-extrabold text-green">{t.brand.short}</span>
            <span className="mt-1 hidden text-[12px] font-semibold text-ink-soft xl:block">{t.brand.tagline}</span>
          </span>
        </a>

        <nav aria-label={t.navLabel} className="mx-auto">
          <ul
            ref={list}
            className="relative flex items-center rounded-full bg-white p-1 shadow-[0_8px_24px_-12px_rgba(36,60,48,0.35)] ring-1 ring-green/10"
          >
            <li
              aria-hidden="true"
              className="nav-pill pointer-events-none absolute top-1 bottom-1 rounded-full bg-sun transition-[left,width,opacity] duration-300 ease-out"
              style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
            />
            {navIds.map((id) => (
              <li key={id} className="relative">
                <a
                  href={`#${id}`}
                  onClick={(event) => goToSection(id, event)}
                  aria-current={active === id ? "true" : undefined}
                  className={`block rounded-full px-2.5 py-2 text-[14px] font-semibold whitespace-nowrap transition-colors xl:px-3.5 xl:text-[15px] ${
                    active === id ? "text-ink" : "text-ink hover:text-green"
                  }`}
                >
                  {t.nav[id]}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 xl:gap-3">
          <LanguageSwitch />
          <A11yToggle open={a11yOpen} onToggle={() => setA11yOpen((v) => !v)} labelClass="sr-only min-[1360px]:not-sr-only" buttonRef={eye} />
          <WhatsAppLink
            className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-green px-3 text-[15px] font-bold text-white shadow-[0_8px_20px_-8px_rgba(47,118,83,0.7)] transition-[transform,background-color] hover:-translate-y-0.5 hover:bg-green-dark xl:px-5"
            ariaLabel={`${t.whatsappAria} ${t.newTab}`}
          >
            <span className="hidden xl:inline">{t.whatsappShort}</span>
          </WhatsAppLink>
        </div>
      </div>
      <A11yPanel open={a11yOpen} onClose={closeA11y} returnFocus={eye} />
    </header>
  );
}
