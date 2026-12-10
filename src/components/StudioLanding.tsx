"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { AboutStudioSection } from "@/components/AboutStudioSection";
import { BlueprintLightbox } from "@/components/BlueprintLightbox";
import { Drawers, type DrawerKind } from "@/components/Drawers";
import { EvidenceSpotlight } from "@/components/EvidenceSpotlight";
import { MotionOffersShowcase } from "@/components/MotionOffersShowcase";
import { PictureRailGallery } from "@/components/PictureRailGallery";
import { RoiInstrumentSection } from "@/components/RoiInstrumentSection";
import { StudioFooter } from "@/components/StudioFooter";
import { TopDockNavbar } from "@/components/TopDockNavbar";
import { FluidType } from "@/components/ui/fluid-type";
import type { ThemeMode } from "@/components/ui/ink-spill-theme-switch";
import type { BlueprintItem } from "@/data/blueprints";
import { CONTACT_CHANNELS } from "@/data/company";
import type { ScopeOfferKey } from "@/lib/roi";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function StudioLanding() {
  const rootRef = useRef<HTMLDivElement>(null);
  const introStageRef = useRef<HTMLDivElement>(null);

  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintItem | null>(null);
  const [activeDrawer, setActiveDrawer] = useState<DrawerKind>(null);
  const [, setSelectedScope] = useState<ScopeOfferKey>("start");
  const [theme, setTheme] = useState<ThemeMode>("light");

  // Restore persisted theme preference cleanly after hydration
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("implementai-theme");
      if (saved === "dark" || saved === "light") {
        document.documentElement.dataset.theme = saved;
        setTheme(saved);
      } else {
        document.documentElement.dataset.theme = "light";
      }
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  }, []);

  // Main GSAP 3.15 + ScrollTrigger + SplitText choreography
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const splitInstances: SplitText[] = [];

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        if (introStageRef.current) {
          gsap.set(introStageRef.current, { display: "none" });
        }
        gsap.set(".imp-top-nav-shell", { yPercent: 0, opacity: 1 });
        gsap.set(".hero-fluid-stage, .animate-on-load, .partner-animate", {
          opacity: 1,
          y: 0,
        });
        return;
      }

      // 1. Preloader shrinking preview cover timeline + hero reveal
      const introTl = gsap.timeline({ defaults: { ease: "power4.out" } });

      introTl
        .fromTo(
          ".intro-cover-bar",
          { width: "0%" },
          { width: "100%", duration: 0.6, ease: "power2.inOut" },
          0.08
        )
        .to(
          ".intro-cover-wipe",
          { height: "0px", duration: 0.42, ease: "power3.inOut" },
          0.38
        )
        .to(
          ".intro-cover-frame",
          { width: "48%", height: "54%", duration: 0.62, ease: "expo.inOut" },
          0.68
        )
        .to(
          ".intro-cover-stage",
          {
            opacity: 0,
            duration: 0.38,
            ease: "power2.out",
            onComplete: () => {
              if (introStageRef.current) {
                introStageRef.current.style.display = "none";
              }
            },
          },
          1.16
        )
        .fromTo(
          ".hero-fluid-stage",
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62, ease: "power4.out" },
          1.2
        )
        .fromTo(
          ".animate-on-load",
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.62, stagger: 0.045, ease: "power3.out" },
          1.3
        )
        .fromTo(
          ".imp-top-nav-shell",
          { yPercent: -100, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.48, ease: "power3.out" },
          1.38
        );

      // 2. Hairline rules draw 0% -> 100% width on scroll
      gsap.utils.toArray<HTMLElement>(".imp-rule").forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: line,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // 3. Scrubbed SplitText word-fade (opacity 20% -> 100%, linear, staggered)
      gsap.utils.toArray<HTMLElement>(".split-scrub").forEach((el) => {
        const split = SplitText.create(el, { type: "words" });
        splitInstances.push(split);
        gsap.fromTo(
          split.words,
          { opacity: 0.22 },
          {
            opacity: 1,
            stagger: 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 86%",
              end: "top 34%",
              scrub: true,
            },
          }
        );
      });

      // 4. Kinetic tiles stagger in smoothly
      gsap.fromTo(
        ".partner-animate",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".about-kinetic-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      // 5. Repeating 4-layer giant wordmark scroll stagger
      gsap.fromTo(
        ".logo-animation-half",
        { y: 36, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          ease: "none",
          scrollTrigger: {
            trigger: ".logo-animation-holder",
            start: "top 85%",
            end: "top 25%",
            scrub: true,
          },
        }
      );
    }, root);

    return () => {
      splitInstances.forEach((s) => s.revert());
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* =======================================================
          HERO-PREVIEW PRELOADER
          ======================================================= */}
      <div ref={introStageRef} className="intro-cover-stage" aria-hidden="true">
        <div className="intro-cover-frame intro-preview-card">
          <div className="intro-cover-wipe" />
          <div className="intro-preview-body">
            <div className="flex items-center justify-between w-full text-[11px] font-semibold tracking-[0.14em] text-[#4b5568]">
              <span>iMPLEMENTAi.ae</span>
              <span className="uppercase">Dubai, UAE · Implementation from AED 3,500</span>
            </div>

            <div className="my-auto py-8 flex flex-col items-center text-center">
              <img
                src="/images/implementai/logo.png"
                alt="iMPLEMENTAi"
                width={996}
                height={150}
                className="w-[min(76vw,540px)] h-auto block"
              />
              <p className="mt-5 mb-0 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#111827]">
                ChatGPT Business Setup · Agentic AI Operations
              </p>
            </div>

            <div className="flex items-center justify-between w-full text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4b5568]">
              <span>Custom Skills / ChatGPT Business / FolderDesk</span>
              <span>Proof Before Promises</span>
            </div>
          </div>
          <div className="intro-cover-bar" />
        </div>
      </div>

      {/* =======================================================
          NAVBAR: EDGE BRAND + BESPOKE TOP DOCK + INK SPILL SWITCH
          ======================================================= */}
      <TopDockNavbar theme={theme} onThemeChange={setTheme} />

      <main id="main-content">
        {/* =======================================================
            HERO: FLUIDTYPE LUXURY AZURE STAGE
            ======================================================= */}
        <section id="top" className="hero">
          <div className="imp-container flex-1 flex flex-col">
            <div className="hero-text-wrapper">
              <div className="logo-holder">
                <div className="hero-fluid-stage">
                  <FluidType
                    lines={["iMPLEMENTAi.ae"]}
                    surface={theme}
                    outline={
                      theme === "dark" ? "rgba(248,250,252,0.45)" : "rgba(17,24,39,0.68)"
                    }
                    colors={["#2b7fff", "#67b7ff", "#f97316", "#ffb347"]}
                    brushSize={136}
                    aberration={52}
                    spill={0.24}
                    linger={1.35}
                    swirl={1.15}
                    className="font-bold tracking-[-0.03em]"
                  />
                </div>

                <div className="hero-links-holder">
                  <div className="hero-content">
                    <div className="hero-content-holder">
                      <div className="animate-on-load">
                        <div className="small-text">CHATGPT BUSINESS SETUP</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">CUSTOM SKILLS · AED 97</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">AI BUILD WITH YOU</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">FOLDERDESK AI OS</div>
                      </div>
                    </div>

                    <div className="hero-content-holder">
                      <div className="animate-on-load">
                        <div className="small-text">Dubai, UAE</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">From AED 3,500</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">OpenAI Seat Separate</div>
                      </div>
                      <div className="animate-on-load">
                        <div className="small-text">Human-In-The-Loop</div>
                      </div>
                    </div>
                  </div>

                  <div className="hero-content no-gird">
                    <div className="hero-content-holder right">
                      <div className="animate-on-load">
                        <a
                          href={CONTACT_CHANNELS.whatsappUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="small-link"
                          aria-label="WhatsApp iMPLEMENTAi (opens in new tab)"
                        >
                          <div className="small-text">WhatsApp ↗</div>
                        </a>
                      </div>
                      <div className="animate-on-load">
                        <button
                          type="button"
                          onClick={() => setActiveDrawer("archive")}
                          className="small-link bg-transparent border-0 p-0 cursor-pointer"
                        >
                          <div className="small-text">11 UAE Industries ↗</div>
                        </button>
                      </div>
                      <div className="animate-on-load">
                        <button
                          type="button"
                          onClick={() => setActiveDrawer("team")}
                          className="small-link bg-transparent border-0 p-0 cursor-pointer"
                        >
                          <div className="small-text">Free 17-Module Course ↗</div>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="hero-paragraph-holder grid-hero">
                <div className="hero-holder">
                  <div className="animate-on-load">
                    <h1 className="hero-h5">
                      Turn the work your team repeats every week into reusable ChatGPT workflows.
                    </h1>
                  </div>
                </div>

                <div className="hero-paragraph-container">
                  <div className="animate-on-load">
                    <p className="m-0">
                      We turn ordinary ChatGPT into a governed agentic AI operating system around
                      your company context, tools, rules, and approvals. Start with a free 30-minute
                      session with David or test one Custom Skill for AED 97.
                    </p>
                  </div>

                  <div className="hero-button-holder">
                    <div className="animate-on-load">
                      <a
                        href={CONTACT_CHANNELS.bookingUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="imp-btn"
                      >
                        <span className="button-text-holder">
                          <span className="button-text">Free AI Implementation Session</span>
                          <span className="button-text" aria-hidden="true">
                            Free AI Implementation Session
                          </span>
                        </span>
                        <ArrowUpRight size={17} weight="bold" aria-hidden="true" />
                      </a>
                    </div>

                    <div className="animate-on-load">
                      <a href="#roi" className="imp-btn secondary">
                        <span className="button-text-holder">
                          <span className="button-text">Calculate Your ROI</span>
                          <span className="button-text" aria-hidden="true">
                            Calculate Your ROI
                          </span>
                        </span>
                        <span className="cobalt-dot" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* =======================================================
            THE OPERATING LAYER (TELEMETRY + KINETIC 8-TILE DECK)
            ======================================================= */}
        <AboutStudioSection />

        {/* =======================================================
            PROOF & BLUEPRINTS: INTERACTIVE PICTURE RAIL GALLERY
            ======================================================= */}
        <PictureRailGallery
          onInspectBlueprint={setActiveBlueprint}
          onOpenArchive={() => setActiveDrawer("archive")}
        />

        {/* =======================================================
            INTERACTIVE ROI LEDGER (ARCHITECTURAL CALCULATOR)
            ======================================================= */}
        <RoiInstrumentSection onSelectScope={setSelectedScope} />

        {/* =======================================================
            FLAGSHIP OFFERS: KINETIC MOTION SPOTLIGHT DECK
            ======================================================= */}
        <MotionOffersShowcase onSelectScope={setSelectedScope} />

        {/* =======================================================
            REPEATING GIANT WORDMARK SPLIT + UNBOXED EVIDENCE SPOTLIGHT
            ======================================================= */}
        <section className="review-atelier-section relative overflow-hidden section-spacing border-y">
          {/* Custom architectural dot-matrix & precision orbital hairline backdrop (zero gradients) */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
            preserveAspectRatio="xMidYMid slice"
            viewBox="0 0 1440 900"
          >
            <defs>
              <pattern
                id="imp-review-dots"
                width="28"
                height="28"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="2" cy="2" r="1.15" fill="var(--tokens--primary)" opacity="0.22" />
              </pattern>
            </defs>

            {/* Tactile micro-dot architectural ground */}
            <rect width="1440" height="900" fill="url(#imp-review-dots)" />

            {/* Subtle asymmetric editorial vertical & horizontal framing hairlines */}
            <line x1="96" y1="0" x2="96" y2="900" stroke="var(--tokens--primary)" strokeWidth="1" opacity="0.14" />
            <line x1="1344" y1="0" x2="1344" y2="900" stroke="var(--tokens--primary)" strokeWidth="1" opacity="0.14" />
            <line x1="0" y1="530" x2="1440" y2="530" stroke="var(--tokens--primary)" strokeWidth="1" opacity="0.1" />

            {/* Concentric precision gallery arcs centered behind the pull-quote */}
            <g fill="none" stroke="var(--tokens--primary)">
              <circle cx="720" cy="530" r="245" strokeWidth="1" opacity="0.18" />
              <circle cx="720" cy="530" r="365" strokeWidth="1" strokeDasharray="5 9" opacity="0.2" />
              <circle cx="720" cy="530" r="490" strokeWidth="1" opacity="0.11" />
              <circle cx="720" cy="530" r="640" strokeWidth="1" strokeDasharray="2 12" opacity="0.12" />
            </g>

            {/* Cardinal architectural registration ticks */}
            <g stroke="var(--tokens--primary)" strokeWidth="1.25" opacity="0.34">
              <path d="M96 44 v16 M88 52 h16" />
              <path d="M1344 44 v16 M1336 52 h16" />
              <path d="M96 840 v16 M88 848 h16" />
              <path d="M1344 840 v16 M1336 848 h16" />
            </g>

            {/* Quiet solid geometric accent dots on the outer orbit */}
            <circle cx="355" cy="530" r="3.5" fill="var(--tokens--primary)" opacity="0.38" />
            <circle cx="1085" cy="530" r="3.5" fill="var(--tokens--primary)" opacity="0.38" />
            <circle cx="720" cy="165" r="3" fill="var(--tokens--accent)" opacity="0.4" />
          </svg>

          <div className="imp-container-wide relative z-10">
            <div className="text-center">
              <p className="paragraph-title m-0">Proof Before Promises</p>
            </div>

            <div className="logo-animation-holder" aria-hidden="true">
              <div className="logo-animation-half _1">
                <div className="logo-text">iMPLEMENTAi.ae</div>
              </div>
              <div className="logo-animation-half _2">
                <div className="logo-text">iMPLEMENTAi.ae</div>
              </div>
              <div className="logo-animation-half _3">
                <div className="logo-text">iMPLEMENTAi.ae</div>
              </div>
              <div className="logo-animation-full">
                <div className="logo-text">iMPLEMENTAi.ae</div>
              </div>
            </div>

            <EvidenceSpotlight />

            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveDrawer("faq")}
                className="imp-btn secondary"
              >
                <span className="button-text-holder">
                  <span className="button-text">Read Governance, Pricing &amp; 9 FAQs</span>
                  <span className="button-text" aria-hidden="true">
                    Read Governance, Pricing &amp; 9 FAQs
                  </span>
                </span>
                <ArrowRight size={16} weight="bold" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setActiveDrawer("team")}
                className="imp-btn"
              >
                <span className="button-text-holder">
                  <span className="button-text">Meet the Team &amp; Free Course</span>
                  <span className="button-text" aria-hidden="true">
                    Meet the Team &amp; Free Course
                  </span>
                </span>
                <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* =======================================================
          INTERACTIVE FRUIT STICKER FOOTER
          ======================================================= */}
      <StudioFooter onOpenDrawer={setActiveDrawer} />

      <BlueprintLightbox
        blueprint={activeBlueprint}
        onClose={() => setActiveBlueprint(null)}
        onSelectBlueprint={setActiveBlueprint}
      />

      <Drawers
        activeDrawer={activeDrawer}
        onClose={() => setActiveDrawer(null)}
        onInspectBlueprint={setActiveBlueprint}
      />
    </div>
  );
}
