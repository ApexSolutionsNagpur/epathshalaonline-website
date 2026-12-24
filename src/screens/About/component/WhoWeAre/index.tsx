"use client";

import React, { useState } from "react";
import { Compass, BookOpen, GraduationCap } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

export default function WhoWeAreSection() {
  const [activeCard, setActiveCard] = useState<"story" | "vision" | "mission" | null>(null);

  const toggleCard = (card: "story" | "vision" | "mission") => {
    setActiveCard((prev) => (prev === card ? null : card));
  };

  const handleKeyDown = (e: React.KeyboardEvent, card: "story" | "vision" | "mission") => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleCard(card);
    }
  };

  const isStoryOpen = activeCard === "story";
  const isVisionOpen = activeCard === "vision";
  const isMissionOpen = activeCard === "mission";

  return (
    <section id="our-story" className="py-12 md:py-16 overflow-x-clip">
      {/* Single Main Centered Heading */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <MotionReveal direction="up" distance={14}>
          <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
            ABOUT ePATHSHALA
          </span>
          <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
            OUR STORY, <span className="text-[#1E5AA8]">VISION &amp; MISSION</span>
          </h2>
          <p className="text-sm md:text-base text-[#5F6675] mt-3">
            Building a foundation for learning, growth, and a brighter future.
          </p>
          <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
        </MotionReveal>
      </div>

      {/* Three Equal-Width Cards: Our Story | Our Vision | Our Mission */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7 max-w-6xl mx-auto items-stretch">
        {/* 01 — OUR STORY CARD */}
        <MotionReveal direction="up" distance={20} delay={0} className="h-full md:col-span-2 lg:col-span-1">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={isStoryOpen}
            onClick={() => toggleCard("story")}
            onKeyDown={(e) => handleKeyDown(e, "story")}
            className={`group relative h-full flex flex-col justify-between rounded-3xl overflow-hidden border p-6 transition-all duration-500 ease-out cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2 motion-reduce:transition-none bg-gradient-to-br from-[#F4FAF9] via-[#F8FAFC] to-[#EFF5FC] ${
              isStoryOpen
                ? "-translate-y-1.5 border-[#1E5AA8] shadow-xl"
                : "border-[#DCE8F5] hover:-translate-y-1.5 hover:border-[#1E5AA8] shadow-sm hover:shadow-xl"
            }`}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FFC107] via-[#00A8A8] to-[#1E5AA8] z-20" />

            {/* Subtle Architectural Grid Background */}
            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity duration-500"
              aria-hidden="true"
            >
              <defs>
                <pattern id="storyGridCard" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#1E5AA8" strokeWidth="0.6" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#storyGridCard)" />
            </svg>

            {/* Top Row */}
            <div className="relative z-10 flex items-center">
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                OUR STORY
              </span>
            </div>

            {/* Centered Educational Journey Illustration */}
            <div className="relative z-10 flex items-center justify-center my-4">
              <div
                className={`relative w-36 h-36 flex items-center justify-center transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                  isStoryOpen ? "scale-105" : "group-hover:scale-105"
                }`}
              >
                <div
                  className="absolute w-28 h-28 rounded-full bg-[#00A8A8]/20 blur-xl group-hover:bg-[#00A8A8]/30 group-hover:scale-125 transition-all duration-500"
                  aria-hidden="true"
                />
                <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
                  <path
                    d="M 28 152 Q 95 140 168 48"
                    fill="none"
                    stroke="#00A8A8"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                  />
                  <circle cx="34" cy="150" r="6" fill="#1E5AA8" />
                  <circle cx="102" cy="116" r="6" fill="#00A8A8" />
                  <circle cx="166" cy="50" r="7" fill="#FFC107" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-13 h-13 rounded-2xl bg-[#0B3C5D] border-2 border-[#FFC107] flex items-center justify-center text-[#FFC107] shadow-[0_0_20px_rgba(255,193,7,0.3)] group-hover:shadow-[0_0_28px_rgba(255,193,7,0.5)] transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transition-none">
                    <GraduationCap className="w-6 h-6" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="relative z-10">
              <h3 className="text-xl font-extrabold uppercase tracking-[-0.025em] font-heading text-[#0B3C5D]">
                20+ YEARS OF <span className="text-[#1E5AA8]">EXCELLENCE</span>
              </h3>
              <p className="text-sm text-[#334155] leading-relaxed font-body mt-2">
                ePathshala Online CBSE School builds learning on trust, proven results and technology-enabled education, supported by experienced faculty and individual student attention.
              </p>
              <div
                className={`overflow-hidden transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isStoryOpen
                    ? "max-h-40 opacity-100 mt-3"
                    : "max-h-40 opacity-100 mt-3 md:max-h-0 md:opacity-0 md:mt-0 md:group-hover:max-h-40 md:group-hover:opacity-100 md:group-hover:mt-3"
                }`}
              >
                <div className="flex flex-wrap gap-2">
                  {["Trust", "Legacy", "Results"].map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] font-bold uppercase tracking-wider bg-[#0B3C5D] text-[#FFC107] px-3 py-0.5 rounded-full"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* 02 — VISION CARD */}
        <MotionReveal direction="up" distance={20} delay={100} className="h-full">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={isVisionOpen}
            onClick={() => toggleCard("vision")}
            onKeyDown={(e) => handleKeyDown(e, "vision")}
            className={`group relative h-full flex flex-col justify-between rounded-3xl overflow-hidden border p-6 transition-all duration-500 ease-out cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2 motion-reduce:transition-none bg-gradient-to-br from-[#F4F9FF] via-[#F8FCFF] to-[#EEF8F8] ${
              isVisionOpen
                ? "-translate-y-1.5 border-[#00A8A8] shadow-xl"
                : "border-[#DCE8F5] hover:-translate-y-1.5 hover:border-[#00A8A8] shadow-sm hover:shadow-xl"
            }`}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#00A8A8] to-[#1E5AA8] z-20" />

            {/* Subtle Orbital & Grid Background Pattern */}
            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-15 group-hover:opacity-25 transition-opacity duration-500"
              aria-hidden="true"
            >
              <defs>
                <pattern id="visionGridCard" width="32" height="32" patternUnits="userSpaceOnUse">
                  <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#1E5AA8" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#visionGridCard)" />
              <circle cx="200" cy="170" r="140" fill="none" stroke="#00A8A8" strokeWidth="0.9" strokeDasharray="4 6" />
              <circle cx="72" cy="78" r="2.5" fill="#FFC107" />
              <circle cx="332" cy="108" r="2" fill="#00A8A8" />
            </svg>

            {/* Top Row */}
            <div className="relative z-10 flex items-center">
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                01 — OUR VISION
              </span>
            </div>

            {/* Centered Orbital Illustration */}
            <div className="relative z-10 flex items-center justify-center my-4">
              <div
                className="absolute w-28 h-28 rounded-full bg-[#38BDF8]/20 blur-xl group-hover:bg-[#38BDF8]/30 group-hover:scale-125 transition-all duration-500"
                aria-hidden="true"
              />
              <div
                className={`relative w-36 h-36 flex items-center justify-center transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                  isVisionOpen ? "scale-105 rotate-3" : "group-hover:scale-105 group-hover:rotate-3"
                }`}
              >
                <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <radialGradient id="visionGlobe" cx="35%" cy="32%" r="68%">
                      <stop offset="0%" stopColor="#7DD3FC" />
                      <stop offset="45%" stopColor="#1E5AA8" />
                      <stop offset="100%" stopColor="#0B3C5D" />
                    </radialGradient>
                  </defs>
                  <g className="origin-center animate-spin-slow motion-reduce:animate-none" style={{ animationDuration: "22s" }}>
                    <ellipse cx="120" cy="120" rx="102" ry="40" transform="rotate(-22 120 120)" fill="none" stroke="#00A8A8" strokeWidth="1.6" strokeDasharray="5 5" opacity="0.8" />
                    <circle cx="208" cy="82" r="5.5" fill="#FFC107" />
                    <circle cx="32" cy="158" r="4.5" fill="#00A8A8" />
                  </g>
                  <g className="origin-center animate-spin-slow motion-reduce:animate-none" style={{ animationDuration: "28s", animationDirection: "reverse" }}>
                    <ellipse cx="120" cy="120" rx="92" ry="34" transform="rotate(28 120 120)" fill="none" stroke="#1E5AA8" strokeWidth="1.4" opacity="0.55" />
                    <circle cx="195" cy="162" r="4.5" fill="#1E5AA8" />
                  </g>
                  <circle cx="120" cy="120" r="48" fill="url(#visionGlobe)" />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <Compass className="w-7 h-7 text-white/95" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="relative z-10">
              <h3 className="text-xl font-extrabold uppercase tracking-[-0.025em] font-heading text-[#0B3C5D]">
                FUTURE <span className="text-[#1E5AA8]">POSSIBILITIES</span>
              </h3>
              <p className="text-sm leading-relaxed font-body mt-2 text-[#334155]">
                To provide high-quality CBSE education that is accessible, inclusive, and tailored to every child&apos;s potential.
              </p>
              <div
                className={`overflow-hidden transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isVisionOpen
                    ? "max-h-40 opacity-100 mt-3"
                    : "max-h-40 opacity-100 mt-3 md:max-h-0 md:opacity-0 md:mt-0 md:group-hover:max-h-40 md:group-hover:opacity-100 md:group-hover:mt-3"
                }`}
              >
                <div className="flex flex-wrap gap-2">
                  {["Explore", "Discover", "Grow"].map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] font-bold uppercase tracking-wider bg-[#0B3C5D] text-[#FFC107] px-3 py-0.5 rounded-full"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>

        {/* 03 — MISSION CARD */}
        <MotionReveal direction="up" distance={20} delay={200} className="h-full">
          <div
            role="button"
            tabIndex={0}
            aria-expanded={isMissionOpen}
            onClick={() => toggleCard("mission")}
            onKeyDown={(e) => handleKeyDown(e, "mission")}
            className={`group relative h-full flex flex-col justify-between rounded-3xl overflow-hidden border p-6 transition-all duration-500 ease-out cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2 motion-reduce:transition-none bg-gradient-to-br from-[#F4FAF9] via-[#F8FAFC] to-[#EFF5FC] ${
              isMissionOpen
                ? "-translate-y-1.5 border-[#1E5AA8] shadow-xl"
                : "border-[#DCE8F5] hover:-translate-y-1.5 hover:border-[#1E5AA8] shadow-sm hover:shadow-xl"
            }`}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1E5AA8] to-[#0B3C5D] z-20" />

            {/* Subtle Architectural Grid & Accent Lines Background */}
            <svg
              viewBox="0 0 400 400"
              className="absolute inset-0 w-full h-full pointer-events-none opacity-15 group-hover:opacity-25 transition-opacity duration-500"
              aria-hidden="true"
            >
              <defs>
                <pattern id="missionGridCard" width="28" height="28" patternUnits="userSpaceOnUse">
                  <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#1E5AA8" strokeWidth="0.55" />
                </pattern>
              </defs>
              <rect width="400" height="400" fill="url(#missionGridCard)" />
              <line x1="0" y1="360" x2="140" y2="220" stroke="#00A8A8" strokeWidth="0.9" opacity="0.5" />
              <circle cx="340" cy="74" r="2.5" fill="#FFC107" />
              <circle cx="64" cy="310" r="2" fill="#00A8A8" />
            </svg>

            {/* Top Row */}
            <div className="relative z-10 flex items-center">
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                02 — OUR MISSION
              </span>
            </div>

            {/* Centered Staircase & Book Illustration */}
            <div className="relative z-10 flex items-center justify-center my-4">
              <div
                className="absolute w-28 h-28 rounded-full bg-[#00A8A8]/15 blur-xl group-hover:bg-[#00A8A8]/25 group-hover:scale-125 transition-all duration-500"
                aria-hidden="true"
              />
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg viewBox="0 0 240 240" className="w-full h-full" aria-hidden="true">
                  <defs>
                    <linearGradient id="stepGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#0B3C5D" />
                      <stop offset="100%" stopColor="#1E5AA8" />
                    </linearGradient>
                    <linearGradient id="stepGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#1E5AA8" />
                      <stop offset="100%" stopColor="#00A8A8" />
                    </linearGradient>
                  </defs>
                  <rect x="34" y="174" width="172" height="20" rx="6" fill="url(#stepGrad1)" />
                  <rect x="54" y="148" width="132" height="20" rx="6" fill="url(#stepGrad2)" />
                  <rect x="76" y="122" width="88" height="20" rx="6" fill="#00A8A8" />
                  <circle cx="120" cy="30" r="5.5" fill="#FFC107" />
                </svg>
                <div className="absolute top-10 w-13 h-13 rounded-2xl bg-[#0B3C5D] border-2 border-[#FFC107] flex items-center justify-center shadow-[0_0_20px_rgba(255,193,7,0.3)] group-hover:shadow-[0_0_28px_rgba(255,193,7,0.5)] transition-all duration-500 group-hover:-translate-y-1 group-hover:scale-105 motion-reduce:transition-none">
                  <BookOpen className="w-6 h-6 text-[#FFC107]" aria-hidden="true" />
                </div>
              </div>
            </div>

            {/* Content Area */}
            <div className="relative z-10">
              <h3 className="text-xl font-extrabold uppercase tracking-[-0.025em] font-heading text-[#0B3C5D]">
                BUILDING THE <span className="text-[#1E5AA8]">FOUNDATION</span>
              </h3>
              <p className="text-sm leading-relaxed font-body mt-2 text-[#334155]">
                To empower students through structured academic support, skill development, and personal mentoring for future readiness.
              </p>
              <div
                className={`overflow-hidden transition-all duration-500 ease-out motion-reduce:transition-none ${
                  isMissionOpen
                    ? "max-h-40 opacity-100 mt-3"
                    : "max-h-40 opacity-100 mt-3 md:max-h-0 md:opacity-0 md:mt-0 md:group-hover:max-h-40 md:group-hover:opacity-100 md:group-hover:mt-3"
                }`}
              >
                <div className="flex flex-wrap gap-2">
                  {["Learn", "Develop", "Achieve"].map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] font-bold uppercase tracking-wider bg-[#1E5AA8] text-[#FFC107] px-3 py-0.5 rounded-full"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
