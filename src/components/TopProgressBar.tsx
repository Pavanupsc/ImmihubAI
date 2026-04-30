"use client";

import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef } from "react";
import { NProgress } from "nprogress-v2";

function ensureNProgressStyles({ height, color }: { height: number; color: string }) {
  const id = "immihub-nprogress-style";
  if (document.getElementById(id)) return;

  const style = document.createElement("style");
  style.id = id;
  style.textContent = `
    #nprogress { pointer-events: none; }
    #nprogress .bar {
      background: ${color};
      position: fixed;
      z-index: 99999;
      top: 0;
      left: 0;
      width: 100%;
      height: ${height}px;
    }
    #nprogress .peg {
      display: block;
      position: absolute;
      right: 0px;
      width: 100px;
      height: 100%;
      box-shadow: 0 0 10px ${color}, 0 0 5px ${color};
      opacity: 1;
      transform: rotate(3deg) translate(0px, -4px);
    }
  `;
  document.head.appendChild(style);
}

function isInternalNavigatingClick(e: MouseEvent) {
  if (e.defaultPrevented) return false;
  if (e.button !== 0) return false;
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;

  const target = e.target as Element | null;
  const anchor = target?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!anchor) return false;
  if (anchor.target && anchor.target !== "_self") return false;
  if (anchor.hasAttribute("download")) return false;

  const href = anchor.getAttribute("href");
  if (!href) return false;
  if (href.startsWith("#")) return false;
  if (href.startsWith("mailto:") || href.startsWith("tel:")) return false;

  const url = new URL(anchor.href, window.location.href);
  if (url.origin !== window.location.origin) return false;

  return true;
}

export function TopProgressBar({
  height = 3,
  color = "#4F9ED6",
  startDelayMs = 120,
  stopDelayMs = 120,
}: {
  height?: number;
  color?: string;
  startDelayMs?: number;
  stopDelayMs?: number;
}) {
  const pathname = usePathname();
  const cfg = useMemo(() => ({ height, color, startDelayMs, stopDelayMs }), [height, color, startDelayMs, stopDelayMs]);

  const startTimerRef = useRef<number | null>(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    ensureNProgressStyles({ height: cfg.height, color: cfg.color });
    NProgress.configure({ showSpinner: false, minimum: 0.12, easing: "ease", speed: 300, trickleSpeed: 200 });
  }, [cfg.height, cfg.color]);

  useEffect(() => {
    const start = () => {
      if (inFlightRef.current) return;
      inFlightRef.current = true;
      NProgress.start();
    };

    const scheduleStart = () => {
      if (startTimerRef.current) window.clearTimeout(startTimerRef.current);
      startTimerRef.current = window.setTimeout(start, cfg.startDelayMs);
    };

    const onClickCapture = (e: MouseEvent) => {
      if (!isInternalNavigatingClick(e)) return;
      scheduleStart();
    };

    const onPopState = () => {
      scheduleStart();
    };

    document.addEventListener("click", onClickCapture, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("popstate", onPopState);
      if (startTimerRef.current) window.clearTimeout(startTimerRef.current);
    };
  }, [cfg.startDelayMs]);

  useEffect(() => {
    if (startTimerRef.current) {
      window.clearTimeout(startTimerRef.current);
      startTimerRef.current = null;
    }

    if (!inFlightRef.current) return;

    const t = window.setTimeout(() => {
      NProgress.done(true);
      inFlightRef.current = false;
    }, cfg.stopDelayMs);

    return () => window.clearTimeout(t);
  }, [pathname, cfg.stopDelayMs]);

  return null;
}



