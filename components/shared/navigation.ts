"use client";

import { useEffect, useSyncExternalStore } from "react";
import { sectionIds, type SectionId } from "@/config/site";
import { smoothAllowed } from "./a11y-store";

/**
 * Навигация по разделам:
 * - активный пункт меню определяется по прокрутке (scroll-spy) и подсвечивается плашкой;
 * - клик по пункту плавно прокручивает к разделу (он встаёт ровно под шапку — scroll-margin-top
 *   из --header-h) и записывает якорь в адрес (#about, #groups…);
 * - пока идёт программная прокрутка, подсветка не «прыгает» по промежуточным разделам.
 */

let active: SectionId = "home";
let lockedUntil = 0;
let lockTarget: SectionId | null = null;
const listeners = new Set<() => void>();

function setActive(next: SectionId) {
  if (next === active) return;
  active = next;
  listeners.forEach((listener) => listener());
}

function headerHeight() {
  return parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 64;
}

function sectionInView(): SectionId {
  const doc = document.documentElement;
  // Долистали до конца — последний раздел, даже если он ниже линии.
  if (window.scrollY + window.innerHeight >= doc.scrollHeight - 2) return sectionIds[sectionIds.length - 1];
  const header = headerHeight();
  const line = header + (window.innerHeight - header) * 0.35;
  let found: SectionId = "home";
  for (const id of sectionIds) {
    const element = document.getElementById(id);
    if (element && element.getClientRects().length && element.getBoundingClientRect().top <= line) found = id;
  }
  return found;
}

function writeHash(id: SectionId, mode: "push" | "replace") {
  // Пока компоновка не выбрана (сразу после загрузки), якорь из адреса ещё нужен LayoutSwitch.
  if (!document.documentElement.dataset.layout) return;
  const url = id === "home" ? window.location.pathname + window.location.search : `#${id}`;
  const currentHash = window.location.hash.slice(1) || "home";
  if (currentHash === id) return;
  if (mode === "push") window.history.pushState(null, "", url);
  else window.history.replaceState(null, "", url);
}

function update() {
  if (lockTarget) {
    if (Date.now() < lockedUntil) return;
    // Короткий раздел (например, «Документы») после перехода стоит под шапкой, хотя ниже виден следующий:
    // пока посетитель сам не прокрутит, активным остаётся выбранный пункт.
    const target = document.getElementById(lockTarget);
    if (target && Math.abs(target.getBoundingClientRect().top - headerHeight()) < 4) {
      setActive(lockTarget);
      return;
    }
    lockTarget = null;
  }
  const id = sectionInView();
  setActive(id);
  writeHash(id, "replace");
}

/** Плавный переход к разделу с правильной позиции под шапкой. */
export function goToSection(id: SectionId, event?: { preventDefault: () => void }) {
  const element = document.getElementById(id);
  if (!element) return;
  event?.preventDefault();
  const smooth = smoothAllowed();
  lockTarget = id;
  lockedUntil = Date.now() + (smooth ? 1400 : 100);
  setActive(id);
  writeHash(id, "push");
  if (id === "home") window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "instant" });
  else element.scrollIntoView({ block: "start", behavior: smooth ? "smooth" : "instant" });
  // Фокус — в раздел (для клавиатуры и экранных чтецов), без второй прокрутки.
  if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
  element.focus({ preventScroll: true });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Текущий раздел; первый подписчик запускает слежение за прокруткой. */
export function useActiveSection() {
  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const onScrollEnd = () => {
      lockedUntil = 0;
      update();
    };
    const onHash = () => {
      const id = window.location.hash.slice(1) as SectionId;
      if (sectionIds.includes(id)) setActive(id);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd);
    window.addEventListener("resize", onScroll);
    window.addEventListener("popstate", onHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("popstate", onHash);
    };
  }, []);
  return useSyncExternalStore(
    subscribe,
    () => active,
    () => "home" as SectionId,
  );
}

/** Записывает фактическую высоту шапки в --header-h (на неё опирается scroll-margin-top разделов). */
export function useHeaderHeight(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const root = document.documentElement;
    const write = () => {
      const height = Math.round(element.getBoundingClientRect().height);
      if (height > 0) root.style.setProperty("--header-h", `${height}px`); // скрытая компоновка не в счёт
    };
    write();
    const observer = new ResizeObserver(write);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref]);
}
