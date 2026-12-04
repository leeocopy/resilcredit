"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Intervention from "@/components/Intervention";
import Solutions from "@/components/Solutions";
import HowItWorks from "@/components/HowItWorks";
import IntermediateCTA from "@/components/IntermediateCTA";
import Vices from "@/components/Vices";
import FormSection from "@/components/FormSection";
import Footer from "@/components/Footer";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const mainRef = useRef<HTMLDivElement>(null);

  // Always start from Hero (top of page) on page load / refresh
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    const raf = requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  useGSAP(() => {
    // Lightweight, snappy reveal animation for below-the-fold sections
    const sections = gsap.utils.toArray(".scroll-section");
    sections.forEach((sec: any) => {
      gsap.fromTo(
        sec,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sec,
            start: "top 90%",
            toggleActions: "play none none none"
          }
        }
      );
    });
  }, { scope: mainRef });

  return (
    <div ref={mainRef} className="min-h-screen flex flex-col bg-brand-bg">
      <Navbar />

      <main className="flex-1 overflow-x-clip">
        {/* Hero Section - instant render, zero reveal delay */}
        <div className="relative z-[10] bg-brand-bg">
          <Hero />
        </div>

        {/* Intervention Section */}
        <div className="scroll-section relative z-[20] bg-gradient-to-b from-brand-bg to-brand-card">
          <Intervention />
        </div>

        {/* Solutions Section (StepStack requires sticky positioning without transformed ancestors) */}
        <div className="relative z-[30] border-t border-white/5">
          <Solutions />
        </div>

        {/* How It Works Section */}
        <div className="scroll-section relative z-[40] bg-brand-bg shadow-[0_-30px_60px_rgba(0,0,0,0.8)] border-t border-brand-border">
          <HowItWorks />
        </div>

        {/* Intermediate CTA */}
        <div className="scroll-section relative z-[50] bg-white">
          <IntermediateCTA />
        </div>

        {/* Vices Section (DiagonalReviewDrift requires sticky positioning without transformed ancestors) */}
        <div className="relative z-[60] bg-white">
          <Vices />
        </div>

        {/* Form Section */}
        <div className="scroll-section relative z-[70] bg-gradient-to-b from-brand-card to-brand-bg">
          <FormSection />
        </div>
      </main>

      <Footer />
    </div>
  );
}