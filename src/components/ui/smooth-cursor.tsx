"use client";

import { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input[type="range"], summary, label, .cursor-grab';
const NATIVE_CURSOR_SELECTOR =
  'input:not([type="range"]), textarea, select, [contenteditable="true"], [data-feedback-toolbar], [data-annotation-popup]';

/**
 * Small, zero-lag precision smooth cursor for fine desktop pointers:
 * - Instant 6px azure center dot + frame-rate-independent exponentially damped 22px ring
 * - Caches hover/press/target state so zero redundant DOM mutations occur while scrolling
 * - Auto-pauses rAF at rest and restores native cursor on inputs, Agentation UI, and touch
 */
export function SmoothCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fineMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!fineMq.matches || reducedMq.matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let visible = false;
    let hovering = false;
    let pressing = false;
    let suppressed = false;
    let raf = 0;
    let lastTime = 0;

    let lastTarget: EventTarget | null = null;
    let lastShow: boolean | null = null;
    let lastHover: boolean | null = null;
    let lastPress: boolean | null = null;

    let tx = -100;
    let ty = -100;
    let rx = -100;
    let ry = -100;

    const syncVisualState = () => {
      const show = visible && !suppressed;
      if (show !== lastShow) {
        lastShow = show;
        dot.style.opacity = show ? "1" : "0";
        ring.style.opacity = show ? "1" : "0";
        document.documentElement.classList.toggle("has-custom-cursor", show);
      }
      if (hovering !== lastHover) {
        lastHover = hovering;
        const val = hovering ? "true" : "false";
        ring.dataset.hover = val;
        dot.dataset.hover = val;
      }
      if (pressing !== lastPress) {
        lastPress = pressing;
        const val = pressing ? "true" : "false";
        ring.dataset.press = val;
        dot.dataset.press = val;
      }
    };

    const tick = (now: number) => {
      const dt = lastTime ? Math.min(0.05, (now - lastTime) / 1000) : 1 / 60;
      lastTime = now;

      // Exponential smoothing is identical across 60Hz, 120Hz, and 144Hz displays
      const alpha = 1 - Math.exp(-14 * dt);
      rx += (tx - rx) * alpha;
      ry += (ty - ry) * alpha;

      ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;

      const settled = Math.abs(tx - rx) < 0.12 && Math.abs(ty - ry) < 0.12;
      if (!settled && visible && !suppressed) {
        raf = window.requestAnimationFrame(tick);
      } else {
        rx = tx;
        ry = ty;
        ring.style.transform = `translate3d(${rx.toFixed(2)}px, ${ry.toFixed(2)}px, 0)`;
        raf = 0;
        lastTime = 0;
      }
    };

    const wake = () => {
      if (!raf) {
        lastTime = 0;
        raf = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX;
      ty = e.clientY;

      // Inner precision dot tracks immediately with zero perceived hang
      dot.style.transform = `translate3d(${tx}px, ${ty}px, 0)`;

      if (!visible) {
        rx = tx;
        ry = ty;
        ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
        visible = true;
      }

      if (e.target !== lastTarget) {
        lastTarget = e.target;
        const target = e.target as HTMLElement | null;
        suppressed = Boolean(target?.closest(NATIVE_CURSOR_SELECTOR));
        hovering = !suppressed && Boolean(target?.closest(INTERACTIVE_SELECTOR));
      }

      syncVisualState();
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pressing = true;
      syncVisualState();
    };

    const onPointerUp = () => {
      if (!pressing) return;
      pressing = false;
      syncVisualState();
    };

    const onWindowLeave = () => {
      visible = false;
      pressing = false;
      hovering = false;
      lastTarget = null;
      syncVisualState();
    };

    const onMediaChange = () => {
      if (!fineMq.matches || reducedMq.matches) {
        visible = false;
        syncVisualState();
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onWindowLeave);
    window.addEventListener("blur", onWindowLeave);
    fineMq.addEventListener("change", onMediaChange);
    reducedMq.addEventListener("change", onMediaChange);

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onWindowLeave);
      window.removeEventListener("blur", onWindowLeave);
      fineMq.removeEventListener("change", onMediaChange);
      reducedMq.removeEventListener("change", onMediaChange);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="imp-cursor-ring" aria-hidden="true">
        <span className="imp-cursor-ring-inner" />
      </div>
      <div ref={dotRef} className="imp-cursor-dot" aria-hidden="true">
        <span className="imp-cursor-dot-inner" />
      </div>
    </>
  );
}
