"use client";

import React from "react";
import DitheredFooter from "@/components/ui/dithered-footer";

export default function Footer() {
  return (
    <DitheredFooter
      brand="RésilCrédit"
      brandHref="#hero"
      brandLogo={
        <span className="inline-flex items-center bg-white px-4 py-2 rounded-2xl shadow-sm">
          <img
            src="/logo.png"
            alt="RésilCrédit Logo"
            className="h-8 w-auto object-contain"
          />
        </span>
      }
      tagline="Service d'analyse de conformité contractuelle et d'aide à la défense des consommateurs victimes d'engagements forcés ou abusifs dans le secteur de l'habitat."
      accent="#F28C28"
      columns={[
        {
          title: "Pages",
          links: [
            { label: "Accueil", href: "#hero" },
            { label: "Nos Solutions", href: "#solutions" },
            { label: "Vices de forme", href: "#vices" },
            { label: "Nos Offres", href: "/offres" },
            { label: "Évaluer mon contrat", href: "#formulaire" },
          ],
        },
        {
          title: "Accompagnement",
          links: [
            { label: "Accompagnement & Sécurité", href: "#intervention" },
            { label: "Comment ça marche", href: "#comment-ca-marche" },
            { label: "Test d'éligibilité gratuit", href: "#formulaire" },
            { label: "Mémoire juridique (99 €)", href: "/offres" },
          ],
        },
        {
          title: "Contact",
          links: [
            { label: "contact@droithabitat.fr", href: "mailto:contact@droithabitat.fr" },
            { label: "+33 1 23 45 67 89", href: "tel:+33123456789" },
            { label: "75008 Paris, France", href: "#formulaire" },
          ],
        },
      ]}
      legal={[{ label: "Mentions légales", href: "#legal" }]}
      copyright={`© ${new Date().getFullYear()} Droit Habitat Expertise. Tous droits réservés.`}
      disclaimer="Avertissement : Ce service fournit une aide à l'analyse et ne remplace en aucun cas les conseils juridiques personnalisés délivrés par un avocat."
      status={{ label: "Assistant IA en ligne", href: "#formulaire" }}
      onSubscribe={() => new Promise((resolve) => setTimeout(resolve, 600))}
    />
  );
}
