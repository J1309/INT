"use client";

import { useEffect, useRef, useState } from "react";
import "@designcodeio/threeui/style.css";
import { InkSpillThemeSwitch, type ThemeMode } from "@/components/ui/ink-spill-theme-switch";

interface TopDockNavbarProps {
  theme: ThemeMode;
  onThemeChange: (next: ThemeMode) => void;
}

interface DockItem {
  id: string;
  label: string;
  target: string;
  icon: React.ReactNode;
}

const DOCK_ITEMS: DockItem[] = [
  {
    id: "home",
    label: "HOME",
    target: "#top",
    icon: (
      <>
        <rect x="2.25" y="2.25" width="4.5" height="4.5" rx=".8" />
        <rect x="9.25" y="2.25" width="4.5" height="4.5" rx=".8" />
        <rect x="2.25" y="9.25" width="4.5" height="4.5" rx=".8" />
        <rect x="9.25" y="9.25" width="4.5" height="4.5" rx=".8" />
      </>
    ),
  },
  {
    id: "system",
    label: "SYSTEM",
    target: "#system",
    icon: (
      <>
        <circle cx="3" cy="8" r="1.5" />
        <circle cx="12.5" cy="3.5" r="1.5" />
        <circle cx="12.5" cy="12.5" r="1.5" />
        <path d="M4.5 7.3 11 4.2M4.5 8.7l6.5 3.1" />
      </>
    ),
  },
  {
    id: "work",
    label: "PROOF",
    target: "#work",
    icon: (
      <>
        <rect x="2" y="3" width="12" height="10" rx="1.5" />
        <path d="M2 6h12M5 4.5h.01M7 4.5h.01" />
      </>
    ),
  },
  {
    id: "roi",
    label: "ROI",
    target: "#roi",
    icon: (
      <>
        <path d="M2.5 12.5h11" />
        <rect x="3.5" y="8" width="2.2" height="4.5" rx=".4" />
        <rect x="7" y="5.5" width="2.2" height="7" rx=".4" />
        <rect x="10.5" y="3" width="2.2" height="9.5" rx=".4" />
      </>
    ),
  },
  {
    id: "offers",
    label: "OFFERS",
    target: "#offers",
    icon: (
      <>
        <path d="M4 2.25h5.4L12 4.85v8.9H4z" />
        <path d="M9.25 2.25V5h2.7M6 8h4M6 10.5h4" />
      </>
    ),
  },
];

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/**
 * Bespoke top navigation dock for iMPLEMENTAi.ae:
 * - Leftmost edge wordmark badge + centered spring-magnified dock + rightmost Ink Spill switch
 * - Domain-native labels (HOME, SYSTEM, PROOF, ROI, OFFERS) rendered directly in SSR/DOM
 */
export function TopDockNavbar({ theme, onThemeChange }: TopDockNavbarProps) {
  const navRef = useRef<HTMLElement>(null);
  const [activeId, setActiveId] = useState<string>(DOCK_ITEMS[0].id);

  // Magnetic proximity spring physics for the centered top dock
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const reducedMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fineMq = window.matchMedia("(hover:hover) and (pointer:fine)");
    const items = Array.from(nav.querySelectorAll<HTMLElement>("[data-dock-item]")).map((el) => ({
      el,
      baseW: 0,
      baseH: 0,
      val: 0,
      vel: 0,
      target: 0,
    }));

    const PROXIMITY = 122;
    const SPRING = 0.19;
    const DAMPING = 0.7;
    const WIDTH_GROWTH = 17;
    const HEIGHT_GROWTH = 16;
    const DROP = 3.5;

    let enabled = false;
    let hovering = false;
    let animating = false;
    let raf = 0;
    let disposed = false;

    const canAnimate = () =>
      !reducedMq.matches && nav.clientWidth > 0 && window.innerWidth > 600 && fineMq.matches;

    const measure = () => {
      enabled = canAnimate();
      for (const item of items) {
        item.el.style.width = "";
        item.el.style.height = "";
        item.el.style.transform = "";
        item.el.dataset.dockNear = "false";
      }
      for (const item of items) {
        const rect = item.el.getBoundingClientRect();
        item.baseW = rect.width;
        item.baseH = rect.height;
        item.val = 0;
        item.vel = 0;
        item.target = 0;
      }
      hovering = false;
      animating = false;
      nav.dataset.dockState = enabled ? "idle" : "static";
      nav.dataset.dockMax = "0.00";
    };

    const applyLayout = () => {
      for (const item of items) {
        const a = clamp(item.val, 0, 1.08);
        const wGrow = Math.min(WIDTH_GROWTH, item.baseW * 0.24);
        item.el.style.width = `${(item.baseW + wGrow * a).toFixed(2)}px`;
        item.el.style.height = `${(item.baseH + HEIGHT_GROWTH * a).toFixed(2)}px`;
        item.el.style.transform = `translateY(${(a * DROP).toFixed(2)}px)`;
      }
    };

    const relax = () => {
      hovering = false;
      animating = true;
      for (const item of items) {
        item.target = 0;
        item.el.dataset.dockNear = "false";
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!enabled) return;
      const rects = items.map((item) => item.el.getBoundingClientRect());
      for (let i = 0; i < items.length; i += 1) {
        const center = rects[i].left + rects[i].width * 0.5;
        const n = clamp(1 - Math.abs(e.clientX - center) / PROXIMITY, 0, 1);
        const smooth = n * n * (3 - 2 * n);
        items[i].target = smooth;
        items[i].el.dataset.dockNear = smooth > 0.08 ? "true" : "false";
      }
      hovering = true;
      animating = true;
      nav.dataset.dockState = "active";
    };

    const onWindowMove = (e: PointerEvent) => {
      if (!hovering) return;
      const navRect = nav.getBoundingClientRect();
      const maxBottom = Math.max(
        navRect.bottom,
        ...items.map((item) => item.el.getBoundingClientRect().bottom)
      );
      if (
        e.clientX < navRect.left ||
        e.clientX > navRect.right ||
        e.clientY < navRect.top ||
        e.clientY > maxBottom
      ) {
        relax();
      }
    };

    const onFocusIn = (e: FocusEvent) => {
      if (!enabled) return;
      const targetEl = (e.target as HTMLElement | null)?.closest("[data-dock-item]");
      const idx = items.findIndex((item) => item.el === targetEl);
      if (idx < 0) return;
      items.forEach((item, i) => {
        item.target = i === idx ? 1 : Math.abs(i - idx) === 1 ? 0.24 : 0;
        item.el.dataset.dockNear = item.target > 0.08 ? "true" : "false";
      });
      hovering = false;
      animating = true;
      nav.dataset.dockState = "focus";
    };

    const onFocusOut = () => {
      window.requestAnimationFrame(() => {
        if (!nav.contains(document.activeElement)) relax();
      });
    };

    const tick = () => {
      if (enabled && animating) {
        let moving = false;
        let peak = 0;
        for (const item of items) {
          item.vel += (item.target - item.val) * SPRING;
          item.vel *= DAMPING;
          item.val += item.vel;
          if (Math.abs(item.target - item.val) < 1e-3 && Math.abs(item.vel) < 1e-3) {
            item.val = item.target;
            item.vel = 0;
          } else {
            moving = true;
          }
          peak = Math.max(peak, clamp(item.val, 0, 1.08));
        }
        applyLayout();
        nav.dataset.dockMax = peak.toFixed(2);
        if (!moving) {
          animating = false;
          if (items.every((item) => item.target === 0)) {
            nav.dataset.dockState = "idle";
          }
        }
      }
      raf = window.requestAnimationFrame(tick);
    };

    document.fonts?.ready.then(() => {
      if (!disposed) measure();
    });

    const ro = new ResizeObserver(measure);
    ro.observe(nav.parentElement ?? nav);

    nav.addEventListener("pointermove", onPointerMove);
    nav.addEventListener("pointerleave", relax);
    nav.addEventListener("focusin", onFocusIn);
    nav.addEventListener("focusout", onFocusOut);
    window.addEventListener("pointermove", onWindowMove, { passive: true });
    reducedMq.addEventListener("change", measure);
    fineMq.addEventListener("change", measure);

    measure();
    raf = window.requestAnimationFrame(tick);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      nav.removeEventListener("pointermove", onPointerMove);
      nav.removeEventListener("pointerleave", relax);
      nav.removeEventListener("focusin", onFocusIn);
      nav.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("pointermove", onWindowMove);
      reducedMq.removeEventListener("change", measure);
      fineMq.removeEventListener("change", measure);
    };
  }, []);

  const handleNavigate = (item: DockItem) => {
    setActiveId(item.id);
    const section = document.querySelector<HTMLElement>(item.target);
    if (section) {
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <header role="banner" className="imp-top-nav-shell">
      {/* Brand logo pinned over the far leftmost edge */}
      <a href="#top" aria-label="iMPLEMENTAi.ae home" className="imp-edge-brand">
        <img
          src="/images/implementai/logo.png"
          alt="iMPLEMENTAi"
          width={996}
          height={150}
          className="imp-logo-light h-[18px] sm:h-[20px] w-auto block"
        />
        <img
          src="/images/implementai/logo-dark.png"
          alt="iMPLEMENTAi"
          width={996}
          height={150}
          className="imp-logo-dark h-[18px] sm:h-[20px] w-auto block"
        />
      </a>

      {/* Centered spring-magnified navigation dock */}
      <div className="imp-dock-center">
        <div className="shader-frame imp-dock-frame">
          <div className="animated-top-dock-component imp-dock-bar">
            <nav
              ref={navRef}
              className="animated-top-dock__nav"
              aria-label="Primary navigation"
              data-dock-state="idle"
              data-dock-max="0.00"
            >
              {DOCK_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  data-dock-item="true"
                  aria-pressed={activeId === item.id}
                  onClick={() => handleNavigate(item)}
                  className="animated-top-dock__item animated-top-dock__link"
                >
                  <span className="animated-top-dock__icon" aria-hidden="true">
                    <svg viewBox="0 0 16 16">{item.icon}</svg>
                  </span>
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>

      {/* Organic Ink Spill Theme Switch pinned on the far rightmost edge */}
      <InkSpillThemeSwitch theme={theme} onThemeChange={onThemeChange} />
    </header>
  );
}
