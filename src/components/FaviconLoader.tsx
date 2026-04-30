"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

type IconLink = HTMLLinkElement & { href: string };

function setFavicon(href: string) {
  const links = Array.from(document.querySelectorAll("link[rel='icon'], link[rel='shortcut icon']")) as IconLink[];
  if (links.length === 0) return;

  for (const link of links) {
    link.href = href;
  }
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

export function FaviconLoader() {
  const pathname = usePathname();
  const staticIcon = "/favicon.ico";
  const loadingIcon = "/favicon-loading.svg";
  const lastSetRef = useRef<"static" | "loading">("static");

  useEffect(() => {
    const onClickCapture = (e: MouseEvent) => {
      if (!isInternalNavigatingClick(e)) return;
      if (lastSetRef.current === "loading") return;
      setFavicon(loadingIcon);
      lastSetRef.current = "loading";
    };

    document.addEventListener("click", onClickCapture, true);
    return () => document.removeEventListener("click", onClickCapture, true);
  }, []);

  useEffect(() => {
    if (lastSetRef.current !== "loading") return;
    const t = window.setTimeout(() => {
      setFavicon(staticIcon);
      lastSetRef.current = "static";
    }, 250);

    return () => window.clearTimeout(t);
  }, [pathname]);

  return null;
}

