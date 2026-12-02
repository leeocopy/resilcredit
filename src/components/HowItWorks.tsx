"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const FEATURES = [
  {
    badge: "★ ÉTAPE 01 · SITUATION",
    titleTop: "Racontez-nous",
    titleAccent: "votre histoire.",
    text: "Décrivez votre situation en détail pour que nous comprenions parfaitement les enjeux de votre cas.",
    checks: [
      "Formulaire guidé et interactif.",
      "Confidentialité absolue de vos données.",
      "Sans engagement pour démarrer.",
    ],
    image: "/how-1.png",
    alt: "Situation",
    reversed: false,
  },
  {
    badge: "★ ÉTAPE 02 · JUSTIFICATIFS",
    titleTop: "Fournissez vos documents",
    titleAccent: "en toute sécurité.",
    text: "Téléchargez tous les éléments qui appuient votre dossier (contrats, correspondances, relevés).",
    checks: [
      "Téléversement simple par glisser-déposer.",
      "Prise en charge sécurisée de multiples formats.",
      "Données chiffrées de bout en bout.",
    ],
    image: "/how-2.png",
    alt: "Justificatifs",
    reversed: true,
  },
  {
    badge: "★ ÉTAPE 03 · ANALYSE IA",
    titleTop: "Détection automatique",
    titleAccent: "des vices de forme.",
    text: "Notre algorithme identifie les risques, les failles et les opportunités de nullité dans vos contrats.",
    checks: [
      "Détection des irrégularités cachées.",
      "Conseils personnalisés immédiats.",
      "Analyse de conformité au Code de la consommation.",
    ],
    image: "/how-3.png",
    alt: "Analyse IA",
    reversed: false,
  },
  {
    badge: "★ ÉTAPE 04 · MÉMOIRE JURIDIQUE",
    titleTop: "Votre dossier",
    titleAccent: "prêt à l'emploi.",
    text: "De l'analyse à la rédaction, nous générons un mémoire structuré et exploitable juridiquement.",
    checks: [
      "Mémoire juridique structuré et complet.",
      "Chronologie détaillée et ordonnée des faits.",
      "Prêt à être envoyé aux parties concernées.",
    ],
    image: "/how-4.png",
    alt: "Mémoire Juridique",
    reversed: true,
  },
];

function PcbConnector({ direction }: { direction: "rtl" | "ltr" }) {
  const d =
    direction === "rtl"
      ? "M74,0 V26 Q74,40 62,40 H38 Q26,40 26,54 V100"
      : "M26,0 V26 Q26,40 38,40 H62 Q74,40 74,54 V100";

  return (
    <div
      className="hidden md:block max-w-6xl mx-auto h-[130px] lg:h-[180px]"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="none"
        className="w-full h-full overflow-visible"
      >
        <path
          data-draw=""
          d={d}
          stroke="rgba(20, 45, 78, 0.16)"
          strokeWidth={2.5}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
        />
        <path
          data-pulse=""
          d={d}
          stroke="#F28C28"
          strokeWidth={4}
          vectorEffect="non-scaling-stroke"
          strokeLinecap="round"
          style={{
            filter: "drop-shadow(0 0 8px rgba(242, 140, 40, 0.85))",
          }}
        />
      </svg>
    </div>
  );
}

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      // Kicker & Title reveal (exact senthora.ai reveal)
      gsap.from(root.querySelectorAll(".sig-head-anim"), {
        y: 38,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: root,
          start: "top 82%",
          once: true,
        },
      });

      // Per-row sideways arrival + continuous floating visual (exact senthora.ai .sig-row)
      gsap.utils.toArray<HTMLElement>(".sig-row", root).forEach((row, idx) => {
        const copy = row.querySelector<HTMLElement>(".sig-copy");
        const visual = row.querySelector<HTMLElement>(".sig-visual");
        const fromLeft = !row.classList.contains("sig-rev");

        if (copy && visual) {
          gsap.set(copy, { x: fromLeft ? -90 : 90, opacity: 0 });
          gsap.set(visual, {
            x: fromLeft ? 90 : -90,
            y: 30,
            opacity: 0,
            scale: 0.95,
          });

          const tl = gsap.timeline({
            paused: true,
            onComplete() {
              gsap.to(visual, {
                y: "+=14",
                duration: 3.4 + idx * 0.3,
                yoyo: true,
                repeat: -1,
                ease: "sine.inOut",
              });
            },
          });

          tl.to(copy, { x: 0, opacity: 1, duration: 0.9, ease: "power3.out" })
            .to(
              visual,
              { x: 0, y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
              0.1
            );

          ScrollTrigger.create({
            trigger: row,
            start: "top 76%",
            once: true,
            onEnter: () => tl.play(),
          });
        }
      });

      // PCB trace stroke draw on scroll (exact senthora.ai path[data-draw])
      root.querySelectorAll<SVGPathElement>("path[data-draw]").forEach((p) => {
        const L = p.getTotalLength();
        p.style.strokeDasharray = String(L);
        p.style.strokeDashoffset = String(L);
        gsap.to(p, {
          strokeDashoffset: 0,
          duration: 0.9,
          ease: "power2.out",
          scrollTrigger: {
            trigger: p.closest("svg"),
            start: "top 90%",
            once: true,
          },
        });
      });

      // Continuous glowing electric data pulse along PCB trace (exact senthora.ai path[data-pulse])
      root.querySelectorAll<SVGPathElement>("path[data-pulse]").forEach((p, idx) => {
        const L = p.getTotalLength();
        const seg = Math.min(60, L * 0.22);
        p.style.strokeDasharray = `${seg} ${L}`;
        p.style.strokeDashoffset = String(seg);
        gsap.to(p, {
          strokeDashoffset: -L,
          duration: 2.4 + idx * 0.5,
          repeat: -1,
          ease: "none",
          delay: idx * 0.6,
          repeatDelay: 0.8,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="comment-ca-marche"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-6 overflow-hidden bg-white text-[#142D4E]"
    >
      {/* Subtle ambient side glows (pure radial gradient, no expensive CSS blur) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -left-40 w-[560px] h-[560px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, rgba(242,140,40,0.45) 0%, transparent 70%)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-1/4 -right-40 w-[560px] h-[560px] rounded-full opacity-10"
        style={{ background: "radial-gradient(circle, rgba(20,45,78,0.4) 0%, transparent 70%)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Split-Contrast Headline */}
        <h2 className="sig-head-anim text-center text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold tracking-tight leading-[1.1] text-[#142D4E] mb-20 sm:mb-24 max-w-4xl mx-auto">
          Un processus simple,{" "}
          <span className="text-[#142D4E]/45">
            rapide et entièrement sécurisé.
          </span>
        </h2>

        {/* Alternating Rows connected by Animated Glowing PCB Circuit Traces */}
        <div className="space-y-16 md:space-y-0">
          {FEATURES.map((feat, idx) => (
            <React.Fragment key={idx}>
              <div
                className={`sig-row ${
                  feat.reversed ? "sig-rev" : ""
                } grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-20 items-center`}
              >
                {/* Copy Column */}
                <div
                  className={`sig-copy ${
                    feat.reversed ? "md:order-2" : "md:order-1"
                  }`}
                >
                  <span
                    className="inline-block mb-5 text-[11px] font-bold tracking-[0.22em] uppercase px-4 py-2 rounded-full text-white"
                    style={{
                      background:
                        "linear-gradient(120deg, #FF9F3F 0%, #F28C28 100%)",
                      boxShadow: "0 8px 24px rgba(242, 140, 40, 0.3)",
                    }}
                  >
                    {feat.badge}
                  </span>

                  <h3 className="text-2xl sm:text-3xl lg:text-[42px] font-bold leading-[1.12] tracking-tight text-[#142D4E] mb-5">
                    {feat.titleTop}
                    <br />
                    <span className="text-[#F28C28]">{feat.titleAccent}</span>
                  </h3>

                  <p className="text-[15px] sm:text-[17px] text-[#142D4E]/75 leading-[1.65] mb-6 font-normal">
                    {feat.text}
                  </p>

                  <ul className="space-y-3.5">
                    {feat.checks.map((item, cIdx) => (
                      <li
                        key={cIdx}
                        className="relative pl-7 text-sm sm:text-[15px] text-[#142D4E]/85 leading-relaxed font-medium"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute left-0 top-[7px] w-3 h-3 rounded-full"
                          style={{
                            background:
                              "linear-gradient(135deg, #FFB566 0%, #F28C28 100%)",
                            boxShadow: "0 0 8px rgba(242, 140, 40, 0.55)",
                          }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Floating Visual Column */}
                <div
                  className={`flex justify-center ${
                    feat.reversed ? "md:order-1" : "md:order-2"
                  }`}
                >
                  <div
                    className="sig-visual relative w-full max-w-[440px] rounded-3xl overflow-hidden border border-[#142D4E]/12 bg-white p-2 will-change-transform shadow-[0_22px_48px_-14px_rgba(20,45,78,0.2)]"
                  >
                    <img
                      src={feat.image}
                      alt={feat.alt}
                      loading="lazy"
                      className="w-full h-auto rounded-2xl object-cover aspect-[4/3]"
                    />
                  </div>
                </div>
              </div>

              {/* Animated Glowing PCB Connector between rows */}
              {idx < FEATURES.length - 1 && (
                <PcbConnector direction={idx % 2 === 0 ? "rtl" : "ltr"} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
