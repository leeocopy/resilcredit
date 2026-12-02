"use client";

import React from "react";
import PendulumWipeHero from "@/components/ui/pendulum-wipe-hero";

function JusticeScaleCharm() {
  return (
    <svg
      viewBox="0 0 240 292"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full block"
      aria-hidden="true"
    >
      <defs>
        {/* Brushed silver-chrome metallic gradient for the pendant body */}
        <linearGradient
          id="charmSilverBody"
          x1="36"
          y1="56"
          x2="206"
          y2="278"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="22%" stopColor="#e5e9ef" />
          <stop offset="55%" stopColor="#b8c0cc" />
          <stop offset="82%" stopColor="#d8dee8" />
          <stop offset="100%" stopColor="#8f98a6" />
        </linearGradient>

        {/* Metallic specular highlight rim */}
        <linearGradient
          id="charmRim"
          x1="28"
          y1="62"
          x2="212"
          y2="272"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#9aa3b2" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#4f5866" stopOpacity="0.85" />
        </linearGradient>

        {/* Top ring metallic gradient */}
        <linearGradient
          id="charmRing"
          x1="96"
          y1="6"
          x2="144"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="45%" stopColor="#9ca4b0" />
          <stop offset="75%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#5a6372" />
        </linearGradient>

        {/* Subtle inner concave sheen */}
        <radialGradient
          id="charmInnerSheen"
          cx="35%"
          cy="28%"
          r="70%"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
          <stop offset="55%" stopColor="#cbd5e1" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#475569" stopOpacity="0.25" />
        </radialGradient>
      </defs>

      {/* Top Hanging Ring (centered at top so cord attaches cleanly) */}
      <circle
        cx="120"
        cy="34"
        r="22"
        stroke="url(#charmRing)"
        strokeWidth="10"
        fill="none"
      />
      <circle
        cx="120"
        cy="34"
        r="22"
        stroke="#ffffff"
        strokeOpacity="0.5"
        strokeWidth="2"
        fill="none"
      />

      {/* Connector bail */}
      <rect
        x="108"
        y="48"
        width="24"
        height="18"
        rx="6"
        fill="url(#charmRing)"
      />

      {/* Rounded Square Metallic Pendant Body */}
      <rect
        x="24"
        y="60"
        width="192"
        height="216"
        rx="50"
        fill="url(#charmSilverBody)"
        stroke="url(#charmRim)"
        strokeWidth="5"
      />
      <rect
        x="34"
        y="70"
        width="172"
        height="196"
        rx="42"
        fill="url(#charmInnerSheen)"
      />

      {/* Engraved Scales of Justice (Balance de la Justice) */}
      <g
        stroke="#142D4E"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        {/* Central pillar */}
        <line x1="120" y1="106" x2="120" y2="226" />
        {/* Finial ring at top of scale */}
        <circle cx="120" cy="100" r="8" fill="#F28C28" stroke="#142D4E" strokeWidth="6" />
        {/* Pedestal base */}
        <path d="M88 228 H152" />
        <path d="M98 218 H142" strokeWidth="7" />

        {/* Horizontal balance beam */}
        <path d="M62 132 Q120 120 178 132" />

        {/* Left scale chains + pan */}
        <path d="M66 134 L48 180 M66 134 L84 180" strokeWidth="6" />
        <path
          d="M44 180 C44 196 88 196 88 180 Z"
          fill="#142D4E"
          stroke="#142D4E"
          strokeWidth="5"
        />

        {/* Right scale chains + pan */}
        <path d="M174 134 L156 180 M174 134 L192 180" strokeWidth="6" />
        <path
          d="M152 180 C152 196 196 196 196 180 Z"
          fill="#142D4E"
          stroke="#142D4E"
          strokeWidth="5"
        />
      </g>
    </svg>
  );
}

export default function Intervention() {
  const scrollToForm = () => {
    document
      .getElementById("formulaire")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="intervention"
      className="relative w-full min-h-[100svh] overflow-hidden"
    >
      <PendulumWipeHero
        height="100svh"
        showHeader={false}
        darkBg="#071222"
        lightBg="#F4F6FA"
        accentColor="#F28C28"
        charmNode={<JusticeScaleCharm />}
        questions={[
          "C’EST LÀ QU’ON\nINTERVIENT !",
          "IL N’EST JAMAIS\nTROP TARD.",
          "REPRENEZ VOTRE\nVIE EN MAIN.",
        ]}
        answers={[
          "NOUS CONNAISSONS\nLES ROUAGES.",
          "POUR SE\nDÉFENDRE.",
          "DÉMARREZ LE\nPROCESSUS ICI.",
        ]}
        tagline="Nous connaissons parfaitement les rouages de ces systèmes. Et non, il n’est jamais trop tard pour se défendre. Reprenez votre vie en main dès maintenant en démarrant le processus ici."
        ctaLabel="Je souhaite annuler le crédit, ne plus payer"
        ctaHref="#formulaire"
        onCtaClick={scrollToForm}
        autoplay={true}
      />
    </section>
  );
}
