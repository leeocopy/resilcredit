"use client";

import React from "react";
import {
  FileText,
  Scale,
  Gavel,
  CheckCircle2,
  ClipboardCheck,
} from "lucide-react";
import { StepStack, type Step } from "@/components/ui/step-stack";

const solutions = [
  {
    num: "01",
    title: "Test d'éligibilité",
    highlight: "gratuit",
    text: "Vérifiez en quelques minutes si votre dossier présente des irrégularités qui justifient une annulation du contrat.",
    features: [
      "Évaluation instantanée de votre situation",
      "Sans aucun engagement financier",
      "Analyse préliminaire de votre demande",
    ],
    icon: ClipboardCheck,
  },
  {
    num: "02",
    title: "Mémoire juridique",
    highlight: "prêt à l’emploi",
    text: "Générez votre mémoire juridique complet pour faire valoir vos droits de manière structurée et professionnelle.",
    features: [
      "Document personnalisé selon votre situation",
      "Arguments juridiques précis et actualisés",
      "Gain de temps et d'efficacité",
    ],
    icon: FileText,
  },
  {
    num: "03",
    title: "Service médiation &",
    highlight: "mise en demeure",
    text: "Nous agissons pour obtenir la résolution amiable de votre dossier avant d'envisager des poursuites plus lourdes.",
    features: [
      "Négociation directe avec la partie adverse",
      "Envoi de mises en demeure officielles",
      "Recherche d'une résolution rapide des conflits",
    ],
    icon: Scale,
  },
  {
    num: "04",
    title: "Action en justice",
    highlight: "par avocat",
    text: "En cas d’escroquerie avérée ou de refus de résolution amiable, nos avocats partenaires prennent le relais pour vous défendre.",
    features: [
      "Représentation légale complète par des experts",
      "Constitution solide et rigoureuse du dossier",
      "Défense acharnée de vos intérêts au tribunal",
    ],
    icon: Gavel,
  },
];

const STEPS: Step[] = solutions.map((sol, i) => {
  const Icon = sol.icon;
  return {
    label: `Étape ${sol.num}: ${sol.title} ${sol.highlight}. ${sol.text}`,
    content: (
      <div className="h-full w-full bg-[var(--step-bg,#ffffff)] text-[var(--step-ink,#142D4E)] [container-type:size]">
        <div className="flex h-full flex-col px-[7.5cqw] pt-[8cqw] pb-[7cqw]">
          {/* Top row: Big step numeral + icon badge */}
          <div className="flex items-start justify-between">
            <span className="text-[24cqw] leading-[0.8] font-light tracking-[-0.07em] text-[var(--step-accent,#F28C28)]">
              {sol.num}
            </span>
            <span
              className="inline-flex items-center gap-[1.5cqw] rounded-full px-[3.2cqw] py-[1.4cqw] text-[3.1cqw] font-bold uppercase tracking-wider"
              style={{
                background: "var(--step-track, rgba(20,45,78,0.08))",
                color: "var(--step-ink, #142D4E)",
              }}
            >
              <Icon className="w-[3.6cqw] h-[3.6cqw]" />
              Étape {sol.num}
            </span>
          </div>

          {/* Title + highlight */}
          <div className="mt-auto">
            <h3 className="text-[7.2cqw] leading-[1.06] font-bold tracking-[-0.03em]">
              {sol.title}{" "}
              <span className="text-[var(--step-accent,#F28C28)]">
                {sol.highlight}
              </span>
            </h3>

            {/* Description */}
            <p className="mt-[2.6cqw] text-[3.8cqw] leading-[1.38] text-[var(--step-mute,rgba(20,45,78,0.72))]">
              {sol.text}
            </p>

            {/* 3 Features checklist */}
            <ul className="mt-[4cqw] space-y-[1.8cqw]">
              {sol.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-[2cqw] text-[3.5cqw] leading-[1.3]"
                >
                  <CheckCircle2 className="w-[4cqw] h-[4cqw] shrink-0 mt-[0.3cqw] text-[var(--step-accent,#F28C28)]" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Progress segments at bottom */}
          <span className="mt-[5.5cqw] flex gap-[1.6cqw]">
            {solutions.map((_, j) => (
              <span
                key={j}
                className="h-[1.1cqw] flex-1 rounded-full"
                style={{
                  background:
                    j <= i
                      ? "var(--step-accent, #F28C28)"
                      : "var(--step-track, rgba(20,45,78,0.12))",
                }}
              />
            ))}
          </span>
        </div>
      </div>
    ),
  };
});

export default function Solutions() {
  return (
    <StepStack
      id="solutions"
      steps={STEPS}
      marquee="Nos Solutions"
      length={3.6}
      aspect={1.24}
      radius={24}
      tint="#F28C28"
      tintInk="#071222"
      curl={110}
      bounce={0.5}
      marqueeClassName="text-[clamp(4.5rem,13vw,13rem)] leading-none font-light tracking-[-0.045em] text-white/90"
    >
      {/* Deep Navy (#071222) backdrop with Logo Orange (#F28C28) & Navy (#142D4E) under-glow */}
      <div className="absolute inset-0 bg-[#071222]" />
      <div className="absolute inset-x-[-20%] bottom-0 h-[70svh] bg-[radial-gradient(50%_60%_at_50%_100%,rgba(242,140,40,0.42),rgba(20,45,78,0.35)_52%,transparent_80%)]" />

      {/* Top Section Header inside the pinned screen (below fixed navbar) */}
      <div className="pointer-events-none absolute inset-x-0 top-[88px] sm:top-[96px] z-10 flex flex-col items-center text-center px-6">
        <h2 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
          Des leviers concrets pour{" "}
          <span className="text-[#F28C28]">faire face</span>
        </h2>
      </div>
    </StepStack>
  );
}
