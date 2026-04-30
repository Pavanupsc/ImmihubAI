"use client";

import { useEffect, useRef, useState } from "react";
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
  const [isLoading, setIsLoading] = useState(false);
  const animRef = useRef<FaviconState | null>(null);
  const lastPathRef = useRef(pathname);
  const delayRef = useRef<number | null>(null);

  const showLoading = () => {
    if (delayRef.current) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }

    delayRef.current = window.setTimeout(() => {
      setIsLoading(true);
      delayRef.current = null;
    }, 120);
  };

  const stopLoading = () => {
    if (delayRef.current) {
      window.clearTimeout(delayRef.current);
      delayRef.current = null;
    }
    setIsLoading(false);
    animRef.current?.stop();
    animRef.current = null;
  };

  useEffect(() => {
    const start = () => {
      animRef.current?.stop();
      animRef.current = startFaviconLoadingAnimation();
      showLoading();
    };

    const onClickCapture = (e: MouseEvent) => {
      if (e.defaultPrevented) return;
      if (e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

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

    stopLoading();

    return () => {
      window.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("popstate", onPopState);
      stopLoading();
    };
  }, []);

  useEffect(() => {
    if (lastPathRef.current !== pathname) {
      stopLoading();
      lastPathRef.current = pathname;
    }
  }, [pathname]);

  return (
    <div className={`route-loading-bar${isLoading ? " route-loading-bar--active" : ""}`} aria-hidden="true">
      <div className="route-loading-bar__track">
        <div className="route-loading-bar__progress" />
      </div>
    </div>
  );
}

