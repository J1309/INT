"use client";

import { useRef, useState, type MouseEvent } from "react";
import { flushSync } from "react-dom";

export type ThemeMode = "light" | "dark";

interface InkSpillThemeSwitchProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
}

type DocumentWithViewTransition = Document & {
  startViewTransition?: (cb: () => void) => ViewTransitionLike;
};

interface Droplet {
  angle: number;
  baseRadius: number;
  lead: number;
  size: number;
  drift: number;
}

const VERTICES = 48;

/**
 * Computes an irregular organic ink-blotch polygon centered at (cx, cy).
 * Using a fixed vertex count across every keyframe allows smooth GPU interpolation
 * inside ::view-transition-new(root) while preserving organic ink fingers.
 */
function buildOrganicInkPolygon(
  cx: number,
  cy: number,
  radius: number,
  phase: number,
  wobble: number
): string {
  const pts: string[] = [];
  for (let i = 0; i < VERTICES; i += 1) {
    const theta = (i / VERTICES) * Math.PI * 2;
    const lobe =
      1 +
      wobble *
        (0.16 * Math.sin(3 * theta + phase) +
          0.11 * Math.cos(5 * theta - phase * 1.4) +
          0.07 * Math.sin(8 * theta + phase * 0.9) +
          0.04 * Math.cos(13 * theta + phase * 1.7));
    const r = Math.max(0, radius * lobe);
    const x = cx + Math.cos(theta) * r;
    const y = cy + Math.sin(theta) * r;
    pts.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
  }
  return `polygon(${pts.join(", ")})`;
}

/**
 * Runs a lightweight full-viewport canvas pass for satellite ink droplets
 * flying ahead of the expanding ink wave (and full blotch fallback if the
 * browser does not support document.startViewTransition).
 */
function runInkSplatterCanvas({
  cx,
  cy,
  maxR,
  targetTheme,
  duration,
  fallbackSwap,
}: {
  cx: number;
  cy: number;
  maxR: number;
  targetTheme: ThemeMode;
  duration: number;
  fallbackSwap?: () => void;
}) {
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  canvas.style.cssText =
    "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:9999;";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    fallbackSwap?.();
    return;
  }
  ctx.scale(dpr, dpr);

  const seed = Math.random() * Math.PI * 2;
  const inkColor = targetTheme === "dark" ? "#0c0c0b" : "#ffffff";
  const rimColor = targetTheme === "dark" ? "rgba(255, 250, 141, 0.36)" : "rgba(20, 20, 18, 0.22)";

  const droplets: Droplet[] = Array.from({ length: 16 }, (_, idx) => ({
    angle: (idx / 16) * Math.PI * 2 + (Math.random() - 0.5) * 0.32,
    baseRadius: 0.94 + Math.random() * 0.2,
    lead: 14 + Math.random() * 44,
    size: 2.5 + Math.random() * 6.5,
    drift: (Math.random() - 0.5) * 0.16,
  }));

  const start = performance.now();
  let swapped = false;

  const drawFrame = (now: number) => {
    const raw = Math.min(1, (now - start) / duration);
    // Cubic ease-out matching the View Transition spill curve
    const eased = 1 - Math.pow(1 - raw, 3);
    ctx.clearRect(0, 0, w, h);

    const currentR = maxR * 1.18 * eased;
    const wobble = Math.max(0.06, 1 - eased * 0.82);

    if (fallbackSwap) {
      // Fallback path for browsers without View Transitions API
      if (raw >= 0.56 && !swapped) {
        swapped = true;
        fallbackSwap();
      }
      const alpha = raw < 0.62 ? 1 : Math.max(0, 1 - (raw - 0.62) / 0.38);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = inkColor;
      ctx.beginPath();
      for (let i = 0; i <= VERTICES; i += 1) {
        const theta = (i / VERTICES) * Math.PI * 2;
        const lobe =
          1 +
          wobble *
            (0.16 * Math.sin(3 * theta + seed) +
              0.11 * Math.cos(5 * theta - seed * 1.4) +
              0.07 * Math.sin(8 * theta + seed * 0.9));
        const r = currentR * lobe;
        const x = cx + Math.cos(theta) * r;
        const y = cy + Math.sin(theta) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    } else {
      // Wet-ink leading edge halo + satellite splatter droplets ahead of the clip wave
      const edgeAlpha = Math.sin(raw * Math.PI) * 0.92;
      if (edgeAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = edgeAlpha;
        ctx.strokeStyle = rimColor;
        ctx.lineWidth = Math.max(1.5, 5.5 * (1 - raw));
        ctx.beginPath();
        for (let i = 0; i <= VERTICES; i += 1) {
          const theta = (i / VERTICES) * Math.PI * 2;
          const lobe =
            1 +
            wobble *
              (0.16 * Math.sin(3 * theta + seed) +
                0.11 * Math.cos(5 * theta - seed * 1.4) +
                0.07 * Math.sin(8 * theta + seed * 0.9) +
                0.04 * Math.cos(13 * theta + seed * 1.7));
          const r = currentR * lobe;
          const x = cx + Math.cos(theta) * r;
          const y = cy + Math.sin(theta) * r;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();

        // Satellite ink drops splashing outward along the wavefront
        ctx.fillStyle = inkColor;
        for (const drop of droplets) {
          const theta = drop.angle + drop.drift * eased;
          const dist = currentR * drop.baseRadius + drop.lead * Math.sin(raw * Math.PI);
          const x = cx + Math.cos(theta) * dist;
          const y = cy + Math.sin(theta) * dist;
          const r = drop.size * (1 - raw * 0.55);
          if (r > 0.4) {
            ctx.beginPath();
            ctx.ellipse(x, y, r * 1.35, r * 0.85, theta, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }
    }

    if (raw < 1) {
      window.requestAnimationFrame(drawFrame);
    } else {
      canvas.remove();
    }
  };

  window.requestAnimationFrame(drawFrame);
}

/**
 * Ink Spill Theme Switch inspired by 21st.dev/@kedhareswer/components/ink-spill-theme-switch:
 * - Organic 48-vertex irregular ink blotch spill expanding from the button's exact coordinates
 * - Uses View Transitions API + GPU-interpolated polygon keyframes + wet-ink splatter canvas
 * - Falls back cleanly on browsers without View Transitions and respects prefers-reduced-motion
 */
export function InkSpillThemeSwitch({ theme, onThemeChange }: InkSpillThemeSwitchProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [spilling, setSpilling] = useState(false);

  const isDark = theme === "dark";

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    if (spilling) return;
    const next: ThemeMode = isDark ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const applyTheme = () => {
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem("implementai-theme", next);
      } catch {
        // Ignore storage restrictions
      }
      flushSync(() => {
        onThemeChange(next);
      });
    };

    if (reduced) {
      applyTheme();
      return;
    }

    const rect = buttonRef.current?.getBoundingClientRect();
    const cx = rect ? rect.left + rect.width / 2 : e.clientX;
    const cy = rect ? rect.top + rect.height / 2 : e.clientY;
    const maxR = Math.hypot(
      Math.max(cx, window.innerWidth - cx),
      Math.max(cy, window.innerHeight - cy)
    );

    const doc = document as DocumentWithViewTransition;
    const duration = 760;

    if (typeof doc.startViewTransition === "function") {
      setSpilling(true);
      const seed = Math.random() * Math.PI * 2;
      const steps = 16;
      const keyframes: string[] = [];

      for (let i = 0; i <= steps; i += 1) {
        const t = i / steps;
        const r = maxR * 1.24 * t;
        const wobble = Math.max(0.05, 1 - t * 0.85);
        keyframes.push(buildOrganicInkPolygon(cx, cy, r, seed + t * 0.6, wobble));
      }

      const transition = doc.startViewTransition(() => {
        applyTheme();
      });

      transition.ready
        .then(() => {
          document.documentElement.animate(
            { clipPath: keyframes },
            {
              duration,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );

          runInkSplatterCanvas({
            cx,
            cy,
            maxR,
            targetTheme: next,
            duration,
          });
        })
        .catch(() => {
          // If view transition was aborted, theme is already applied
        });

      transition.finished.finally(() => {
        setSpilling(false);
      });
    } else {
      setSpilling(true);
      runInkSplatterCanvas({
        cx,
        cy,
        maxR,
        targetTheme: next,
        duration,
        fallbackSwap: applyTheme,
      });
      window.setTimeout(() => setSpilling(false), duration);
    }
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={handleToggle}
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Spill light theme" : "Spill dark ink theme"}
      className={`imp-theme-toggle ${spilling ? "is-spilling" : ""}`}
    >
      <span className="imp-ink-well" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="w-[16px] h-[16px] overflow-visible">
          {isDark ? (
            /* Luminous sapphire sun icon for switching back to porcelain light mode */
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
            /* Organic obsidian ink droplet for spilling dark mode */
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
      <span className="imp-theme-label">{isDark ? "LIGHT" : "NIGHT"}</span>
    </button>
  );
}
