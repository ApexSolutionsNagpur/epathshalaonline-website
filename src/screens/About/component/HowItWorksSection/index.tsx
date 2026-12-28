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
      className="py-10 md:py-14 border-t border-gray-100 overflow-x-clip"
    >
      {/* Centered Section Heading */}
      <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 px-4">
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

      {/* Desktop (lg+): Balanced 4-Column Horizontal Timeline */}
      <div className="hidden lg:block relative max-w-6xl mx-auto px-4">
        {/* Curved SVG Connecting Line — positioned strictly behind the icon markers */}
        <div
          className="absolute left-0 right-0 top-10 -translate-y-1/2 pointer-events-none px-20 z-0"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1000 60"
            preserveAspectRatio="none"
            className="w-full h-12 overflow-visible"
          >
            <path
              d="M 20 30 C 140 8, 210 8, 335 30 C 460 52, 540 52, 665 30 C 790 8, 860 8, 980 30"
              fill="none"
              stroke="#E2E8F0"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            <path
              d="M 20 30 C 140 8, 210 8, 335 30 C 460 52, 540 52, 665 30 C 790 8, 860 8, 980 30"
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

        {/* 4 Evenly Distributed Milestones */}
        <div className="grid grid-cols-4 gap-6 xl:gap-8 relative z-10">
          {JOURNEY_STAGES.map((stage, idx) => {
            const isActive = activeIndex === idx;

            return (
              <MotionReveal
                key={stage.step}
                direction="up"
                distance={18}
                delay={idx * 100}
              >
                <div
                  tabIndex={0}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(idx)}
                  onBlur={() => setActiveIndex(null)}
                  className="group min-w-0 flex flex-col items-center text-center focus:outline-none"
                >
                  {/* Illustration Node */}
                  <div
                    className={`relative w-20 h-20 rounded-2xl ${stage.bgTint} border-2 ${stage.borderTint} flex items-center justify-center shadow-sm bg-opacity-100 transition-all duration-300 motion-reduce:transition-none ${
                      isActive
                        ? "scale-105 shadow-md -translate-y-0.5"
                        : "group-hover:scale-105 group-hover:shadow-md group-hover:-translate-y-0.5"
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

                  {/* Step Number */}
                  <span
                    className="font-oswald text-3xl font-bold mt-4 leading-none"
                    style={{
                      color: stage.step === "04" ? "#0B3C5D" : stage.accentColor,
                    }}
                  >
                    {stage.step}
                  </span>

                  {/* Stage Title */}
                  <h3 className="text-base xl:text-lg font-bold text-[#0B3C5D] font-heading mt-2 leading-snug">
                    {stage.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs xl:text-sm text-[#5F6675] leading-relaxed font-body mt-1.5 max-w-[240px]">
                    {stage.shortDesc}
                  </p>

                  {/* Smoothly Revealed Extra Insight on Hover / Focus */}
                  <div
                    className={`overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none ${
                      isActive
                        ? "max-h-24 opacity-100 mt-2"
                        : "max-h-0 opacity-0 group-hover:max-h-24 group-hover:opacity-100 group-hover:mt-2"
                    }`}
                  >
                    <p className="text-xs font-medium text-[#1E5AA8] leading-relaxed font-body max-w-[240px]">
                      {stage.detailDesc}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>

      {/* Tablet (md to lg): Balanced 2-Column Timeline */}
      <div className="hidden md:grid lg:hidden grid-cols-2 gap-x-8 gap-y-10 max-w-3xl mx-auto px-6 relative">
        {JOURNEY_STAGES.map((stage, idx) => (
          <MotionReveal
            key={stage.step}
            direction="up"
            distance={16}
            delay={idx * 90}
          >
            <div className="min-w-0 flex flex-col items-center text-center relative">
              {/* Subtle horizontal connector between pairs on tablet */}
              {idx % 2 === 0 && (
                <div
                  aria-hidden="true"
                  className="absolute top-8 left-[62%] right-[-18%] h-0.5 border-t-2 border-dashed border-slate-200 z-0"
                />
              )}

              <div
                className={`relative z-10 w-16 h-16 rounded-2xl ${stage.bgTint} border-2 ${stage.borderTint} flex items-center justify-center shadow-sm`}
              >
                {stage.icon}
                {stage.badgeText && (
                  <span className="absolute -top-2 -right-2 inline-flex items-center gap-1 bg-[#DC2626] text-white text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-full shadow-sm">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse motion-reduce:animate-none" />
                    {stage.badgeText}
                  </span>
                )}
              </div>

              <span
                className="font-oswald text-2xl font-bold mt-3 leading-none"
                style={{
                  color: stage.step === "04" ? "#0B3C5D" : stage.accentColor,
                }}
              >
                {stage.step}
              </span>

              <h3 className="text-base font-bold text-[#0B3C5D] font-heading mt-1.5">
                {stage.title}
              </h3>

              <p className="text-xs text-[#5F6675] leading-relaxed font-body mt-1.5 max-w-[260px]">
                {stage.shortDesc}
              </p>

              <p className="text-xs font-medium text-[#1E5AA8] leading-relaxed font-body mt-1.5 max-w-[260px]">
                {stage.detailDesc}
              </p>
            </div>
          </MotionReveal>
        ))}
      </div>

      {/* Mobile (< md): Clean Vertical Timeline */}
      <div className="md:hidden relative pl-9 pr-4 space-y-7 max-w-md mx-auto">
        {/* Vertical Connecting Line behind markers */}
        <div
          className="absolute left-4 top-3 bottom-3 w-0.5 bg-gradient-to-b from-[#1E5AA8] via-[#00A8A8] to-[#FFC107] z-0"
          aria-hidden="true"
        />

        {JOURNEY_STAGES.map((stage, idx) => (
          <MotionReveal
            key={stage.step}
            direction="up"
            distance={14}
            delay={idx * 80}
          >
            <div className="relative flex items-start gap-3.5 min-w-0">
              {/* Timeline Node Dot */}
              <div
                className="absolute -left-[27px] top-4 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm z-10"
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
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span
                    className="font-oswald text-xl font-bold leading-none"
                    style={{
                      color: stage.step === "04" ? "#0B3C5D" : stage.accentColor,
                    }}
                  >
                    {stage.step}
                  </span>
                  <h3 className="text-base font-bold text-[#0B3C5D] font-heading leading-snug">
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
