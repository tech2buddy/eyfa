"use client";

import { useEffect, useRef } from "react";

/**
 * Cloudflare Turnstile, the "are you human" check. Usually invisible: it only shows a box if Cloudflare is unsure.
 * Each fresh token (Turnstile renews it every few minutes) is exchanged at /api/human for a short-lived cookie.
 * Renders nothing when NEXT_PUBLIC_TURNSTILE_SITE_KEY is not set (local development).
 */

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
};
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
const SCRIPT = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let loading: Promise<void> | null = null;
function load(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      loading = null;
      reject(new Error("Turnstile failed to load"));
    };
    document.head.appendChild(s);
  });
  return loading;
}

export function HumanCheck({ action }: { action: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!SITE_KEY) return;
    let id: string | undefined;
    let gone = false;
    load()
      .then(() => {
        if (gone || !box.current || !window.turnstile) return;
        id = window.turnstile.render(box.current, {
          sitekey: SITE_KEY,
          action,
          appearance: "interaction-only",
          theme: "light", // every form it sits on is a white sheet
          size: "flexible",
          "refresh-expired": "auto",
          callback: (token: string) => {
            void fetch("/api/human", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ token }),
            });
          },
        });
      })
      .catch((e) => console.warn(e));
    return () => {
      gone = true;
      if (id && window.turnstile) window.turnstile.remove(id);
    };
  }, [action]);

  if (!SITE_KEY) return null;
  return <div ref={box} className="human-check" />;
}
