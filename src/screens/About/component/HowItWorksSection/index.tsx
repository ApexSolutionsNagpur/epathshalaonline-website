"use client";

import React, { useEffect, useRef, useState } from "react";
import { FileCheck2, CalendarClock, MonitorPlay, TrendingUp } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

interface JourneyStage {
  step: string;
  title: string;
  shortDesc: string;
  detailDesc: string;
  accentColor: string;
  bgTint: string;
  borderTint: string;
  position: "top" | "bottom";
  icon: React.ReactNode;
  badgeText?: string;
}

const JOURNEY_STAGES: JourneyStage[] = [
  {
    step: "01",
    title: "Admission & Onboarding",
    shortDesc: "Simple online registration, grade placement, and orientation for students and parents.",
    detailDesc: "Seamless digital enrollment with dedicated counselor support to help every family feel at home from day one.",
    accentColor: "#1E5AA8",
    bgTint: "bg-[#EFF6FF]",
    borderTint: "border-[#1E5AA8]/30",
    position: "top",
    icon: <FileCheck2 className="w-7 h-7 text-[#1E5AA8]" aria-hidden="true" />,
  },
  {
    step: "02",
    title: "Structured Timetable",
    shortDesc: "Daily class schedule and assignment calendar designed for balanced academic focus.",
    detailDesc: "Predictable routines that balance core CBSE subjects, skill-building blocks, and healthy screen-time breaks.",
    accentColor: "#00A8A8",
    bgTint: "bg-[#F0FDFA]",
    borderTint: "border-[#00A8A8]/30",
    position: "bottom",
    icon: <CalendarClock className="w-7 h-7 text-[#00A8A8]" aria-hidden="true" />,
  },
  {
    step: "03",
    title: "Live & Recorded Classes",
    shortDesc: "Interactive sessions with experienced CBSE faculty plus recorded access anytime.",
    detailDesc: "Two-way live classrooms with real-time doubt clearing, paired with on-demand recordings for effortless revision.",
    accentColor: "#0B3C5D",
    bgTint: "bg-[#F1F5F9]",
    borderTint: "border-[#0B3C5D]/30",
    position: "top",
    badgeText: "LIVE",
    icon: <MonitorPlay className="w-7 h-7 text-[#0B3C5D]" aria-hidden="true" />,
  },
  {
    step: "04",
    title: "Assessments & Feedback",
    shortDesc: "Regular assessments and personalized feedback to track progress and build confidence.",
    detailDesc: "Continuous formative checks and parent-teacher insights that celebrate strengths and guide steady improvement.",
    accentColor: "#FFC107",
    bgTint: "bg-[#FEFCE8]",
    borderTint: "border-[#FFC107]/50",
    position: "bottom",
    icon: <TrendingUp className="w-7 h-7 text-[#0B3C5D]" aria-hidden="true" />,
  },
];

export default function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-12 md:py-16 border-t border-gray-100 overflow-x-clip"
    >
      {/* Centered Section Heading */}
      <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
        <MotionReveal direction="up" distance={14}>
          <span className="text-[#00A8A8] font-heading font-bold text-xs tracking-[0.2em] uppercase">
            THE LEARNING JOURNEY
          </span>
          <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
            HOW <span className="text-[#1E5AA8]">ePATHSHALA</span> WORKS
          </h2>
          <p className="text-sm md:text-base text-[#5F6675] mt-3 leading-relaxed">
            From the first step of enrollment to continuous learning and meaningful feedback, discover how every stage supports a student&apos;s academic journey.
          </p>
          <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
        </MotionReveal>
      </div>

      {/* Desktop & Tablet: Flowing Horizontal Journey */}
      <div className="hidden md:block relative max-w-6xl mx-auto pt-4 pb-6">
        {/* Flowing SVG Connecting Path */}
        <div
          className="absolute left-0 right-0 top-1/2 -translate-y-1/2 pointer-events-none px-12"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 120"
            preserveAspectRatio="none"
            className="w-full h-24 overflow-visible"
          >
            {/* Background subtle dashed track */}
            <path
              d="M 40 60 C 160 15, 220 15, 340 60 C 460 105, 540 105, 660 60 C 780 15, 840 15, 960 60"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            {/* Animated progressive journey line */}
            <path
              d="M 40 60 C 160 15, 220 15, 340 60 C 460 105, 540 105, 660 60 C 780 15, 840 15, 960 60"
              fill="none"
              stroke="url(#journeyGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              className="transition-all duration-[1400ms] ease-out motion-reduce:transition-none"
              style={{
                strokeDasharray: 1100,
                strokeDashoffset: inView ? 0 : 1100,
              }}
            />
            <defs>
              <linearGradient id="journeyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E5AA8" />
                <stop offset="35%" stopColor="#00A8A8" />
                <stop offset="70%" stopColor="#0B3C5D" />
                <stop offset="100%" stopColor="#FFC107" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* 4 Alternating Milestones */}
        <div className="grid grid-cols-4 gap-6 lg:gap-8 relative z-10">
          {JOURNEY_STAGES.map((stage, idx) => {
            const isTop = stage.position === "top";
            const isActive = activeIndex === idx;

            return (
              <MotionReveal
                key={stage.step}
                direction="up"
                distance={18}
                delay={idx * 110}
              >
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(idx)}
                  onBlur={() => setActiveIndex(null)}
                  className={`group flex flex-col items-center text-center focus:outline-none ${
                    isTop ? "pb-24 pt-2" : "pt-24 pb-2"
                  }`}
                >
                  {/* Milestone Content */}
                  <div
                    className={`flex flex-col items-center transition-transform duration-300 ease-out motion-reduce:transition-none ${
                      isActive ? "-translate-y-1" : "group-hover:-translate-y-1"
                    }`}
                  >
                    {/* Illustration Node */}
                    <div
                      className={`relative w-16 h-16 lg:w-20 lg:h-20 rounded-2xl ${stage.bgTint} border-2 ${stage.borderTint} flex items-center justify-center shadow-sm transition-all duration-300 motion-reduce:transition-none ${
                        isActive
                          ? "scale-110 shadow-lg"
                          : "group-hover:scale-110 group-hover:shadow-lg"
                      }`}
                    >
                      {stage.icon}
                      {stage.badgeText && (
                        <span className="absolute -top-2 -right-2 inline-flex items-center gap-1 bg-[#DC2626] text-white text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse motion-reduce:animate-none" />
                          {stage.badgeText}
                        </span>
                      )}
                    </div>

                    {/* Large Editorial Number */}
                    <span
                      className="font-oswald text-3xl lg:text-4xl font-bold mt-4 leading-none transition-colors duration-300"
                      style={{
                        color:
                          stage.step === "04" ? "#0B3C5D" : stage.accentColor,
                      }}
                    >
                      {stage.step}
                    </span>

                    {/* Stage Title */}
                    <h3 className="text-base lg:text-lg font-bold text-[#0B3C5D] font-heading mt-2">
                      {stage.title}
                    </h3>

                    {/* Short Description */}
                    <p className="text-xs lg:text-sm text-[#5F6675] leading-relaxed font-body mt-1.5 max-w-[230px]">
                      {stage.shortDesc}
                    </p>

                    {/* Smoothly Revealed Extra Insight on Hover / Focus */}
                    <div
                      className={`overflow-hidden transition-all duration-400 ease-out motion-reduce:transition-none ${
                        isActive
                          ? "max-h-24 opacity-100 mt-2"
                          : "max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-hover:mt-2"
                      }`}
                    >
                      <p className="text-xs font-medium text-[#1E5AA8] leading-relaxed font-body max-w-[230px]">
                        {stage.detailDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      {/* Mobile: Clean Vertical Timeline (All info visible without hover) */}
      <div className="md:hidden relative pl-8 space-y-8 max-w-md mx-auto">
        {/* Vertical Connecting Line */}
        <div
          className="absolute left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#1E5AA8] via-[#00A8A8] to-[#FFC107]"
          aria-hidden="true"
        />

        {JOURNEY_STAGES.map((stage, idx) => (
          <MotionReveal
            key={stage.step}
            direction="up"
            distance={14}
            delay={idx * 80}
          >
            <div className="relative flex items-start gap-4">
              {/* Timeline Node Dot */}
              <div
                className="absolute -left-[22px] top-4 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: stage.accentColor }}
                aria-hidden="true"
              />

              {/* Illustration Badge */}
              <div
                className={`relative w-12 h-12 shrink-0 rounded-xl ${stage.bgTint} border ${stage.borderTint} flex items-center justify-center`}
              >
                {stage.icon}
                {stage.badgeText && (
                  <span className="absolute -top-1.5 -right-1.5 bg-[#DC2626] text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full">
                    {stage.badgeText}
                  </span>
                )}
              </div>

              {/* Milestone Text */}
              <div>
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-oswald text-xl font-bold leading-none"
                    style={{
                      color:
                        stage.step === "04" ? "#0B3C5D" : stage.accentColor,
                    }}
                  >
                    {stage.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0B3C5D] font-heading">
                    {stage.title}
                  </h3>
                </div>
                <p className="text-xs text-[#5F6675] leading-relaxed font-body mt-1">
                  {stage.shortDesc}
                </p>
                <p className="text-xs text-[#1E5AA8] leading-relaxed font-body mt-1">
                  {stage.detailDesc}
                </p>
              </div>
            </div>
          </MotionReveal>
        ))}
      </div>
    </section>
  );
}
