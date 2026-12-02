"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  MessageSquare,
  Gift,
  Clock,
  EyeOff,
  ShieldAlert,
  ArrowRight,
  Play,
  Pause,
} from "lucide-react";

// ----------------------------------------------------------------------
// CONTENT (100% original Droit Habitat Expertise / RésilCrédit content)
// ----------------------------------------------------------------------

const pressureCards = [
  {
    id: 1,
    title: "Discours rassurant",
    text: "On vous met en confiance avec de belles promesses.",
    icon: MessageSquare,
  },
  {
    id: 2,
    title: "Cadeaux et avantages",
    text: "Des offres “limitées” pour créer un sentiment d’urgence.",
    icon: Gift,
  },
  {
    id: 3,
    title: "Pression du temps",
    text: "Il faut signer aujourd’hui, sinon l’offre disparaît.",
    icon: Clock,
  },
  {
    id: 4,
    title: "Informations cachées",
    text: "Des conditions floues, des frais dissimulés, des clauses abusives.",
    icon: EyeOff,
  },
  {
    id: 5,
    title: "Culpabilisation",
    text: "On vous fait croire que vous êtes égoïste, irresponsable ou que vous ignorez votre chance.",
    icon: ShieldAlert,
  },
];

// TryClico-style 3 collage collections with exact slot coordinates & angles
interface CollageItem {
  img: string;
  label: string;
  sub?: string;
  pill?: { text: string; pos: "top-right" | "top-left" | "above" };
}

interface CollectionConfig {
  id: string;
  tabLabel: string;
  ctaLabel: string;
  slots: CollageItem[]; // 8 slots matching tryclico.com scene-slot--0..9
}

const COLLECTIONS: CollectionConfig[] = [
  {
    id: "mecanismes",
    tabLabel: "Mécanismes",
    ctaLabel: "Annuler mon crédit",
    slots: [
      { img: "/cinematic.jpeg", label: "Pression commerciale" },
      {
        img: "/intervention-1.jpeg",
        label: "Discours rassurant",
        sub: "On vous met en confiance avec de belles promesses.",
      },
      {
        img: "/hero-image.png",
        label: "Cadeaux et avantages",
        sub: "Des offres “limitées” pour créer un sentiment d’urgence.",
      },
      {
        img: "/intervention-2.png",
        label: "Pression du temps",
        sub: "Il faut signer aujourd’hui, sinon l’offre disparaît.",
        pill: { text: "Analyse en 2 min", pos: "top-right" },
      },
      {
        img: "/intervention-3.jpeg",
        label: "Informations cachées",
        sub: "Des conditions floues, des frais dissimulés, des clauses abusives.",
      },
      {
        img: "/solution-0.png",
        label: "Culpabilisation",
        sub: "On vous fait croire que vous ignorez votre chance.",
      },
      {
        img: "/solution-1.png",
        label: "Test d’éligibilité gratuit",
      },
      {
        img: "/solution-2.png",
        label: "C’est là qu’on intervient !",
        pill: { text: "Conformité & preuves", pos: "above" },
      },
    ],
  },
  {
    id: "solutions",
    tabLabel: "Nos solutions",
    ctaLabel: "Démarrer le processus",
    slots: [
      { img: "/how-1.png", label: "Situation" },
      {
        img: "/solution-0.png",
        label: "01 · Test d'éligibilité gratuit",
        sub: "Évaluation instantanée sans engagement.",
      },
      {
        img: "/solution-1.png",
        label: "02 · Mémoire juridique prêt à l’emploi",
        sub: "Arguments juridiques précis et actualisés.",
      },
      {
        img: "/solution-2.png",
        label: "03 · Médiation & mise en demeure",
        sub: "Résolution amiable de votre dossier.",
        pill: { text: "Résolution amiable", pos: "top-right" },
      },
      {
        img: "/solution-3.png",
        label: "04 · Action en justice par avocat",
        sub: "Défense complète de vos intérêts.",
      },
      { img: "/hero-image.jpeg", label: "Protection de l’habitat" },
      { img: "/desktop-1.jpg", label: "Dossier PDF exploitable" },
      {
        img: "/how-4.png",
        label: "Mémoire structuré en 72h",
        pill: { text: "12 vices analysés", pos: "above" },
      },
    ],
  },
  {
    id: "processus",
    tabLabel: "Processus IA",
    ctaLabel: "Évaluer mon dossier",
    slots: [
      { img: "/solution-3.png", label: "Défense consommateur" },
      {
        img: "/how-1.png",
        label: "Étape 1 · Décrivez votre situation",
        sub: "Formulaire guidé et confidentiel.",
      },
      {
        img: "/how-2.png",
        label: "Étape 2 · Vos justificatifs",
        sub: "Contrats, échéanciers, relevés.",
      },
      {
        img: "/how-3.png",
        label: "Étape 3 · Notre IA analyse",
        sub: "Détection des irrégularités cachées.",
        pill: { text: "Détection IA", pos: "top-right" },
      },
      {
        img: "/how-4.png",
        label: "Étape 4 · Mémoire juridique",
        sub: "Prêt à être produit et envoyé.",
      },
      { img: "/intervention-2.png", label: "Accompagnement" },
      { img: "/hero-image.png", label: "Tableau de bord" },
      {
        img: "/cinematic.jpeg",
        label: "Reprenez le contrôle",
        pill: { text: "Sans engagement", pos: "above" },
      },
    ],
  },
];

// Exact TryClico slot geometry extracted from tryclico.com/index.html
const SLOT_STYLES: Array<{
  left: string;
  top: string;
  width: string;
  height: string;
  angle: string;
  depth: number;
  hideOnSmall?: boolean;
}> = [
  { left: "0.5%", top: "34%", width: "8%", height: "24%", angle: "6deg", depth: 0.5, hideOnSmall: true },
  { left: "11%", top: "5%", width: "14.5%", height: "45%", angle: "-5deg", depth: 0.9 },
  { left: "29%", top: "9%", width: "19.5%", height: "30%", angle: "2.5deg", depth: 0.8 },
  { left: "53.5%", top: "6%", width: "19.5%", height: "30%", angle: "-2.5deg", depth: 0.85 },
  { left: "78%", top: "10%", width: "18%", height: "40%", angle: "-4.5deg", depth: 1.0 },
  { left: "7%", top: "67%", width: "20%", height: "25%", angle: "3.5deg", depth: 0.75 },
  { left: "37.5%", top: "67%", width: "24%", height: "26%", angle: "-3.5deg", depth: 0.9 },
  { left: "71.5%", top: "66%", width: "22%", height: "25%", angle: "3deg", depth: 0.8 },
];

// TryClico kinetic glyph-shimmer letters on the serif Hero title
const GLYPH_MARKS = ["✦", "§", "⚖", "◆", "✧", "●", "↗"];

function AnimatedSerifHeadline() {
  const [activeMarkIdx, setActiveMarkIdx] = useState<number | null>(null);
  const [activeGlyph, setActiveGlyph] = useState<string>("✦");

  const headline = "STOP à mon contrat et crédits abusifs";
  const words = headline.split(" ");

  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random non-space character index to shimmer briefly like tryclico.com
      const chars = headline.replace(/\s/g, "");
      const randIdx = Math.floor(Math.random() * chars.length);
      const randGlyph =
        GLYPH_MARKS[Math.floor(Math.random() * GLYPH_MARKS.length)];
      setActiveMarkIdx(randIdx);
      setActiveGlyph(randGlyph);
      const t = setTimeout(() => setActiveMarkIdx(null), 520);
      return () => clearTimeout(t);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  let runningCharIdx = 0;

  return (
    <h1 className="font-sans text-4xl sm:text-5xl md:text-[58px] lg:text-[64px] font-black tracking-tight text-[#142D4E] leading-[1.08] max-w-4xl mx-auto">
      {words.map((word, wIdx) => {
        const isOrangeWord =
          word === "STOP" || word === "crédits" || word === "abusifs";
        return (
          <React.Fragment key={wIdx}>
            <span
              className={`inline-block whitespace-nowrap ${
                isOrangeWord ? "text-[#F28C28]" : "text-[#142D4E]"
              }`}
            >
              {word.split("").map((ch, cIdx) => {
                const idx = runningCharIdx++;
                const isMarked = activeMarkIdx === idx;
                return (
                  <span
                    key={cIdx}
                    className="relative inline-block transition-all duration-200"
                  >
                    <span className={isMarked ? "opacity-0" : "opacity-100"}>
                      {ch}
                    </span>
                    {isMarked && (
                      <span
                        aria-hidden="true"
                        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[#F28C28] font-sans text-[0.78em] leading-none pointer-events-none select-none animate-in zoom-in-75 duration-150"
                      >
                        {activeGlyph}
                      </span>
                    )}
                  </span>
                );
              })}
            </span>
            {wIdx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </h1>
  );
}

export default function Hero() {
  const [activeCollectionIdx, setActiveCollectionIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const stageRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef(0);

  const activeCollection = COLLECTIONS[activeCollectionIdx];

  // Auto-cycle collections like tryclico.com .scene-slideshow
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveCollectionIdx((prev) => (prev + 1) % COLLECTIONS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [isPlaying]);

  useEffect(() => {
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Update CSS vars directly via rAF — zero React re-renders on mousemove
  const handleStageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--px", `${px.toFixed(2)}px`);
      el.style.setProperty("--py", `${py.toFixed(2)}px`);
    });
  };

  const handleStageMouseLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    cancelAnimationFrame(rafRef.current);
    el.style.setProperty("--px", "0px");
    el.style.setProperty("--py", "0px");
  };

  const scrollToForm = () => {
    const element = document.getElementById("formulaire");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative flex flex-col items-center pt-[84px] pb-12 overflow-hidden bg-white text-[#142D4E]"
    >
      {/* ================================================================
          TOP CENTERED EDITORIAL HERO (Animated Serif H1 + Subtitle + Marquee)
         ================================================================ */}
      <div className="relative z-10 w-full max-w-6xl px-5 sm:px-8 pt-6 flex flex-col items-center text-center">
        {/* TryClico Kinetic Letter-Shimmer Editorial Serif Headline */}
        <AnimatedSerifHeadline />

        {/* Crisp Centered Subtitle */}
        <p className="mt-4 text-sm sm:text-base md:text-[17px] text-[#142D4E]/70 max-w-2xl font-normal leading-relaxed">
          En <strong className="font-semibold text-[#142D4E]">2 minutes</strong>
          , réalisez une analyse{" "}
          <strong className="font-semibold text-[#F28C28]">gratuite</strong> de
          votre situation et voyez s&apos;il existe des éléments pour sortir de
          ce piège.{" "}
          <span className="font-semibold text-[#142D4E]">
            C’est là qu’on intervient !
          </span>
        </p>

        {/* TryClico Infinite Masked Horizontal Marquee Rail */}
        <div
          className="mt-6 w-full max-w-4xl overflow-hidden relative py-2"
          style={{
            WebkitMaskImage:
              "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
            maskImage:
              "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          }}
        >
          <div className="clico-rail-track gap-8">
            {[...pressureCards, ...pressureCards].map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  onClick={scrollToForm}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#142D4E]/65 hover:text-[#F28C28] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Icon size={15} className="text-[#F28C28]" />
                  <span>{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* ================================================================
          TRYCLICO 100% REVERSE-ENGINEERED 3D PERSPECTIVE SCENE CANVAS
          (.scene-canvas + .scene-floor + 8 .scene-slot + Center Dashed CTA + Curved Arrow + Bottom Tabs)
         ================================================================ */}
      <div
        ref={stageRef}
        onMouseMove={handleStageMouseMove}
        onMouseLeave={handleStageMouseLeave}
        className="relative w-full mt-4 h-[500px] sm:h-[600px] lg:h-[700px] overflow-x-clip select-none"
      >
        {/* 1. 3D Perspective Checkered Studio Floor (exact tryclico.com .scene-floor) */}
        <div
          aria-hidden="true"
          className="clico-checker-floor pointer-events-none absolute inset-0 z-0"
        >
          <div />
        </div>

        {/* 2. Floating Tilted Photo/Visual Collage Cards (exact tryclico.com .scene-slot coordinates) */}
        <div className="absolute inset-0 z-10 pointer-events-none">
          {SLOT_STYLES.map((slot, idx) => {
            const item = activeCollection.slots[idx];
            if (!item) return null;
            return (
              <div
                key={`${activeCollection.id}-${idx}`}
                className={`absolute pointer-events-auto transition-all duration-700 ease-out ${
                  slot.hideOnSmall ? "hidden md:block" : ""
                }`}
                style={{
                  left: slot.left,
                  top: slot.top,
                  width: slot.width,
                  height: slot.height,
                  transform: `translate3d(calc(var(--px, 0px) * ${slot.depth}), calc(var(--py, 0px) * ${slot.depth}), 0)`,
                }}
              >
                <div
                  onClick={scrollToForm}
                  className="group relative w-full h-full rounded-lg sm:rounded-xl cursor-pointer transition-transform duration-500 hover:scale-[1.06] hover:z-30"
                  style={{
                    transform: `rotate(${slot.angle})`,
                  }}
                >
                  {/* Floating Rotated Pill Callout (exact tryclico.com "Set the scene" / "Choose the camera move") */}
                  {item.pill && (
                    <span
                      className={`absolute z-30 px-3 py-1 rounded-md text-[11px] sm:text-xs font-semibold shadow-md whitespace-nowrap ${
                        item.pill.pos === "top-right"
                          ? "top-3 -right-3 bg-[#F28C28] text-[#071222] rotate-3"
                          : "bottom-[calc(100%+8px)] left-3 bg-[#142D4E] text-white -rotate-2"
                      }`}
                    >
                      {item.pill.text}
                    </span>
                  )}

                  {/* Hand-Drawn Curved Arrow from Slot 2 pointing into Center CTA Button */}
                  {idx === 2 && (
                    <svg
                      aria-hidden="true"
                      className="hidden md:block absolute -left-8 -bottom-16 w-24 h-24 text-[#142D4E] z-30 pointer-events-none"
                      viewBox="0 0 100 100"
                      fill="none"
                    >
                      <path
                        d="M22 10 C 8 42, 26 76, 82 82"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <path
                        d="M72 73 L 84 82 L 73 90"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}

                  {/* Card Frame with Real Visual + Subtle Label Overlay */}
                  <div className="relative w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-[#edf0f4] shadow-[0_14px_34px_rgba(20,45,78,0.18)] border border-black/5">
                    <img
                      src={item.img}
                      alt={item.label}
                      draggable={false}
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071222]/90 via-[#071222]/45 to-transparent p-2.5 sm:p-3">
                      <p className="text-[11px] sm:text-xs font-bold text-white leading-tight">
                        {item.label}
                      </p>
                      {item.sub && (
                        <p className="hidden lg:block text-[10px] text-white/80 leading-snug mt-0.5 line-clamp-2">
                          {item.sub}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Huge Centered Dashed-Outline CTA Button (exact tryclico.com "Shoot your own scene ->") */}
        <div className="absolute left-1/2 top-[51%] -translate-x-1/2 -translate-y-1/2 z-20">
          <button
            type="button"
            onClick={scrollToForm}
            className="group relative inline-flex items-center gap-3 px-7 sm:px-10 py-4 sm:py-5 rounded-2xl bg-[#142D4E] hover:bg-[#F28C28] text-white hover:text-[#071222] text-lg sm:text-2xl md:text-[28px] font-semibold tracking-tight shadow-[0_18px_45px_rgba(20,45,78,0.28)] transition-all duration-300 hover:scale-[1.03] cursor-pointer whitespace-nowrap"
            style={{
              outline: "1.5px dashed rgba(20, 45, 78, 0.55)",
              outlineOffset: "4px",
            }}
          >
            <span>{activeCollection.ctaLabel}</span>
            <ArrowRight
              size={24}
              className="group-hover:translate-x-1 transition-transform"
            />
          </button>
        </div>
      </div>

      {/* 4. Bottom Floating Pill Tab Switcher + Play/Pause Button (exact tryclico.com .scene-collections) */}
      <div className="relative z-20 mt-2 flex items-center gap-2.5">
        <div
          role="radiogroup"
          aria-label="Explorer nos dossiers"
          className="inline-flex items-center p-1 rounded-full bg-white border border-[#142D4E]/12 shadow-[0_4px_18px_rgba(20,45,78,0.08)]"
        >
          {COLLECTIONS.map((col, idx) => {
            const isSelected = idx === activeCollectionIdx;
            return (
              <button
                key={col.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => setActiveCollectionIdx(idx)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? "bg-[#F28C28]/20 text-[#142D4E] font-semibold"
                    : "text-[#142D4E]/60 hover:text-[#142D4E]"
                }`}
              >
                {col.tabLabel}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((p) => !p)}
          aria-label={isPlaying ? "Mettre en pause" : "Lancer le diaporama"}
          className="w-8 h-8 rounded-full bg-white border border-[#142D4E]/12 shadow-[0_4px_18px_rgba(20,45,78,0.08)] flex items-center justify-center text-[#142D4E]/75 hover:text-[#F28C28] hover:border-[#F28C28]/50 transition-colors cursor-pointer"
        >
          {isPlaying ? <Pause size={13} /> : <Play size={13} />}
        </button>
      </div>
    </section>
  );
}
