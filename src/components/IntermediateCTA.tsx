"use client";

import React from "react";
import FinalCtaBanner from "@/components/ui/final-cta-banner";

export default function IntermediateCTA() {
  const scrollToForm = () => {
    document
      .getElementById("formulaire")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <FinalCtaBanner
      eyebrow="1,245 Dossiers traités · RésilCrédit"
      heading="Prenez le contrôle et faites valoir vos droits"
      body="Votre mémoire juridique, prêt à être utilisé pour défendre votre cause. Nous structurons votre dossier pour des résultats concrets."
      primaryLabel="Démarrer le processus"
      primaryHref="#formulaire"
      onPrimaryClick={scrollToForm}
      secondaryLabel="Découvrir nos offres"
      secondaryHref="/offres"
      gradientColors={["#FF9F3F", "#F28C28", "#142D4E", "#071222"]}
      signalColor="#F28C28"
      sectionBg="#ffffff"
    />
  );
}
