"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";

type ScrollCraftApi = { destroy: () => void };

declare global {
  interface Window {
    ScrollCraft?: {
      mount: (root: Element | string, opts?: Record<string, unknown>) => ScrollCraftApi;
    };
  }
}

/**
 * Loads the scrollcraft engine (vanilla, untouched, in /public/scrollcraft)
 * and mounts it on the landing root. onReady fires on first load and on
 * every client-side re-mount; the effect cleanup tears the instance down so
 * navigating away does not leave its rAF loops running.
 */
export function ScrollCraftMount({ rootId }: { rootId: string }) {
  const api = useRef<ScrollCraftApi | null>(null);

  useEffect(
    () => () => {
      api.current?.destroy();
      api.current = null;
    },
    [],
  );

  return (
    <Script
      src="/scrollcraft/scrollcraft.js"
      strategy="afterInteractive"
      onReady={() => {
        const root = document.getElementById(rootId);
        if (!root || !window.ScrollCraft) return;
        api.current?.destroy();
        api.current = window.ScrollCraft.mount(root);
      }}
    />
  );
}
