"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Next.js app-router client navigations don't reliably scroll to #hash
 * targets. This tiny helper does it on mount and on every hash change.
 */
export function HashScroll() {
  const pathname = usePathname();

  useEffect(() => {
    function scrollToHash() {
      const id = window.location.hash.slice(1);
      if (!id) return;
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    // after paint (SSG content is already there)
    const t = setTimeout(scrollToHash, 50);
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      clearTimeout(t);
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, [pathname]);

  return null;
}
