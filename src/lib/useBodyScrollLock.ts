"use client";

import { useEffect } from "react";

/**
 * Freezes the page behind a full-screen overlay.
 *
 * `overflow: hidden` alone is not enough on iOS Safari — it keeps scrolling the
 * document behind the sheet — so the body is pinned with `position: fixed` at a
 * negative offset and restored to the same scroll position on close. The
 * scrollbar width is compensated so desktop layouts do not jump when it goes.
 */
export function useBodyScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;

    const { body, documentElement: html } = document;
    const scrollY = window.scrollY;
    const gap = window.innerWidth - html.clientWidth;
    const prev = {
      position: body.style.position,
      top: body.style.top,
      width: body.style.width,
      paddingRight: body.style.paddingRight,
      overscroll: html.style.overscrollBehavior
    };

    body.style.position = "fixed";
    body.style.top = `-${scrollY}px`;
    body.style.width = "100%";
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    html.style.overscrollBehavior = "none";

    return () => {
      body.style.position = prev.position;
      body.style.top = prev.top;
      body.style.width = prev.width;
      body.style.paddingRight = prev.paddingRight;
      html.style.overscrollBehavior = prev.overscroll;
      window.scrollTo(0, scrollY);
    };
  }, [locked]);
}
