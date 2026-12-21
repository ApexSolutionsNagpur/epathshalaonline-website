"use client";

import React from "react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { Tilt3DCard, SpotlightCard, TextRevealWords } from "@/components/ui/InteractiveEffects";

type ExcellenceIconType = "faculty" | "concepts" | "mindset" | "skills" | "flexible";

function Excellence3DIcon({ type }: { type: ExcellenceIconType }) {
  switch (type) {
    case "faculty":
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="exBookL" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#BAE6FD" />
            </linearGradient>
            <linearGradient id="exCap" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          {/* Open Book */}
          <path d="M8 24C8 22 10 21 12 21H27V44H12C10 44 8 45 8 46V24Z" fill="url(#exBookL)" />
          <path d="M48 24C48 22 46 21 44 21H29V44H44C46 44 48 45 48 46V24Z" fill="#E0F2FE" />
          <rect x="26.5" y="21" width="3" height="23" rx="1.5" fill="#0369A1" opacity="0.35" />
          {/* Graduation Cap */}
          <path d="M28 8L46 15.5L28 23L10 15.5L28 8Z" fill="url(#exCap)" />
          <path d="M18 19V25.5C18 28 22.5 30 28 30C33.5 30 38 28 38 25.5V19L28 23L18 19Z" fill="#0369A1" />
          <path d="M43 17V25" stroke="#BAE6FD" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="43" cy="26.5" r="2" fill="#FFFFFF" />
        </svg>
      );
    case "concepts":
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id="exBulb" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#A7F3D0" />
              <stop offset="100%" stopColor="#059669" />
            </radialGradient>
          </defs>
          <path
            d="M28 9C19.2 9 12 16.2 12 25C12 30.8 15.1 35.8 19.7 38.6C20.9 39.3 21.6 40.6 21.6 42V43.5H34.4V42C34.4 40.6 35.1 39.3 36.3 38.6C40.9 35.8 44 30.8 44 25C44 16.2 36.8 9 28 9Z"
            fill="url(#exBulb)"
          />
          <path d="M24 26L27 29L33 21" stroke="#065F46" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="22" y="45" width="12" height="3.5" rx="1.75" fill="#ECFDF5" />
          <rect x="24" y="49.5" width="8" height="2.5" rx="1.25" fill="#A7F3D0" />
          <ellipse cx="22" cy="18" rx="4" ry="2" transform="rotate(-30 22 18)" fill="#FFFFFF" opacity="0.65" />
        </svg>
      );
    case "mindset":
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="exTrophy" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path d="M16 12H40V24C40 30.6 34.6 36 28 36C21.4 36 16 30.6 16 24V12Z" fill="url(#exTrophy)" />
          <path d="M16 15H10C10 21 12.5 25 16 25" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M40 15H46C46 21 43.5 25 40 25" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" fill="none" />
          <rect x="25" y="36" width="6" height="8" fill="#FDE047" />
          <rect x="19" y="44" width="18" height="5" rx="2.5" fill="#FFFBEB" />
          <path d="M28 17L29.8 20.8L34 21.4L31 24.3L31.7 28.5L28 26.5L24.3 28.5L25 24.3L22 21.4L26.2 20.8L28 17Z" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );
    case "skills":
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="exNode" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E9D5FF" />
              <stop offset="100%" stopColor="#22D3EE" />
            </linearGradient>
          </defs>
          <path d="M28 14L15 24L20 40H36L41 24L28 14Z" stroke="#E9D5FF" strokeWidth="2.4" fill="rgba(255,255,255,0.12)" />
          <path d="M28 14V28M15 24L28 28M41 24L28 28M20 40L28 28M36 40L28 28" stroke="#A5F3FC" strokeWidth="2" />
          <circle cx="28" cy="14" r="4.5" fill="url(#exNode)" />
          <circle cx="15" cy="24" r="4" fill="#F3E8FF" />
          <circle cx="41" cy="24" r="4" fill="#A5F3FC" />
          <circle cx="20" cy="40" r="4" fill="#C4B5FD" />
          <circle cx="36" cy="40" r="4" fill="#67E8F9" />
          <circle cx="28" cy="28" r="5" fill="#FFFFFF" />
        </svg>
      );
    case "flexible":
      return (
        <svg viewBox="0 0 56 56" className="w-12 h-12 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="exClk" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#CCFBF1" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          <circle cx="26" cy="28" r="18" fill="url(#exClk)" />
          <circle cx="26" cy="28" r="13" fill="#0F766E" opacity="0.22" />
          <path d="M26 19V28L32 32" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="41" cy="39" r="9" fill="#FFFFFF" />
          <path d="M38.5 35.5L45 39L38.5 42.5V35.5Z" fill="#0D9488" />
        </svg>
      );
  }
}

const DiscoverExcellence = () => {
  const cards: {
    type: ExcellenceIconType;
    title: string;
    desc: string;
    gradient: string;
    strokeStart: string;
    strokeEnd: string;
  }[] = [
    {
      type: "faculty",
      title: "Expert Faculty",
      desc: "Learn from experienced educators who inspire curiosity, build confidence, and guide every learner towards success.",
      gradient: "from-[#3B82F6] to-[#1E3A8A]",
      strokeStart: "#38BDF8",
      strokeEnd: "#FFFFFF",
    },
    {
      type: "concepts",
      title: "Focus on Concepts",
      desc: "Build strong foundations through interactive lessons, clear explanations, and meaningful conceptual learning.",
      gradient: "from-[#34D399] to-[#065F46]",
      strokeStart: "#FEF08A",
      strokeEnd: "#A7F3D0",
    },
    {
      type: "mindset",
      title: "Champion Mindset",
      desc: "Develop discipline, confidence, resilience, and the mindset to achieve your goals.",
      gradient: "from-[#FB923C] to-[#C2410C]",
      strokeStart: "#FFFFFF",
      strokeEnd: "#FEF08A",
    },
    {
      type: "skills",
      title: "Future Ready Skills",
      desc: "Build creativity, critical thinking, and essential skills to succeed in tomorrow's world.",
      gradient: "from-[#A78BFA] to-[#4C1D95]",
      strokeStart: "#22D3EE",
      strokeEnd: "#E9D5FF",
    },
    {
      type: "flexible",
      title: "Flexible Learning",
      desc: "Learn anytime, anywhere with live classes and recorded sessions designed around your schedule.",
      gradient: "from-[#2DD4BF] to-[#115E59]",
      strokeStart: "#CCFBF1",
      strokeEnd: "#38BDF8",
    },
  ];

  return (
    <section className="py-12 px-4 md:px-14 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0B3C5D] mb-4">
            <TextRevealWords text="DISCOVER" />{" "}
            <span className="text-[#1E5AA8]">
              <TextRevealWords text="EXCELLENCE" delayStepMs={70} />
            </span>{" "}
            <TextRevealWords text="AT OUR ONLINE SCHOOL" delayStepMs={55} />
          </h2>
          <div className="w-24 h-1 bg-[#FFC107] mx-auto mt-6 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {cards.map((card, index) => (
            <MotionReveal key={index} delay={index * 85} direction="up" distance={22} className="h-full">
              <Tilt3DCard maxTilt={7} className="h-full rounded-2xl">
                <div className="group relative h-full rounded-2xl p-[2px] overflow-hidden shadow-xl transition-shadow duration-300 hover:shadow-2xl">
                  {/* Travelling SVG Border */}
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 w-full h-full z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <defs>
                      <linearGradient id={`ex-border-${card.type}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={card.strokeStart} />
                        <stop offset="100%" stopColor={card.strokeEnd} />
                      </linearGradient>
                    </defs>
                    <rect
                      x="1.5"
                      y="1.5"
                      width="calc(100% - 3px)"
                      height="calc(100% - 3px)"
                      rx="15"
                      fill="none"
                      stroke={`url(#ex-border-${card.type})`}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      pathLength="100"
                      strokeDasharray="28 72"
                      className="animate-border-travel"
                    />
                  </svg>

                  <SpotlightCard
                    spotlightColor="rgba(255, 255, 255, 0.22)"
                    className={`relative z-10 h-full bg-gradient-to-br ${card.gradient} rounded-[14px] p-7 text-center text-white flex flex-col items-center`}
                  >
                    <div
                      className="relative z-10 flex flex-col items-center"
                      style={{ transformStyle: "preserve-3d" }}
                    >
                      <div
                        className="mb-4 transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-3"
                        style={{ transform: "translateZ(20px)" }}
                      >
                        <Excellence3DIcon type={card.type} />
                      </div>
                      <h3 className="font-bold text-lg mb-3" style={{ transform: "translateZ(14px)" }}>
                        {card.title}
                      </h3>
                      <p className="text-sm opacity-95 leading-relaxed" style={{ transform: "translateZ(10px)" }}>
                        {card.desc}
                      </p>
                    </div>
                  </SpotlightCard>
                </div>
              </Tilt3DCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiscoverExcellence;
