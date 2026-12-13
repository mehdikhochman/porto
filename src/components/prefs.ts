import { useSyncExternalStore } from "react";
import type { Lang } from "@/content/site";

// Language: a saved choice first, then the browser's language. The static
// HTML is English; French readers switch on load.
const langListeners = new Set<() => void>();
const readLang = (): Lang => {
  const saved = localStorage.getItem("lang");
  if (saved === "fr" || saved === "en") return saved;
  return navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
};

export function useLang(): [Lang, (l: Lang) => void] {
  const lang = useSyncExternalStore(
    (cb) => {
      langListeners.add(cb);
      return () => langListeners.delete(cb);
    },
    readLang,
    () => "en" as Lang,
  );
  const set = (l: Lang) => {
    localStorage.setItem("lang", l);
    langListeners.forEach((f) => f());
  };
  return [lang, set];
}

const REDUCED = "(prefers-reduced-motion: reduce)";

export function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mq = window.matchMedia(REDUCED);
      mq.addEventListener("change", cb);
      return () => mq.removeEventListener("change", cb);
    },
    () => window.matchMedia(REDUCED).matches,
    () => false,
  );
}
