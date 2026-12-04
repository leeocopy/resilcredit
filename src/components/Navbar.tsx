"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Menu,
  X,
  ArrowUpRight,
  Home,
  ShieldCheck,
  Layers,
  FileWarning,
} from "lucide-react";
import { MenuBar, type MenuItem } from "@/components/ui/glow-menu";

const NAV_ITEMS: MenuItem[] = [
  {
    icon: Home,
    label: "Accueil",
    href: "hero",
    gradient:
      "radial-gradient(circle, rgba(20,45,78,0.16) 0%, rgba(20,45,78,0.06) 50%, rgba(20,45,78,0) 100%)",
    iconColor: "text-[#142D4E]",
    iconHoverColor: "group-hover:text-[#142D4E]",
  },
  {
    icon: ShieldCheck,
    label: "Solutions",
    href: "solutions",
    gradient:
      "radial-gradient(circle, rgba(242,140,40,0.22) 0%, rgba(242,140,40,0.08) 50%, rgba(242,140,40,0) 100%)",
    iconColor: "text-[#F28C28]",
    iconHoverColor: "group-hover:text-[#F28C28]",
  },
  {
    icon: Layers,
    label: "Comment ça marche",
    href: "comment-ca-marche",
    gradient:
      "radial-gradient(circle, rgba(59,130,246,0.18) 0%, rgba(37,99,235,0.07) 50%, rgba(29,78,216,0) 100%)",
    iconColor: "text-blue-600",
    iconHoverColor: "group-hover:text-blue-600",
  },
  {
    icon: FileWarning,
    label: "Vices",
    href: "vices",
    gradient:
      "radial-gradient(circle, rgba(239,68,68,0.16) 0%, rgba(220,38,38,0.06) 50%, rgba(185,28,28,0) 100%)",
    iconColor: "text-red-500",
    iconHoverColor: "group-hover:text-red-500",
  },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<string>("Accueil");
  const pathname = usePathname();
  const router = useRouter();

  const goToHero = () => {
    setIsOpen(false);
    setActiveItem("Accueil");
    if (pathname !== "/") {
      router.push("/");
      return;
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", "/");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    if (id === "hero") {
      goToHero();
      return;
    }
    if (pathname !== "/") {
      router.push(`/#${id}`);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleNavClick = (item: MenuItem) => {
    setActiveItem(item.label);
    scrollToSection(item.href);
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <header className="w-full bg-white/85 backdrop-blur-md border-b border-[#142D4E]/8 px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
        {/* Left: Logo */}
        <button
          type="button"
          onClick={goToHero}
          className="flex items-center cursor-pointer shrink-0"
          aria-label="Accueil"
        >
          <img
            src="/logo.png"
            alt="RésilCrédit Logo"
            className="h-11 sm:h-12 md:h-14 w-auto object-contain"
          />
        </button>

        {/* Center: 3D Flip Glow MenuBar */}
        <div className="hidden lg:flex items-center justify-center">
          <MenuBar
            items={NAV_ITEMS}
            activeItem={activeItem}
            onItemClick={handleNavClick}
            aria-label="Navigation principale"
          />
        </div>

        {/* Right: Secondary Pill + Primary CTA */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <Link
            href="/offres"
            className="px-3.5 py-2 rounded-xl bg-[#F28C28]/14 hover:bg-[#F28C28]/24 text-[13px] font-semibold text-[#142D4E] transition-colors"
          >
            Nos Offres
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection("formulaire")}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#142D4E] hover:bg-[#F28C28] text-white hover:text-[#071222] text-[13px] font-semibold transition-all duration-200 cursor-pointer shadow-sm"
          >
            <span>Démarrer le processus</span>
            <ArrowUpRight size={15} />
          </button>
        </div>

        {/* Mobile / Tablet Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-xl bg-[#f2f4f7] text-[#142D4E] hover:bg-[#142D4E]/10 transition-colors cursor-pointer"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {/* Mobile Dropdown Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-xl border-b border-[#142D4E]/15 px-5 py-5 flex flex-col gap-2.5 shadow-xl animate-in fade-in slide-in-from-top-3 duration-200">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.label === activeItem;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className={`flex items-center gap-2.5 text-left text-sm font-medium py-2.5 px-3.5 rounded-xl transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#142D4E]/8 text-[#071222]"
                    : "bg-[#f2f4f7] text-[#142D4E] hover:bg-[#142D4E]/10"
                }`}
              >
                <Icon className={`h-4 w-4 ${item.iconColor}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
          <Link
            href="/offres"
            onClick={() => setIsOpen(false)}
            className="md:hidden text-left text-sm font-semibold py-2.5 px-3.5 rounded-xl bg-[#F28C28]/15 text-[#142D4E]"
          >
            Nos Offres
          </Link>
          <button
            type="button"
            onClick={() => scrollToSection("formulaire")}
            className="md:hidden w-full mt-1 py-3 rounded-xl bg-[#142D4E] text-white text-sm font-semibold flex items-center justify-center gap-1.5"
          >
            <span>Démarrer le processus</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      )}
    </div>
  );
}
