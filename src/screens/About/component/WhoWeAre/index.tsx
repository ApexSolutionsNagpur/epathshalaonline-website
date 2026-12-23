"use client";

import React from "react";
import { Compass, BookOpen, Globe, TrendingUp, Sparkles } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";

export default function WhoWeAreSection() {
  return (
    <section id="our-story" className="py-10 md:py-14 overflow-x-clip">
      {/* Top Editorial Header + Aligned Description */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-10">
        <div className="lg:col-span-7">
          <MotionReveal direction="up" distance={14}>
            <span className="inline-block text-xs font-bold tracking-[0.25em] uppercase text-[#00A8A8] mb-3">
              OUR STORY &amp; LEGACY
            </span>
          </MotionReveal>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0B3C5D] font-heading tracking-[-0.03em] leading-[1.06]">
            <TextRevealWords text="Leading CBSE" delayStepMs={50} />{" "}
            <span className="text-[#1E5AA8]">
              <TextRevealWords text="Academic Success" delayStepMs={60} />
            </span>{" "}
            <TextRevealWords text="for Two Decades" delayStepMs={65} />
          </h2>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <MotionReveal direction="up" distance={16} delay={140}>
            <div className="border-l-2 border-[#FFC107] pl-4 py-0.5 mb-4">
              <span className="font-oswald text-3xl font-bold text-[#0B3C5D] leading-none">
                20+
              </span>{" "}
              <span className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#64748B] ml-2">
                Years of Excellence
              </span>
            </div>
            <p className="text-[#334155] text-sm md:text-base leading-relaxed font-body">
              ePathshala Online CBSE School is built on a foundation of trust and proven results. Our technology-enabled infrastructure and experienced faculty ensure that every student receives the individual attention they deserve.
            </p>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#00A8A8] mt-3">
              Recognized Online CBSE Education
            </p>
          </MotionReveal>
        </div>
      </div>

      {/* Vision & Mission — Geometric Visual Storytelling */}
      <div className="space-y-12 pt-10 border-t border-gray-200/80">
        {/* Centered Section Intro */}
        <div className="text-center max-w-2xl mx-auto">
          <MotionReveal direction="up" distance={14}>
            <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
              OUR PURPOSE
            </span>
            <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
              OUR <span className="text-[#1E5AA8]">VISION &amp; MISSION</span>
            </h2>
            <p className="text-sm md:text-base text-[#5F6675] mt-3">
              Guiding every learner towards knowledge, confidence, and a brighter future.
            </p>
            <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
          </MotionReveal>
        </div>

        {/* 01 — VISION: Orbital Sphere & Future Possibilities */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex justify-center">
            <MotionReveal direction="up" distance={20}>
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center">
                <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="visionSphere" cx="38%" cy="35%" r="65%">
                      <stop offset="0%" stopColor="#38BDF8" />
                      <stop offset="55%" stopColor="#1E5AA8" />
                      <stop offset="100%" stopColor="#0B3C5D" />
                    </radialGradient>
                  </defs>
                  <g className="origin-center animate-spin-slow" style={{ animationDuration: "18s" }}>
                    <ellipse cx="120" cy="120" rx="96" ry="38" transform="rotate(-22 120 120)" fill="none" stroke="#00A8A8" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.75" />
                    <circle cx="204" cy="86" r="5" fill="#FFC107" />
                    <circle cx="36" cy="154" r="4" fill="#00A8A8" />
                  </g>
                  <g className="origin-center animate-spin-slow" style={{ animationDuration: "24s", animationDirection: "reverse" }}>
                    <ellipse cx="120" cy="120" rx="88" ry="32" transform="rotate(28 120 120)" fill="none" stroke="#1E5AA8" strokeWidth="1.2" opacity="0.45" />
                    <circle cx="192" cy="160" r="4" fill="#1E5AA8" />
                  </g>
                  <circle cx="120" cy="120" r="46" fill="url(#visionSphere)" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Compass className="w-9 h-9 text-white/95" aria-hidden="true" />
                </div>
                <span className="absolute -top-2 right-2 text-[10px] font-bold uppercase tracking-wider bg-white text-[#0B3C5D] px-2.5 py-0.5 rounded-full shadow-sm border border-gray-100">
                  Explore
                </span>
                <span className="absolute bottom-3 -left-2 text-[10px] font-bold uppercase tracking-wider bg-white text-[#1E5AA8] px-2.5 py-0.5 rounded-full shadow-sm border border-gray-100">
                  Discover
                </span>
                <span className="absolute bottom-2 right-0 text-[10px] font-bold uppercase tracking-wider bg-[#FFC107] text-[#0B3C5D] px-2.5 py-0.5 rounded-full shadow-sm">
                  Grow
                </span>
              </div>
            </MotionReveal>
          </div>

          <div className="lg:col-span-7 space-y-3 text-center">
            <MotionReveal direction="up" distance={16}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                01 — OUR VISION
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.025em] text-[#0B3C5D] font-heading mt-2">
                <TextRevealWords text="Future" delayStepMs={60} />{" "}
                <span className="text-[#1E5AA8]">
                  <TextRevealWords text="Possibilities" delayStepMs={65} />
                </span>
              </h3>
              <p className="text-base sm:text-lg font-semibold text-[#0B3C5D] leading-relaxed font-body max-w-xl mx-auto mt-3">
                To provide high-quality CBSE education that is accessible, inclusive, and tailored to every child&apos;s potential.
              </p>
              <p className="text-sm text-[#475569] leading-relaxed font-body max-w-xl mx-auto mt-2">
                Creating an accessible learning environment where every child can discover their strengths, develop curiosity, and achieve their full potential.
              </p>
            </MotionReveal>
          </div>
        </div>

        {/* 02 — MISSION: Layered Architectural Foundation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 lg:order-1 order-2 space-y-3 text-center">
            <MotionReveal direction="up" distance={16}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#1E5AA8]">
                02 — OUR MISSION
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.025em] text-[#0B3C5D] font-heading mt-2">
                <TextRevealWords text="Building the" delayStepMs={60} />{" "}
                <span className="text-[#1E5AA8]">
                  <TextRevealWords text="Foundation" delayStepMs={65} />
                </span>
              </h3>
              <p className="text-base sm:text-lg font-semibold text-[#0B3C5D] leading-relaxed font-body max-w-xl mx-auto mt-3">
                To empower students through structured academic support, skill development, and personal mentoring for future readiness.
              </p>
              <p className="text-sm text-[#475569] leading-relaxed font-body max-w-xl mx-auto mt-2">
                Empowering students through structured learning, dedicated guidance, and technology-enabled educational experiences that support their overall development.
              </p>
            </MotionReveal>
          </div>

          <div className="lg:col-span-5 lg:order-2 order-1 flex justify-center">
            <MotionReveal direction="up" distance={20} delay={120}>
              <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center">
                <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="missionGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#1E5AA8" />
                      <stop offset="100%" stopColor="#0B3C5D" />
                    </linearGradient>
                    <linearGradient id="missionGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#20C997" />
                      <stop offset="100%" stopColor="#00A8A8" />
                    </linearGradient>
                  </defs>
                  <polygon points="120,34 210,196 30,196" fill="url(#missionGrad1)" opacity="0.14" />
                  <polygon points="120,56 192,196 48,196" fill="url(#missionGrad1)" opacity="0.88" />
                  <polygon points="120,92 168,196 72,196" fill="url(#missionGrad2)" opacity="0.92" />
                  <polygon points="120,132 146,196 94,196" fill="#FFFFFF" opacity="0.22" />
                  <circle cx="120" cy="34" r="6" fill="#FFC107" />
                  <line x1="30" y1="196" x2="210" y2="196" stroke="#0B3C5D" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
                <div className="absolute bottom-9 flex items-center justify-center pointer-events-none">
                  <BookOpen className="w-7 h-7 text-white/95" aria-hidden="true" />
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>

        {/* What We Believe In — 3-Column Learning Values Strip */}
        <div className="pt-8 border-t border-gray-200/80">
          <p className="text-center text-xs font-bold tracking-[0.2em] uppercase text-[#00A8A8] mb-6">
            What We Believe In
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200/80">
            {[
              {
                icon: <Globe className="w-5 h-5 text-[#1E5AA8]" />,
                title: "Accessible Learning",
                desc: "Making quality education more accessible to learners.",
              },
              {
                icon: <TrendingUp className="w-5 h-5 text-[#00A8A8]" />,
                title: "Individual Growth",
                desc: "Encouraging every student to develop their unique potential.",
              },
              {
                icon: <Sparkles className="w-5 h-5 text-[#FF7A18]" />,
                title: "Continuous Discovery",
                desc: "Building curiosity, creativity, and a love for learning.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group px-6 py-4 flex items-start gap-4 hover:bg-[#F8FAFC] transition-colors rounded-xl"
              >
                <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-base text-[#0B3C5D]">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5F6675] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
