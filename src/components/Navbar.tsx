"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      {/* Crisp White Global Header */}
      <header className="w-full bg-white/95 backdrop-blur-md border-b border-[#142D4E]/10 px-4 sm:px-6 lg:px-8 h-[60px] flex items-center justify-between">
        {/* Left Cluster: Logo + Soft Pill Nav Buttons */}
        <div className="flex items-center gap-3 md:gap-4">
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="flex items-center cursor-pointer mr-1"
            aria-label="Accueil"
          >
            <img
              src="/logo.png"
              alt="RésilCrédit Logo"
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </button>

          <nav
            className="hidden md:flex items-center gap-2"
            aria-label="Navigation principale"
          >
            <button
              type="button"
              onClick={() => scrollToSection("hero")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f2f4f7] hover:bg-[#142D4E]/10 text-[13px] font-medium text-[#142D4E] transition-colors cursor-pointer"
            >
              Accueil
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("solutions")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f2f4f7] hover:bg-[#142D4E]/10 text-[13px] font-medium text-[#142D4E] transition-colors cursor-pointer"
            >
              Solutions
              <ChevronDown size={13} className="text-[#142D4E]/60" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("comment-ca-marche")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f2f4f7] hover:bg-[#142D4E]/10 text-[13px] font-medium text-[#142D4E] transition-colors cursor-pointer"
            >
              Comment ça marche
              <ChevronDown size={13} className="text-[#142D4E]/60" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("vices")}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#f2f4f7] hover:bg-[#142D4E]/10 text-[13px] font-medium text-[#142D4E] transition-colors cursor-pointer"
            >
              Vices
            </button>
          </nav>
        </div>

        {/* Right Cluster: Tinted Secondary Pill + Solid Primary CTA with ArrowUpRight */}
        <div className="hidden md:flex items-center gap-2.5">
          <Link
            href="/offres"
            className="px-3.5 py-1.5 rounded-lg bg-[#F28C28]/15 hover:bg-[#F28C28]/25 text-[13px] font-semibold text-[#142D4E] transition-colors"
          >
            Nos Offres
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection("formulaire")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#142D4E] hover:bg-[#F28C28] text-white hover:text-[#071222] text-[13px] font-semibold transition-all duration-200 cursor-pointer shadow-sm"
          >
            <span>Démarrer le processus</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg bg-[#f2f4f7] text-[#142D4E] hover:bg-[#142D4E]/10 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile Dropdown Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-[#142D4E]/15 px-5 py-5 flex flex-col gap-3 shadow-xl animate-in fade-in slide-in-from-top-3 duration-200">
          <button
            type="button"
            onClick={() => scrollToSection("hero")}
            className="text-left text-sm font-medium py-2 px-3 rounded-lg bg-[#f2f4f7] text-[#142D4E]"
          >
            Accueil
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("solutions")}
            className="text-left text-sm font-medium py-2 px-3 rounded-lg bg-[#f2f4f7] text-[#142D4E]"
          >
            Solutions
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("comment-ca-marche")}
            className="text-left text-sm font-medium py-2 px-3 rounded-lg bg-[#f2f4f7] text-[#142D4E]"
          >
            Comment ça marche
          </button>
          <button
            type="button"
            onClick={() => scrollToSection("vices")}
            className="text-left text-sm font-medium py-2 px-3 rounded-lg bg-[#f2f4f7] text-[#142D4E]"
          >
            Vices
          </button>
          <Link
            href="/offres"
            onClick={() => setIsOpen(false)}
            className="text-left text-sm font-semibold py-2 px-3 rounded-lg bg-[#F28C28]/15 text-[#142D4E]"
          >
            Nos Offres
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection("formulaire")}
            className="w-full mt-1 py-3 rounded-lg bg-[#142D4E] text-white text-sm font-semibold flex items-center justify-center gap-1.5"
          >
            <span>Démarrer le processus</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
