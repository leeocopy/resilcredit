"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Volume2,
  VolumeX,
  RefreshCcw,
  ArrowUp,
  ArrowRight,
  Check,
  Sparkles,
} from "lucide-react";
import AIOrb, { OrbState } from "@/components/AIOrb";

// ----------------------------------------------------------------------
// DATA & TYPES (100% original Droit Habitat Expertise content)
// ----------------------------------------------------------------------

type QuestionType =
  | "continue"
  | "numeric"
  | "choice"
  | "yesno"
  | "multi-choice"
  | "textarea"
  | "calculating"
  | "result";

interface Question {
  id: string;
  key?: string;
  text: string;
  type: QuestionType;
  choices?: string[];
  placeholder?: string;
  next?: number;
}

const QUESTIONS: Question[] = [
  {
    id: "intro",
    text: "Bienvenue ! Je serai votre guide pour ce test. Si vous souhaitez m’entendre parler, veuillez activer l’audio.",
    type: "continue",
    next: 1,
  },
  { id: "intro2", text: "Parfait. Commençons !", type: "continue", next: 2 },
  {
    id: "q1",
    key: "montant",
    text: "Montant total de votre crédit (€) ?",
    type: "numeric",
    placeholder: "Ex : 15000",
    next: 3,
  },
  {
    id: "q2",
    key: "nombre_credits",
    text: "Nombre de crédits conso litigieux",
    type: "choice",
    choices: ["1 crédit", "2 crédits", "3 crédits ou plus"],
    next: 4,
  },
  {
    id: "q3",
    key: "intermediaire",
    text: "Un intermédiaire ou démarcheur était-il présent lors de la vente ?",
    type: "yesno",
    next: 5,
  },
  {
    id: "q4",
    key: "domicile",
    text: "Le contrat a-t-il été signé chez vous (à domicile) ?",
    type: "yesno",
    next: 6,
  },
  {
    id: "q5",
    key: "pression",
    text: "Avez-vous subi une pression pour signer rapidement ?",
    type: "yesno",
    next: 7,
  },
  {
    id: "q6",
    key: "promesses",
    text: "Des promesses floues ou difficilement vérifiables vous ont-elles été faites ?",
    type: "yesno",
    next: 8,
  },
  {
    id: "q7",
    key: "documents",
    text: "Avez-vous reçu tous les documents avant ou au moment de la signature ?",
    type: "yesno",
    next: 9,
  },
  {
    id: "q8",
    key: "retractation",
    text: "Le délai de rétractation vous a-t-il été expliqué clairement ?",
    type: "yesno",
    next: 10,
  },
  {
    id: "q9",
    key: "prelevements",
    text: "Des prélèvements ont-ils déjà commencé ?",
    type: "yesno",
    next: 11,
  },
  {
    id: "q10",
    key: "relances",
    text: "Avez-vous reçu des relances, mises en demeure ou menaces de fichage ?",
    type: "yesno",
    next: 12,
  },
  {
    id: "q11",
    key: "justificatifs",
    text: "Disposez-vous de documents justificatifs ?",
    type: "multi-choice",
    choices: [
      "Contrat",
      "Bon de commande",
      "Échéancier",
      "Emails / SMS",
      "Courriers",
      "Relevés",
      "Autres",
    ],
    next: 13,
  },
  {
    id: "q12",
    key: "fichage",
    text: "L’organisme avait-il connaissance de vos antécédents de fichage ou incidents bancaires ?",
    type: "yesno",
    next: 14,
  },
  {
    id: "q13",
    key: "description",
    text: "Décrivez brièvement votre situation",
    type: "textarea",
    next: 15,
  },
  {
    id: "calculating",
    text: "Merci pour ces informations. J'analyse vos réponses...",
    type: "calculating",
    next: 16,
  },
  { id: "result", text: "", type: "result" },
];

interface Message {
  role: "assistant" | "user";
  text: string;
}

// ----------------------------------------------------------------------
// MAIN COMPONENT — Cheese AI Orb & Liquid Glass Morph Style
// ----------------------------------------------------------------------

export default function FormSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  // Morphing state: false = Cheese AI centered Orb + Pill Bar; true = Expanded Liquid Glass Chat Panel
  const [isExpanded, setIsExpanded] = useState(false);

  // Chat State
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});
  const [isTyping, setIsTyping] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [synth, setSynth] = useState<SpeechSynthesis | null>(null);

  // Input states
  const [inputValue, setInputValue] = useState("");
  const [multiChoiceSelection, setMultiChoiceSelection] = useState<string[]>(
    []
  );

  // Init TTS
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      setSynth(window.speechSynthesis);
    }
  }, []);

  const speak = (text: string) => {
    if (!audioEnabled || !synth || !text) return;
    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "fr-FR";
    utterance.rate = 1.0;
    synth.speak(utterance);
  };

  // Auto-scroll messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping, isExpanded]);

  const pushAssistantMessage = async (q: Question) => {
    setIsTyping(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsTyping(false);

    if (q.text) {
      setMessages((prev) => [...prev, { role: "assistant", text: q.text }]);
      speak(q.text);
    }

    if (q.type === "calculating" && q.next !== undefined) {
      setTimeout(() => {
        setCurrentStepIndex(q.next!);
        pushAssistantMessage(QUESTIONS[q.next!]);
      }, 2000);
    }
  };

  const openChat = () => {
    setIsExpanded(true);
    if (messages.length === 0) {
      pushAssistantMessage(QUESTIONS[0]);
    }
  };

  const handleUserSubmit = (userText: string, rawValue: unknown) => {
    if (!userText.trim()) return;

    setMessages((prev) => [...prev, { role: "user", text: userText }]);

    const currentQ = QUESTIONS[currentStepIndex];
    if (currentQ.key) {
      setAnswers((prev) => ({ ...prev, [currentQ.key!]: rawValue }));
    }

    setInputValue("");
    setMultiChoiceSelection([]);

    if (currentQ.next !== undefined) {
      setCurrentStepIndex(currentQ.next);
      pushAssistantMessage(QUESTIONS[currentQ.next]);
    }
  };

  const handleNumericSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleUserSubmit(`${inputValue} €`, inputValue);
  };

  const handleTextareaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleUserSubmit(inputValue, inputValue);
  };

  const handleMultiChoiceSubmit = () => {
    if (multiChoiceSelection.length === 0) {
      handleUserSubmit("Aucun", []);
    } else {
      handleUserSubmit(multiChoiceSelection.join(", "), multiChoiceSelection);
    }
  };

  const toggleMultiChoice = (choice: string) => {
    setMultiChoiceSelection((prev) =>
      prev.includes(choice)
        ? prev.filter((c) => c !== choice)
        : [...prev, choice]
    );
  };

  const toggleAudio = () => {
    setAudioEnabled(!audioEnabled);
    if (audioEnabled && synth) {
      synth.cancel();
    }
  };

  const resetChat = () => {
    if (synth) synth.cancel();
    setMessages([]);
    setAnswers({});
    setCurrentStepIndex(0);
    setInputValue("");
    setMultiChoiceSelection([]);
    pushAssistantMessage(QUESTIONS[0]);
  };

  const currentQ = QUESTIONS[currentStepIndex];

  // Dynamic WebGL Orb state driven by live conversation phase (Cheese AI choreography)
  const orbState: OrbState = !isExpanded
    ? "idle"
    : currentQ?.type === "calculating"
      ? "ring"
      : currentQ?.type === "result"
        ? "answer"
        : isTyping
          ? "search"
          : "idle";

  const getScore = () => {
    let score = 0;
    if (answers["intermediaire"] === "Oui") score += 1;
    if (answers["domicile"] === "Oui") score += 1;
    if (answers["pression"] === "Oui") score += 1;
    if (answers["promesses"] === "Oui") score += 1;
    if (answers["documents"] === "Non") score += 1;
    if (answers["retractation"] === "Non") score += 1;
    if (answers["relances"] === "Oui") score += 1;
    if (
      Array.isArray(answers["justificatifs"]) &&
      answers["justificatifs"].length > 0
    )
      score += 1;
    if (answers["fichage"] === "Oui") score += 1;
    return score;
  };

  return (
    <section
      id="formulaire"
      className="relative min-h-[820px] py-20 px-4 sm:px-6 overflow-hidden flex flex-col items-center justify-center border-t border-white/10"
      style={{
        backgroundColor: "#050d1a",
      }}
    >
      {/* Cheese AI Bottom Deep Navy (#142D4E) & Logo Orange (#F28C28) Horizon Aurora Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(90% 40% at 28% 100%, rgba(20,45,78,0.88), rgba(20,45,78,0) 100%), radial-gradient(80% 34% at 75% 100%, rgba(242,140,40,0.34), rgba(242,140,40,0) 100%), linear-gradient(180deg, rgba(20,45,78,0) 56%, rgba(20,45,78,0.38) 82%, rgba(242,140,40,0.18) 100%)",
        }}
      />

      {/* Subtle top ambient navy/orange halo (pure gradient, zero blur filter cost) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[620px] h-[620px] rounded-full opacity-25 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(242,140,40,0.38) 0%, rgba(20,45,78,0) 70%)",
        }}
      />

      {/* Live WebGL Liquid Glass AI Orb Layer */}
      <div
        className={`relative z-10 w-full flex flex-col items-center transition-all duration-700 ease-out ${
          isExpanded ? "max-w-[760px]" : "max-w-[680px]"
        }`}
      >
        {/* Interactive WebGL Orb */}
        <div
          onClick={() => !isExpanded && openChat()}
          className={`relative flex items-center justify-center transition-all duration-700 ease-out ${
            isExpanded
              ? "w-[130px] h-[130px] mb-4"
              : "w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] mb-2 cursor-pointer"
          }`}
        >
          <AIOrb
            state={orbState}
            center={[0.5, 0.5]}
            scaleMultiplier={isExpanded ? 1.55 : 1.5}
            className="w-full h-full"
          />
        </div>

        {/* Ethereal Centered Typography (Cheese AI .say-big style) */}
        <div
          className={`text-center transition-all duration-500 ${
            isExpanded ? "mb-5" : "mb-10"
          }`}
        >
          <p className="text-[13px] sm:text-[14px] text-[#b9c6e8] font-normal tracking-tight mb-2">
            Formulaire d&apos;évaluation · Assistant IA
          </p>
          <h2
            className={`font-medium tracking-[-0.03em] text-white leading-[1.2] transition-all duration-500 ${
              isExpanded
                ? "text-2xl sm:text-3xl"
                : "text-3xl sm:text-[38px] md:text-[42px]"
            }`}
          >
            Évaluez votre dossier
          </h2>
          {!isExpanded && (
            <p className="mt-3 text-sm text-[#b9c6e8]/75 max-w-md mx-auto font-light leading-relaxed">
              Répondez à quelques questions pour savoir quelle suite envisager
              pour votre dossier.
            </p>
          )}
        </div>

        {/* ================================================================
            STATE 1: CHEESE AI INITIAL LIQUID-GLASS PILL BAR
           ================================================================ */}
        {!isExpanded ? (
          <div className="w-full flex flex-col items-center gap-4">
            {/* Frosted Liquid-Glass Pill Search/Prompt Bar (.morph) */}
            <button
              type="button"
              onClick={openChat}
              className="group relative w-full max-w-[560px] h-[58px] rounded-[29px] px-6 pr-16 flex items-center text-left transition-all duration-500 hover:scale-[1.01] cursor-pointer"
              style={{
                background:
                  "linear-gradient(180deg, rgba(20,45,78,0.68) 0%, rgba(10,22,42,0.78) 100%)",
                backdropFilter: "blur(18px) saturate(160%)",
                WebkitBackdropFilter: "blur(18px) saturate(160%)",
                boxShadow:
                  "inset 0 0 0 1px rgba(242,140,40,0.32), inset 0 1px 0 rgba(255,255,255,0.22), 0 20px 50px rgba(0,0,0,0.45)",
              }}
            >
              <span className="text-[15px] text-white/75 group-hover:text-white transition-colors truncate">
                Mon crédit peut-il être annulé ? Démarrer l&apos;évaluation...
              </span>
              {/* Circular Up-Arrow Send Button (.send) */}
              <span
                className="absolute right-2 top-1/2 -translate-y-1/2 w-[42px] h-[42px] rounded-full grid place-items-center transition-all duration-300 group-hover:brightness-110"
                style={{
                  background: "rgba(242,140,40,0.85)",
                  boxShadow:
                    "inset 0 0 0 1px rgba(255,220,180,0.45), inset 0 1px 0 rgba(255,255,255,0.4)",
                }}
              >
                <ArrowUp size={18} className="text-[#071222]" />
              </span>
            </button>

            {/* Cheese AI Status Ticker Pill beneath the bar */}
            <div
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs text-[#E8EEF5]/85"
              style={{
                background: "rgba(20,45,78,0.62)",
                backdropFilter: "blur(12px)",
                boxShadow: "inset 0 0 0 1px rgba(242,140,40,0.22)",
              }}
            >
              <span className="inline-flex items-center gap-1.5 text-white/95 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] animate-pulse" />
                Assistant IA
              </span>
              <span className="text-white/25">|</span>
              <span>Analyse gratuite en 2 minutes · En ligne</span>
            </div>

            <p className="mt-2 text-[12px] text-[#dce6ff]/50 tracking-wide">
              Cliquez sur la barre pour lancer votre évaluation
            </p>
          </div>
        ) : (
          /* ================================================================
             STATE 2: EXPANDED CHEESE AI LIQUID-GLASS MORPH PANEL (.morph.s4)
             ================================================================ */
          <div
            className="w-full rounded-[28px] overflow-hidden flex flex-col h-[560px] sm:h-[600px] animate-in fade-in zoom-in-95 duration-500"
            style={{
              background:
                "linear-gradient(180deg, rgba(20,45,78,0.72) 0%, rgba(7,18,34,0.9) 100%)",
              backdropFilter: "blur(22px) saturate(160%)",
              WebkitBackdropFilter: "blur(22px) saturate(160%)",
              boxShadow:
                "inset 0 0 0 1px rgba(242,140,40,0.22), inset 0 1px 0 rgba(255,255,255,0.18), 0 30px 80px rgba(0,0,0,0.6)",
            }}
          >
            {/* Top Glass Grip + Controls Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-3">
                <span
                  className="w-8 h-8 rounded-full grid place-items-center"
                  style={{
                    background:
                      "radial-gradient(circle at 30% 30%, rgba(242,140,40,0.75), rgba(20,45,78,0.5))",
                    boxShadow: "inset 0 0 0 1px rgba(242,140,40,0.45)",
                  }}
                >
                  <Sparkles size={14} className="text-white" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-white leading-tight">
                    Assistant IA
                  </h3>
                  <p className="text-[11px] text-[#FF9F3F] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F28C28] animate-pulse" />
                    En ligne
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={resetChat}
                  className="p-2 rounded-full text-white/55 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Recommencer"
                >
                  <RefreshCcw size={16} />
                </button>
                <button
                  type="button"
                  onClick={toggleAudio}
                  className={`p-2 rounded-full transition-colors cursor-pointer ${
                    audioEnabled
                      ? "text-[#F28C28] bg-white/10"
                      : "text-white/55 hover:text-white hover:bg-white/10"
                  }`}
                  title={audioEnabled ? "Désactiver l'audio" : "Activer l'audio"}
                >
                  {audioEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
              </div>
            </div>

            {/* Messages Thread (Cheese AI .turn__q & .turn__a styling) */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto px-5 sm:px-7 py-6 space-y-5 scroll-smooth"
            >
              {messages.map((msg, idx) =>
                msg.role === "user" ? (
                  <div
                    key={idx}
                    className="flex justify-end animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <div
                      className="max-w-[82%] px-4 py-2.5 text-[14px] sm:text-[15px] text-white leading-relaxed"
                      style={{
                        borderRadius: "20px 20px 6px 20px",
                        background: "rgba(255,255,255,0.09)",
                        boxShadow:
                          "inset 1.5px 1.5px 0 -0.5px rgba(255,255,255,0.28), inset -1px -1px 0 -0.5px rgba(255,255,255,0.12)",
                      }}
                    >
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div
                    key={idx}
                    className="flex items-start gap-3.5 animate-in fade-in slide-in-from-bottom-2 duration-300"
                  >
                    <span
                      className="shrink-0 mt-0.5 w-7 h-7 rounded-full grid place-items-center"
                      style={{
                        background:
                          "radial-gradient(circle at 35% 30%, rgba(120,165,255,0.55), rgba(20,40,120,0.4))",
                        boxShadow: "inset 0 0 0 1px rgba(170,200,255,0.35)",
                      }}
                    >
                      <Sparkles size={12} className="text-white" />
                    </span>
                    <div className="flex-1 text-[14px] sm:text-[15px] text-[#e6eeff] leading-relaxed pt-0.5">
                      {msg.text}
                    </div>
                  </div>
                )
              )}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex items-start gap-3.5">
                  <span
                    className="shrink-0 mt-0.5 w-7 h-7 rounded-full grid place-items-center"
                    style={{
                      background:
                        "radial-gradient(circle at 35% 30%, rgba(120,165,255,0.55), rgba(20,40,120,0.4))",
                      boxShadow: "inset 0 0 0 1px rgba(170,200,255,0.35)",
                    }}
                  >
                    <Sparkles size={12} className="text-white animate-spin" />
                  </span>
                  <div className="flex items-center gap-1.5 pt-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#8db3ff] animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#8db3ff] animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#8db3ff] animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Interactive Liquid-Glass Control Bar */}
            <div className="p-4 sm:p-5 border-t border-white/[0.07] bg-black/20">
              {!isTyping && currentQ && (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
                  {/* Continue */}
                  {currentQ.type === "continue" && (
                    <button
                      type="button"
                      onClick={() => handleUserSubmit("Continuer", "Continuer")}
                      className="w-full h-[50px] rounded-full flex items-center justify-center gap-2 text-sm font-bold text-[#071222] transition-all hover:scale-[1.01] cursor-pointer"
                      style={{
                        background:
                          "linear-gradient(180deg, #FF9F3F 0%, #F28C28 100%)",
                        boxShadow:
                          "inset 0 0 0 1px rgba(255,230,200,0.45), inset 0 1px 0 rgba(255,255,255,0.4)",
                      }}
                    >
                      Continuer <ArrowRight size={16} />
                    </button>
                  )}

                  {/* Yes / No */}
                  {currentQ.type === "yesno" && (
                    <div className="flex gap-3">
                      {["Oui", "Non"].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleUserSubmit(opt, opt)}
                          className="flex-1 h-[48px] rounded-full text-sm font-medium text-white transition-all hover:bg-white/15 cursor-pointer"
                          style={{
                            background: "rgba(255,255,255,0.07)",
                            boxShadow:
                              "inset 0 0 0 1px rgba(255,255,255,0.16), inset 0 1px 0 rgba(255,255,255,0.22)",
                          }}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Choice */}
                  {currentQ.type === "choice" && currentQ.choices && (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {currentQ.choices.map((choice) => (
                        <button
                          key={choice}
                          type="button"
                          onClick={() => handleUserSubmit(choice, choice)}
                          className="h-[46px] px-4 rounded-full text-sm font-medium text-white transition-all hover:bg-white/15 cursor-pointer"
                          style={{
                            background: "rgba(255,255,255,0.07)",
                            boxShadow:
                              "inset 0 0 0 1px rgba(255,255,255,0.16), inset 0 1px 0 rgba(255,255,255,0.22)",
                          }}
                        >
                          {choice}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Multi-Choice */}
                  {currentQ.type === "multi-choice" && currentQ.choices && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2 max-h-[115px] overflow-y-auto">
                        {currentQ.choices.map((choice) => {
                          const isSelected =
                            multiChoiceSelection.includes(choice);
                          return (
                            <button
                              key={choice}
                              type="button"
                              onClick={() => toggleMultiChoice(choice)}
                              className="py-2 px-4 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 cursor-pointer"
                              style={{
                                background: isSelected
                                  ? "rgba(80,130,255,0.32)"
                                  : "rgba(255,255,255,0.06)",
                                color: isSelected
                                  ? "#ffffff"
                                  : "rgba(220,230,255,0.75)",
                                boxShadow: isSelected
                                  ? "inset 0 0 0 1px rgba(150,190,255,0.65)"
                                  : "inset 0 0 0 1px rgba(255,255,255,0.14)",
                              }}
                            >
                              {isSelected && <Check size={12} />}
                              {choice}
                            </button>
                          );
                        })}
                      </div>
                      <button
                        type="button"
                        onClick={handleMultiChoiceSubmit}
                        className="w-full h-[46px] rounded-full text-sm font-semibold text-white transition-all hover:brightness-110 cursor-pointer"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(72,124,255,0.65) 0%, rgba(44,86,215,0.75) 100%)",
                          boxShadow:
                            "inset 0 0 0 1px rgba(180,210,255,0.38)",
                        }}
                      >
                        Valider
                      </button>
                    </div>
                  )}

                  {/* Numeric Input (Cheese AI Pill Bar with Circular Up-Arrow) */}
                  {currentQ.type === "numeric" && (
                    <form
                      onSubmit={handleNumericSubmit}
                      className="relative flex items-center h-[54px] rounded-full px-5 pr-14"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        boxShadow:
                          "inset 0 0 0 1px rgba(255,255,255,0.16), inset 0 1px 0 rgba(255,255,255,0.22)",
                      }}
                    >
                      <input
                        type="number"
                        required
                        min="0"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder={currentQ.placeholder}
                        className="w-full bg-transparent text-white placeholder:text-white/40 outline-none text-sm"
                      />
                      <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 w-[40px] h-[40px] rounded-full grid place-items-center text-white disabled:opacity-35 transition-all hover:bg-white/25 cursor-pointer"
                        style={{
                          background: "rgba(255,255,255,0.16)",
                          boxShadow:
                            "inset 0 0 0 1px rgba(255,255,255,0.35)",
                        }}
                      >
                        <ArrowUp size={17} />
                      </button>
                    </form>
                  )}

                  {/* Textarea Input */}
                  {currentQ.type === "textarea" && (
                    <form
                      onSubmit={handleTextareaSubmit}
                      className="relative flex items-end gap-2 rounded-[22px] p-3 pl-5"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        boxShadow:
                          "inset 0 0 0 1px rgba(255,255,255,0.16), inset 0 1px 0 rgba(255,255,255,0.22)",
                      }}
                    >
                      <textarea
                        required
                        rows={2}
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Tapez votre réponse ici..."
                        className="flex-1 bg-transparent text-white placeholder:text-white/40 outline-none text-sm resize-none"
                      />
                      <button
                        type="submit"
                        disabled={!inputValue.trim()}
                        className="shrink-0 w-[40px] h-[40px] rounded-full grid place-items-center text-white disabled:opacity-35 transition-all hover:bg-white/25 cursor-pointer"
                        style={{
                          background: "rgba(255,255,255,0.16)",
                          boxShadow:
                            "inset 0 0 0 1px rgba(255,255,255,0.35)",
                        }}
                        title="Envoyer"
                      >
                        <ArrowUp size={17} />
                      </button>
                    </form>
                  )}

                  {/* Calculating state */}
                  {currentQ.type === "calculating" && (
                    <div className="flex items-center justify-center gap-3 py-3 text-[#b9c6e8] text-sm">
                      <span className="w-2 h-2 rounded-full bg-[#78a6ff] animate-ping" />
                      Analyse en cours, veuillez patienter...
                    </div>
                  )}

                  {/* Result Screen */}
                  {currentQ.type === "result" && (
                    <div className="animate-in zoom-in-95 duration-500">
                      {(() => {
                        const score = getScore();
                        let resTitle = "";
                        let resText = "";

                        if (score >= 5) {
                          resTitle = "Bonne nouvelle, vous êtes éligible !";
                          resText =
                            "Votre dossier présente plusieurs éléments favorables. Nous vous recommandons de découvrir l’offre la plus adaptée à votre situation.";
                        } else if (score >= 3) {
                          resTitle =
                            "Votre dossier mérite une vérification plus poussée";
                          resText =
                            "Votre situation nécessite une analyse complémentaire. Nous vous invitons à consulter nos offres pour aller plus loin.";
                        } else {
                          resTitle =
                            "Votre situation n’entre pas clairement dans notre périmètre";
                          resText =
                            "À ce stade, nous ne pouvons pas confirmer que votre dossier entre dans notre périmètre. Vous pouvez recommencer ou consulter nos offres si vous souhaitez aller plus loin.";
                        }

                        return (
                          <div
                            className="p-5 rounded-2xl text-center"
                            style={{
                              background:
                                "linear-gradient(180deg, rgba(64,112,255,0.22) 0%, rgba(28,48,130,0.28) 100%)",
                              boxShadow:
                                "inset 0 0 0 1px rgba(150,190,255,0.32)",
                            }}
                          >
                            <h4 className="font-semibold text-lg mb-2 text-white">
                              {resTitle}
                            </h4>
                            <p className="text-sm text-[#dce6ff]/85 mb-5 font-light">
                              {resText}
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3">
                              <button
                                type="button"
                                onClick={resetChat}
                                className="flex-1 h-[46px] rounded-full text-sm font-medium text-white transition-all hover:bg-white/15 cursor-pointer"
                                style={{
                                  background: "rgba(255,255,255,0.08)",
                                  boxShadow:
                                    "inset 0 0 0 1px rgba(255,255,255,0.18)",
                                }}
                              >
                                Recommencer
                              </button>
                              <a
                                href="/offres"
                                className="flex-1 h-[46px] flex items-center justify-center rounded-full text-sm font-bold text-[#071222] transition-all hover:brightness-110"
                                style={{
                                  background:
                                    "linear-gradient(180deg, #FF9F3F 0%, #F28C28 100%)",
                                  boxShadow:
                                    "inset 0 0 0 1px rgba(255,230,200,0.45)",
                                }}
                              >
                                Voir les offres
                              </a>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
