"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";

export type ThemeMode = "light" | "dark";

interface InkSpillThemeSwitchProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

const PIXEL_COLS = 8;
const PIXEL_ROWS = 6;
const TOTAL_TILES = PIXEL_COLS * PIXEL_ROWS;

/**
 * Deterministic seeded shuffle (Mulberry32) so the pixel tile order is
 * randomized visually yet 100% consistent across renders (no hydration drift).
 */
function buildDeterministicTileOrder(count: number, seed: number): number[] {
  const order = Array.from({ length: count }, (_, i) => i);
  let state = seed >>> 0;
  const rand = () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  for (let i = order.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  return order;
}

type TransitionPhase = "idle" | "cover" | "reveal";

/**
 * Pixel-grid theme switch inspired by SmoothUI PagePreloader (pixel variant):
 * - Deterministic seeded columns x rows pixel grid covers the screen in the target theme tone
 * - Swaps theme at peak coverage, then fades tiles out in deterministic staggered order
 * - Respects prefers-reduced-motion (instant swap, zero grid delay) and unmounts cleanly
 */
export function InkSpillThemeSwitch({ theme, onThemeChange }: InkSpillThemeSwitchProps) {
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [targetTheme, setTargetTheme] = useState<ThemeMode>(theme);
  const [mounted, setMounted] = useState(false);

  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    setMounted(true);
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const coverDelays = useMemo(() => {
    const order = buildDeterministicTileOrder(TOTAL_TILES, 13092026);
    const delays = new Array<number>(TOTAL_TILES);
    order.forEach((tileIdx, rank) => {
      delays[tileIdx] = (rank / TOTAL_TILES) * 0.22;
    });
    return delays;
  }, []);

  const revealDelays = useMemo(() => {
    const order = buildDeterministicTileOrder(TOTAL_TILES, 20261309);
    const delays = new Array<number>(TOTAL_TILES);
    order.forEach((tileIdx, rank) => {
      delays[tileIdx] = (rank / TOTAL_TILES) * 0.28;
    });
    return delays;
  }, []);

  const isDark = theme === "dark";

  const commitTheme = (next: ThemeMode) => {
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("implementai-theme", next);
    } catch {
      // Ignore storage restrictions
    }
    onThemeChange(next);
  };

  const handleToggle = () => {
    if (phase !== "idle") return;
    const next: ThemeMode = isDark ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      commitTheme(next);
      return;
    }

    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];

    setTargetTheme(next);
    setPhase("cover");

    // Once all pixel tiles have covered the viewport, swap theme and start pixel reveal
    const swapTimer = window.setTimeout(() => {
      commitTheme(next);
      setPhase("reveal");
    }, 340);

    // Unmount overlay completely once the final staggered tile has faded out
    const doneTimer = window.setTimeout(() => {
      setPhase("idle");
    }, 780);

    timersRef.current.push(swapTimer, doneTimer);
  };

  const tileFill = targetTheme === "dark" ? "#111214" : "#fbfdff";
  const accentTileFill = targetTheme === "dark" ? "#1d222b" : "#eef5ff";

  return (
    <>
      <button
        type="button"
        onClick={handleToggle}
        aria-pressed={isDark}
        aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        className={`imp-theme-toggle ${phase !== "idle" ? "is-spilling" : ""}`}
      >
        <span className="imp-ink-well" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="w-[16px] h-[16px] overflow-visible">
            {isDark ? (
              <g
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4.2" fill="#7cc4ff" stroke="currentColor" />
                <line x1="12" y1="2.5" x2="12" y2="4.8" />
                <line x1="12" y1="19.2" x2="12" y2="21.5" />
                <line x1="2.5" y1="12" x2="4.8" y2="12" />
                <line x1="19.2" y1="12" x2="21.5" y2="12" />
                <line x1="5.3" y1="5.3" x2="6.9" y2="6.9" />
                <line x1="17.1" y1="17.1" x2="18.7" y2="18.7" />
                <line x1="18.7" y1="5.3" x2="17.1" y2="6.9" />
                <line x1="6.9" y1="17.1" x2="5.3" y2="18.7" />
              </g>
            ) : (
              <g>
                <path
                  d="M12 2.8 C12 2.8 6.2 9.8 6.2 14.3 C6.2 17.7 8.8 20.5 12 20.5 C15.2 20.5 17.8 17.7 17.8 14.3 C17.8 9.8 12 2.8 12 2.8 Z"
                  fill="currentColor"
                />
                <path
                  d="M9.6 14.4 C9.6 16.1 10.6 17.4 12.1 17.6"
                  fill="none"
                  stroke="#7cc4ff"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </g>
            )}
          </svg>
        </span>
      </button>

      {mounted &&
        phase !== "idle" &&
        createPortal(
          <div
            role="status"
            aria-live="polite"
            className="fixed inset-0 z-[180] pointer-events-none grid"
            style={{
              gridTemplateColumns: `repeat(${PIXEL_COLS}, 1fr)`,
              gridTemplateRows: `repeat(${PIXEL_ROWS}, 1fr)`,
            }}
          >
            <span className="sr-only">Switching theme</span>
            {Array.from({ length: TOTAL_TILES }, (_, i) => {
              const isCover = phase === "cover";
              const isSubtleTone = i % 7 === 0;
              return (
                <motion.div
                  key={i}
                  aria-hidden="true"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={
                    isCover
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    duration: isCover ? 0.12 : 0.16,
                    delay: isCover ? coverDelays[i] : revealDelays[i],
                    ease: [0.23, 1, 0.32, 1],
                  }}
                  style={{
                    backgroundColor: isSubtleTone ? accentTileFill : tileFill,
                    willChange: "opacity, transform",
                  }}
                />
              );
            })}
          </div>,
          document.body
        )}
    </>
  );
}
