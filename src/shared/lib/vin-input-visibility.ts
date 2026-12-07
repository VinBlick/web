"use client";
import { useEffect, useSyncExternalStore, type RefObject } from "react";

/**
 * Tracks whether a VIN input form is currently on screen, so the header can
 * hide its "VIN prüfen" shortcut while the user can already see the form.
 */
const visible = new Set<symbol>();
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const getSnapshot = () => visible.size > 0;
const getServerSnapshot = () => false;

export function useVinInputOnScreen() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function useTrackVinInput(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof IntersectionObserver === "undefined") return;
    const id = Symbol("vin-input");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) visible.add(id);
        else visible.delete(id);
        emit();
      },
      // ignore the strip hidden behind the sticky header
      { rootMargin: "-88px 0px 0px 0px" },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      visible.delete(id);
      emit();
    };
  }, [ref]);
}
