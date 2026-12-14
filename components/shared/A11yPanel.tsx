"use client";

import { useEffect, useId, useRef } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { fontScales, resetA11y, schemes, setA11y, useA11y, type Scheme } from "./a11y-store";
import { CloseIcon } from "./Icons";

export function EyeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/** Кнопка «Нашар көретіндерге / Слабовидящим» в шапке. */
export function A11yToggle({
  open,
  onToggle,
  labelClass = "",
  buttonRef,
}: {
  open: boolean;
  onToggle: () => void;
  /** Видимость подписи: на узких экранах она остаётся только для экранных чтецов (sr-only). */
  labelClass?: string;
  buttonRef: React.RefObject<HTMLButtonElement | null>;
}) {
  const { t } = useLanguage();
  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls="a11y-panel"
      title={t.a11y.title}
      className={`a11y-toggle inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded-full px-3 text-sm font-bold ring-1 ring-green/15 transition-colors ${
        open ? "bg-green text-white" : "bg-white text-ink hover:bg-mint"
      }`}
    >
      <EyeIcon className="size-5 shrink-0" />
      <span className={`whitespace-nowrap ${labelClass}`}>{t.a11y.button}</span>
    </button>
  );
}

const swatches: Record<Scheme, string> = {
  default: "bg-milk text-green",
  bw: "bg-white text-black ring-1 ring-black",
  yellow: "bg-[#FFEE58] text-black",
  dark: "bg-black text-white",
};

/** Панель настроек: размер шрифта, цветовая схема, изображения, анимации. Escape закрывает. */
export function A11yPanel({
  open,
  onClose,
  returnFocus,
  mobile = false,
}: {
  open: boolean;
  onClose: () => void;
  returnFocus: React.RefObject<HTMLButtonElement | null>;
  mobile?: boolean;
}) {
  const { t } = useLanguage();
  const settings = useA11y();
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const fontId = useId();
  const schemeId = useId();
  const extraId = useId();

  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("button")?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        returnFocus.current?.focus();
      }
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!panel.current?.contains(target) && !returnFocus.current?.contains(target)) onClose();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, onClose, returnFocus]);

  const option = (pressed: boolean) =>
    `inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors ${
      pressed ? "bg-green text-white shadow-sm" : "bg-white text-ink ring-1 ring-green/20 hover:bg-mint"
    }`;
  const heading = "mb-2.5 text-xs font-extrabold tracking-wider text-ink-soft uppercase";

  return (
    <div
      ref={panel}
      id="a11y-panel"
      role="region"
      aria-labelledby={titleId}
      hidden={!open}
      className={`absolute inset-x-0 top-full overflow-y-auto border-t border-green/10 bg-cream shadow-[0_24px_40px_-24px_rgba(36,60,48,0.55)] ${
        mobile ? "max-h-[calc(100dvh-var(--header-h,64px))] rounded-b-[28px]" : "max-h-[calc(100dvh-var(--header-h,72px))] rounded-b-[36px]"
      }`}
    >
      <div className={`mx-auto ${mobile ? "max-w-[720px] px-4 py-4" : "max-w-[1360px] px-6 py-5 xl:px-8"}`}>
        <div className="flex flex-wrap items-center gap-3">
          <p id={titleId} className="mr-auto flex items-center gap-2 font-extrabold text-ink">
            <EyeIcon className="size-5 shrink-0 text-green" />
            {t.a11y.title}
          </p>
          <button type="button" onClick={resetA11y} className={option(false)}>
            <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" />
            </svg>
            {t.a11y.reset}
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              returnFocus.current?.focus();
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-bold text-white"
          >
            <CloseIcon className="size-4 shrink-0" />
            {t.a11y.close}
          </button>
        </div>

        <div className={`mt-4 grid gap-5 ${mobile ? "" : "md:grid-cols-[auto_1.4fr_1fr]"}`}>
          <div role="group" aria-labelledby={fontId}>
            <p id={fontId} className={heading}>
              {t.a11y.fontSize}
            </p>
            <div className="flex flex-wrap gap-2">
              {fontScales.map((scale) => (
                <button
                  key={scale}
                  type="button"
                  aria-pressed={settings.font === scale}
                  onClick={() => setA11y({ font: scale })}
                  className={option(settings.font === scale)}
                >
                  {scale}%
                </button>
              ))}
            </div>
          </div>

          <div role="group" aria-labelledby={schemeId}>
            <p id={schemeId} className={heading}>
              {t.a11y.scheme}
            </p>
            <div className="flex flex-wrap gap-2">
              {schemes.map((scheme) => (
                <button
                  key={scheme}
                  type="button"
                  aria-pressed={settings.scheme === scheme}
                  onClick={() => setA11y({ scheme })}
                  className={`${option(settings.scheme === scheme)} pl-2 text-left`}
                >
                  <span aria-hidden="true" className={`grid size-7 shrink-0 place-items-center rounded-full text-xs font-extrabold ${swatches[scheme]}`}>
                    Аа
                  </span>
                  {t.a11y.schemes[scheme]}
                </button>
              ))}
            </div>
          </div>

          <div role="group" aria-labelledby={extraId}>
            <p id={extraId} className={heading}>
              {t.a11y.extra}
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                aria-pressed={!settings.images}
                onClick={() => setA11y({ images: !settings.images })}
                className={`${option(!settings.images)} text-left`}
              >
                {t.a11y.hideImages}
              </button>
              <button
                type="button"
                aria-pressed={!settings.motion}
                onClick={() => setA11y({ motion: !settings.motion })}
                className={`${option(!settings.motion)} text-left`}
              >
                {t.a11y.noMotion}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
