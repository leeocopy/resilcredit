"use client";

import React from "react";
import { ChevronRight } from "lucide-react";
import {
  DiagonalReviewDrift,
  type DriftItem,
} from "@/components/ui/diagonal-review-drift";

const VICES_ITEMS: DriftItem[] = [
  {
    kind: "stat",
    tone: "orange",
    figure: "01",
    figureLabel: "Vice de forme majeur",
    quote: "Devoir de vigilance de l’organisme de crédit",
    name: "VICE 01 · CONFORMITÉ",
    role: "Motif d'annulation potentiel",
  },
  {
    kind: "photo",
    tone: "paper",
    image: "/how-1.png",
    quote: "Information précontractuelle insuffisante ou trompeuse",
    name: "VICE 02 · TRANSPARENCE",
    role: "Code de la consommation",
  },
  {
    kind: "quote",
    tone: "navy",
    quote: "Vérification insuffisante des informations fournies",
    name: "VICE 03 · CONTRÔLE",
    role: "Obligation légale du prêteur",
  },
  {
    kind: "stat",
    tone: "amber",
    figure: "04",
    figureLabel: "Solvabilité non vérifiée",
    quote: "Autres crédits en cours non déclarés ou détectés",
    name: "VICE 04 · ENDETTEMENT",
    role: "Motif d'annulation potentiel",
  },
  {
    kind: "quote",
    tone: "slate",
    quote: "Situation personnelle, familiale ou professionnelle cachée",
    name: "VICE 05 · CONSENTEMENT",
    role: "Dossier incomplet ou biaisé",
  },
  {
    kind: "photo",
    tone: "paper",
    image: "/how-2.png",
    quote: "Antécédents de difficultés de remboursement ignorés",
    name: "VICE 06 · VIGILANCE",
    role: "Défaut d'alerte bancaire",
  },
  {
    kind: "stat",
    tone: "orange",
    figure: "07",
    figureLabel: "Droit légal impératif",
    quote: "Délai de rétractation non respecté",
    name: "VICE 07 · RÉTRACTATION",
    role: "Nullité du contrat possible",
  },
  {
    kind: "quote",
    tone: "navy",
    quote: "Pratiques commerciales trompeuses ou agressives",
    name: "VICE 08 · DÉMARCHAGE",
    role: "Manœuvres frauduleuses",
  },
  {
    kind: "photo",
    tone: "paper",
    image: "/how-3.png",
    quote: "Usure du taux effectif global, TEG",
    name: "VICE 09 · TAUX & FRAIS",
    role: "Irrégularité financière",
  },
  {
    kind: "stat",
    tone: "amber",
    figure: "10",
    figureLabel: "Formalisme obligatoire",
    quote: "Absence ou irrégularité des mentions obligatoires",
    name: "VICE 10 · MENTIONS",
    role: "Vice de forme contractuel",
  },
  {
    kind: "quote",
    tone: "slate",
    quote: "Défaut d’évaluation du risque de surendettement",
    name: "VICE 11 · SURENDETTEMENT",
    role: "Manquement de l'organisme",
  },
  {
    kind: "photo",
    tone: "paper",
    image: "/how-4.png",
    quote: "Signalement et fichage abusifs",
    name: "VICE 12 · FICHAGE",
    role: "Atteinte aux droits de l'emprunteur",
  },
];

export default function Vices() {
  const scrollToForm = () => {
    document
      .getElementById("formulaire")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <DiagonalReviewDrift
      id="vices"
      items={VICES_ITEMS}
      pageBg="#ffffff"
      panelBg="#071222"
      ariaLabel="Les vices qui peuvent annuler votre crédit"
      header={
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-black text-white tracking-tight leading-[1.06] mb-5">
            Les vices qui peuvent{" "}
            <span className="text-[#F28C28]">annuler votre crédit</span>
          </h2>

          <p className="text-base sm:text-lg text-[#E8EEF5]/75 font-light leading-relaxed max-w-2xl">
            Découvrez les manœuvres souvent utilisées par les organismes de
            crédit et les vendeurs. La présence de l&apos;un de ces vices peut
            suffire à faire annuler votre engagement.
          </p>
        </div>
      }
      footer={
        <button
          type="button"
          onClick={scrollToForm}
          className="group relative inline-flex items-center justify-center gap-3 px-10 py-4 rounded-full text-sm font-bold uppercase tracking-wider text-[#071222] bg-[#F28C28] hover:bg-[#FF9F3F] transition-all duration-300 shadow-lg shadow-[#F28C28]/25 cursor-pointer"
        >
          Je souhaite annuler le crédit
          <ChevronRight
            size={18}
            className="group-hover:translate-x-1 transition-transform"
          />
        </button>
      }
    />
  );
}
