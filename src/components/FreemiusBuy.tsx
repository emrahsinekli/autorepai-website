"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Opens the official Freemius checkout for Auto RepAI Professional in a modal.
 * The plugin id and public key are public by design (they ship inside the free
 * plugin). Falls back to the hosted checkout page if the SDK can't load.
 */

const PLUGIN_ID = "18557";
const PUBLIC_KEY = "pk_e60948582b074a3cd02fdd35a345a";
const FALLBACK_URL = `https://checkout.freemius.com/plugin/${PLUGIN_ID}/`;

declare global {
  interface Window {
    FS?: {
      Checkout: {
        configure: (opts: Record<string, unknown>) => {
          open: (opts?: Record<string, unknown>) => void;
        };
      };
    };
  }
}

export function FreemiusBuy({
  children,
  className,
  trial = true
}: {
  children: React.ReactNode;
  className?: string;
  trial?: boolean;
}) {
  const [ready, setReady] = useState(false);
  const handler = useRef<{ open: (o?: Record<string, unknown>) => void } | null>(null);

  useEffect(() => {
    if (window.FS?.Checkout) {
      setReady(true);
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>("script[data-freemius]");
    const onLoad = () => setReady(true);
    if (existing) {
      existing.addEventListener("load", onLoad);
      return () => existing.removeEventListener("load", onLoad);
    }
    const s = document.createElement("script");
    s.src = "https://checkout.freemius.com/js/v1/";
    s.async = true;
    s.dataset.freemius = "1";
    s.addEventListener("load", onLoad);
    document.body.appendChild(s);
    return () => s.removeEventListener("load", onLoad);
  }, []);

  const open = useCallback(
    (e: React.MouseEvent) => {
      if (!ready || !window.FS?.Checkout) return; // let the anchor navigate
      e.preventDefault();
      if (!handler.current) {
        handler.current = window.FS.Checkout.configure({
          plugin_id: PLUGIN_ID,
          public_key: PUBLIC_KEY
        });
      }
      handler.current.open({
        name: "Auto RepAI Professional",
        licenses: 1,
        ...(trial ? { trial: "free" } : {})
      });
    },
    [ready, trial]
  );

  return (
    <a href={FALLBACK_URL} target="_blank" rel="noopener" onClick={open} className={className}>
      {children}
    </a>
  );
}
