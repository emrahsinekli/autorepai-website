"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Opens the official Freemius checkout for AISiteVolt Professional in a modal.
 * The plugin id and public key are public by design (they ship inside the free
 * plugin). Falls back to the hosted checkout page if the SDK can't load.
 */

const PLUGIN_ID = "18557";
const PUBLIC_KEY = "pk_e60948582b074a3cd02fdd35a345a";
/** Freemius plan ids: free download opt-in vs. the paid Professional plan. */
const PLAN_FREE = "30681";
const PLAN_PRO = "37154";
const FALLBACK_URL = `https://checkout.freemius.com/plugin/${PLUGIN_ID}/`;
const FALLBACK_FREE = `https://checkout.freemius.com/mode/dialog/plugin/${PLUGIN_ID}/plan/${PLAN_FREE}/`;
const WPORG_URL =
  "https://wordpress.org/plugins/auto-repai-ai-content-generator/";

type CheckoutHandler = { open: (opts?: Record<string, unknown>) => void };

/**
 * Freemius ships two generations of the SDK: the legacy `FS.Checkout.configure()`
 * factory and the current `new FS.Checkout()` constructor. Support both so an
 * upstream swap can't break the buy buttons again.
 */
type CheckoutApi = {
  configure?: (opts: Record<string, unknown>) => CheckoutHandler;
  new (opts: Record<string, unknown>): CheckoutHandler;
};

declare global {
  interface Window {
    FS?: { Checkout?: CheckoutApi };
  }
}

function createHandler(): CheckoutHandler | null {
  const api = window.FS?.Checkout;
  if (!api) return null;
  const opts = { plugin_id: PLUGIN_ID, product_id: PLUGIN_ID, public_key: PUBLIC_KEY };
  try {
    if (typeof api.configure === "function") return api.configure(opts);
    return new api(opts);
  } catch {
    return null;
  }
}

export function FreemiusBuy({
  children,
  className,
  trial = true,
  plan = "pro",
  licenses = 1,
  billingCycle
}: {
  children: React.ReactNode;
  className?: string;
  trial?: boolean;
  /** "pro" opens the paid checkout, "free" opens the email-gated download. */
  plan?: "pro" | "free";
  /** Number of site activations to preselect in the checkout. */
  licenses?: number;
  /** Preselect the billing period in the checkout. */
  billingCycle?: "monthly" | "annual" | "lifetime";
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
      if (!handler.current) handler.current = createHandler();
      if (!handler.current) return; // SDK shape unknown — fall back to the hosted page
      e.preventDefault();
      if (plan === "free") {
        // Email-gated free download: same dialog customers see for Pro, but
        // it hands over the wordpress.org build instead of taking payment.
        handler.current.open({
          name: "AISiteVolt",
          plan_id: PLAN_FREE,
          licenses: 1,
          success: () => window.open(WPORG_URL, "_blank", "noopener")
        });
        return;
      }
      handler.current.open({
        name: "AISiteVolt Professional",
        plan_id: PLAN_PRO,
        licenses,
        ...(billingCycle ? { billing_cycle: billingCycle } : {}),
        // A trial only makes sense on a subscription, never on a one-off.
        ...(trial && billingCycle !== "lifetime" ? { trial: "free" } : {})
      });
    },
    [ready, trial, plan, licenses, billingCycle]
  );

  return (
    <a
      href={plan === "free" ? FALLBACK_FREE : FALLBACK_URL}
      target="_blank"
      rel="noopener"
      onClick={open}
      className={className}
    >
      {children}
    </a>
  );
}
