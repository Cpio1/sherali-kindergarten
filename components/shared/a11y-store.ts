"use client";

import { useSyncExternalStore } from "react";
import { A11Y_STORAGE_KEY } from "./a11y-boot";

/**
 * Настройки версии для слабовидящих. Включаются только по выбору посетителя
 * (никаких системных тем), хранятся в localStorage и применяются атрибутами на <html>:
 *   data-a11y-font="150|200", data-a11y-scheme="bw|yellow|dark",
 *   data-a11y-images="off", data-a11y-motion="off".
 * Стили режимов — в app/globals.css.
 */
export type FontScale = 100 | 150 | 200;
export type Scheme = "default" | "bw" | "yellow" | "dark";
export type A11ySettings = { font: FontScale; scheme: Scheme; images: boolean; motion: boolean };

export const defaultA11y: A11ySettings = { font: 100, scheme: "default", images: true, motion: true };
export const fontScales: FontScale[] = [100, 150, 200];
export const schemes: Scheme[] = ["default", "bw", "yellow", "dark"];

function sanitize(raw: unknown): A11ySettings {
  const value = (raw ?? {}) as Partial<A11ySettings>;
  return {
    font: fontScales.includes(value.font as FontScale) ? (value.font as FontScale) : 100,
    scheme: schemes.includes(value.scheme as Scheme) ? (value.scheme as Scheme) : "default",
    images: value.images !== false,
    motion: value.motion !== false,
  };
}

function read(): A11ySettings {
  try {
    return sanitize(JSON.parse(window.localStorage.getItem(A11Y_STORAGE_KEY) ?? "null"));
  } catch {
    return defaultA11y;
  }
}

function apply(settings: A11ySettings) {
  const root = document.documentElement;
  const set = (name: string, value: string | null) => (value ? root.setAttribute(name, value) : root.removeAttribute(name));
  set("data-a11y-font", settings.font === 100 ? null : String(settings.font));
  set("data-a11y-scheme", settings.scheme === "default" ? null : settings.scheme);
  set("data-a11y-images", settings.images ? null : "off");
  set("data-a11y-motion", settings.motion ? null : "off");
  if (!settings.motion) root.classList.remove("motion");
}

let state: A11ySettings | null = null;
const listeners = new Set<() => void>();

function current() {
  if (!state) state = read();
  return state;
}

export function setA11y(patch: Partial<A11ySettings>) {
  state = { ...current(), ...patch };
  apply(state);
  try {
    window.localStorage.setItem(A11Y_STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* без сохранения — настройки действуют до перезагрузки */
  }
  listeners.forEach((listener) => listener());
}

export function resetA11y() {
  setA11y(defaultA11y);
}

export function subscribeA11y(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const getA11y = () => current();
const getServerA11y = () => defaultA11y;

export function useA11y() {
  return useSyncExternalStore(subscribeA11y, getA11y, getServerA11y);
}

/** Плавная прокрутка — только если посетитель не отключил анимации (в панели или в системе). */
export function smoothAllowed() {
  if (current().motion === false) return false;
  return !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
