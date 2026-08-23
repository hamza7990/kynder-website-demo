'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Wraps App Router soft navigations in `document.startViewTransition`, so the
 * page swap cross-fades (~240ms) and named shared elements morph (topic card →
 * booking header; question preview card → question row).
 *
 * It patches `history.pushState` — the layer *below* every onClick — so every
 * existing handler runs untouched: analytics (`TrackLink`) still fires and
 * Next's own navigation still happens; only the visual DOM swap is wrapped.
 * `usePathname()` is the reliable "new route committed" signal that resolves the
 * transition so it captures the new DOM.
 *
 * A clean no-op where the API is unsupported, or under prefers-reduced-motion.
 * `replaceState` is deliberately left alone so the /questions hash sync and
 * ?topic= swaps never animate.
 */
export function ViewTransitions() {
  const pathname = usePathname();
  const resolveRef = useRef<(() => void) | null>(null);

  // React commits the new route → flush the pending transition's resolver so
  // startViewTransition snapshots the new DOM and runs the animation.
  useEffect(() => {
    if (resolveRef.current) {
      const resolve = resolveRef.current;
      resolveRef.current = null;
      resolve();
    }
  }, [pathname]);

  useEffect(() => {
    const startViewTransition = (
      document as Document & {
        startViewTransition?: (cb: () => Promise<void> | void) => unknown;
      }
    ).startViewTransition?.bind(document);
    if (!startViewTransition) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const original = history.pushState.bind(history);

    history.pushState = function patched(
      this: History,
      ...args: Parameters<History['pushState']>
    ) {
      // Animate only genuine pathname changes; leave reduced motion and
      // same-path (search/hash-only) updates as plain instant navigations.
      let samePath = true;
      try {
        const urlArg = args[2];
        if (urlArg != null) {
          samePath = new URL(urlArg.toString(), location.href).pathname === location.pathname;
        }
      } catch {
        samePath = true;
      }

      if (reduce.matches || samePath) {
        return original(...args);
      }

      // URL updates now (the old route is still on screen); the transition
      // captures that old DOM, then resolves once React commits the new route.
      original(...args);
      startViewTransition(
        () =>
          new Promise<void>((resolve) => {
            resolveRef.current = resolve;
            // Safety: never leave the page frozen under a stuck transition.
            window.setTimeout(() => {
              if (resolveRef.current === resolve) {
                resolveRef.current = null;
                resolve();
              }
            }, 700);
          }),
      );
    } as History['pushState'];

    return () => {
      history.pushState = original;
    };
  }, []);

  return null;
}
