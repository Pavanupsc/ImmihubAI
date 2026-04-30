"use client";

import { useEffect, useRef } from "react";
import { AppProgressBar } from "next-nprogress-bar";
import { usePathname } from "next/navigation";

type FaviconState = { stop: () => void };

function getFaviconLinkEl() {
  return document.querySelector<HTMLLinkElement>("link[rel='icon'], link[rel='shortcut icon']");
}

function startFaviconLoadingAnimation(): FaviconState {
  const link = getFaviconLinkEl();
  if (!link) return { stop: () => {} };

  const originalHref = link.href;
  const frames = Array.from({ length: 8 }, (_, i) => `/favicon-loading-${i}.png`);

  let frame = 0;
  const tick = () => {
    // cache-bust in case of aggressive favicon caching
    link.href = `${frames[frame]}?v=${Date.now()}`;
    frame = (frame + 1) % frames.length;
  };

  tick();
  const interval = window.setInterval(tick, 90);

  return {
    stop: () => {
      window.clearInterval(interval);
      link.href = originalHref.includes("favicon-loading-") ? "/favicon.ico" : originalHref;
    },
  };
}

export function RouteFeedback() {
  const pathname = usePathname();
  const animRef = useRef<FaviconState | null>(null);
  const lastPathRef = useRef(pathname);

  // Start favicon animation on internal navigations (click + back/forward)
  useEffect(() => {
    const start = () => {
      animRef.current?.stop();
      animRef.current = startFaviconLoadingAnimation();
    };

    const stop = () => {
      animRef.current?.stop();
      animRef.current = null;
    };

    const onClickCapture = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return; // left click only
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      // If it's an external link, ignore
      try {
        const url = new URL(anchor.href, window.location.href);
        if (url.origin !== window.location.origin) return;
      } catch {
        return;
      }

      start();
    };

    const onPopState = () => start();

    window.addEventListener("click", onClickCapture, true);
    window.addEventListener("popstate", onPopState);

    // stop on mount (fresh load) to ensure static favicon
    stop();

    return () => {
      window.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("popstate", onPopState);
      stop();
    };
  }, []);

  // Stop favicon animation when the route finishes (pathname updates)
  useEffect(() => {
    if (lastPathRef.current !== pathname) {
      animRef.current?.stop();
      animRef.current = null;
      lastPathRef.current = pathname;
    }
  }, [pathname]);

  return (
    <AppProgressBar
      height="3px"
      color="#4F9ED6"
      options={{ showSpinner: false }}
      shallowRouting
    />
  );
}

