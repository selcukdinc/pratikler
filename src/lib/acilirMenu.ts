// Üst çubuktaki <details> menüleri: sayfa değişince, dışarı basınca ve Escape ile kapanır.
import { useEffect, useRef } from "react";
import type { Route } from "./router";

export function useAcilirMenu(route: Route) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.open = false;
  }, [route]);
  useEffect(() => {
    const disari = (e: PointerEvent) => {
      if (ref.current?.open && !ref.current.contains(e.target as Node)) ref.current.open = false;
    };
    const tus = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !ref.current?.open) return;
      ref.current.open = false;
      ref.current.querySelector("summary")?.focus();
    };
    document.addEventListener("pointerdown", disari);
    document.addEventListener("keydown", tus);
    return () => {
      document.removeEventListener("pointerdown", disari);
      document.removeEventListener("keydown", tus);
    };
  }, []);
  return ref;
}
