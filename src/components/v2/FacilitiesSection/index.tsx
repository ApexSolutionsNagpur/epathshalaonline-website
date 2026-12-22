"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";

interface Pathway {
  id: string;
  title: string;
  shortDesc: string;
  image: string;
  href: string;
  positionClass: string;
  lineCoords: { x1: number; y1: number; x2: number; y2: number };
}

const PATHWAYS: Pathway[] = [
  {
    id: "academic",
    title: "Academic Excellence",
    shortDesc: "Strong CBSE foundations, concept clarity, and structured guidance.",
    image: "/images/story/school-students.jpg",
    href: "/about",
    positionClass: "top-4 left-4 xl:left-10",
    lineCoords: { x1: 50, y1: 50, x2: 18, y2: 18 },
  },
  {
    id: "robotics",
    title: "Technology & Robotics",
    shortDesc: "Hands-on AI, coding, and STEM innovation projects.",
    image: "/images/story/robotics-stem.jpg",
    href: "/airoboticsshala",
    positionClass: "top-4 right-4 xl:right-10",
    lineCoords: { x1: 50, y1: 50, x2: 82, y2: 18 },
  },
  {
    id: "creative",
    title: "Creative Expression",
    shortDesc: "Visual arts, sketching, and imaginative expression.",
    image: "/images/story/creative-learning.jpg",
    href: "/artshala",
    positionClass: "top-1/2 -translate-y-1/2 left-0 xl:left-2",
    lineCoords: { x1: 50, y1: 50, x2: 12, y2: 50 },
  },
  {
    id: "sports",
    title: "Sports & Wellness",
    shortDesc: "Fitness, athletics, discipline, and team spirit.",
    image: "/images/story/school-sports.jpg",
    href: "/sportsshala",
    positionClass: "top-1/2 -translate-y-1/2 right-0 xl:right-2",
    lineCoords: { x1: 50, y1: 50, x2: 88, y2: 50 },
  },
  {
    id: "communication",
    title: "Communication Skills",
    shortDesc: "Spoken English, confidence, and presentation skills.",
    image: "/images/story/personalised-learning.jpg",
    href: "/about",
    positionClass: "bottom-4 left-4 xl:left-10",
    lineCoords: { x1: 50, y1: 50, x2: 18, y2: 82 },
  },
  {
    id: "leadership",
    title: "Leadership & Life Skills",
    shortDesc: "Collaboration, resilience, and real-world readiness.",
    image: "/images/story/expert-teacher.jpg",
    href: "/danceshala",
    positionClass: "bottom-4 right-4 xl:right-10",
    lineCoords: { x1: 50, y1: 50, x2: 82, y2: 82 },
  },
];

const DEFAULT_CENTER_IMAGE = "/images/story/student-collaboration.jpg";

export default function FacilitiesSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activePathway = PATHWAYS.find((p) => p.id === activeId) || null;

  return (
    <section className="py-14 md:py-20 px-4 md:px-10 lg:px-16 bg-[#F8FAFC] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <MotionReveal direction="up" distance={20}>
          <div className="text-center mb-12 md:mb-16">
            <p className="text-blue-600 uppercase tracking-widest text-sm font-semibold mb-3">
              Skill Development
            </p>
            <h2 className="text-3xl md:text-5xl font-extrabold text-[#0f172a] leading-tight">
              <span className="text-[#1E5AA8]">
                <TextRevealWords text="One School." />
              </span>{" "}
              <TextRevealWords text="Multiple Growth Pathways." delayStepMs={65} />
            </h2>
            <div className="w-24 h-1 bg-[#FFC107] mx-auto mt-6 rounded-full" />
          </div>
        </MotionReveal>

        {/* Desktop Interactive Growth Universe */}
        <div
          className="hidden lg:block relative h-[620px] xl:h-[660px] max-w-6xl mx-auto"
          onMouseLeave={() => setActiveId(null)}
        >
          {/* Connecting SVG Lines */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            {PATHWAYS.map((p) => {
              const isSelected = activeId === p.id;
              return (
                <line
                  key={p.id}
                  x1={p.lineCoords.x1}
                  y1={p.lineCoords.y1}
                  x2={p.lineCoords.x2}
                  y2={p.lineCoords.y2}
                  stroke={isSelected ? "#1E5AA8" : "#CBD5E1"}
                  strokeWidth={isSelected ? "0.45" : "0.25"}
                  strokeDasharray={isSelected ? "none" : "1.2 1.2"}
                  className="transition-all duration-500"
                />
              );
            })}
          </svg>

          {/* Central Student Visual */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
            <div className="relative w-64 h-64 xl:w-76 xl:h-76 rounded-full p-2 bg-white shadow-2xl ring-4 ring-[#1E5AA8]/15 transition-transform duration-500">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-[#0B3C5D]">
                <Image
                  src={activePathway ? activePathway.image : DEFAULT_CENTER_IMAGE}
                  alt={activePathway ? activePathway.title : "ePathshala Students"}
                  fill
                  sizes="320px"
                  className="object-cover object-center transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3C5D]/85 via-[#0B3C5D]/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-center text-white">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#FFC107]">
                    {activePathway ? "ACTIVE PATHWAY" : "HOLISTIC ECOSYSTEM"}
                  </p>
                  <p className="text-base font-extrabold font-heading leading-tight mt-1">
                    {activePathway ? activePathway.title : "ePathshala Growth"}
                  </p>
                </div>
              </div>
            </div>

            {/* Dynamic Focus Description Pill */}
            <div className="mt-4 max-w-xs text-center min-h-[3.5rem] flex items-center justify-center">
              <p className="text-xs xl:text-sm text-[#475569] font-medium leading-relaxed transition-opacity duration-300">
                {activePathway
                  ? activePathway.shortDesc
                  : "Hover any pathway around the circle to explore how ePathshala nurtures every dimension of growth."}
              </p>
            </div>
          </div>

          {/* 6 Floating Pathway Nodes */}
          {PATHWAYS.map((pathway) => {
            const isSelected = activeId === pathway.id;
            const isDimmed = activeId !== null && !isSelected;

            return (
              <Link
                key={pathway.id}
                href={pathway.href}
                onMouseEnter={() => setActiveId(pathway.id)}
                onFocus={() => setActiveId(pathway.id)}
                className={`absolute ${pathway.positionClass} z-20 flex items-center gap-3.5 p-2.5 pr-5 rounded-full bg-white shadow-lg border transition-all duration-300 ${
                  isSelected
                    ? "border-[#1E5AA8] ring-4 ring-[#1E5AA8]/15 scale-105 shadow-xl"
                    : isDimmed
                      ? "border-gray-100 opacity-45 scale-95"
                      : "border-gray-100 hover:border-[#1E5AA8]/50"
                }`}
              >
                <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0 ring-2 ring-[#FFC107]/60">
                  <Image
                    src={pathway.image}
                    alt={pathway.title}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="text-left">
                  <h3 className="text-sm font-extrabold text-[#0B3C5D] font-heading flex items-center gap-1">
                    <span>{pathway.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#1E5AA8]" />
                  </h3>
                  <p className="text-[11px] text-[#64748B] max-w-[160px] line-clamp-1">
                    {pathway.shortDesc}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Mobile & Tablet Interactive Vertical Sequence */}
        <div className="lg:hidden space-y-6">
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 mx-auto rounded-full p-1.5 bg-white shadow-xl ring-4 ring-[#1E5AA8]/15">
            <div className="relative w-full h-full rounded-full overflow-hidden">
              <Image
                src={activePathway ? activePathway.image : DEFAULT_CENTER_IMAGE}
                alt={activePathway ? activePathway.title : "ePathshala Students"}
                fill
                sizes="256px"
                className="object-cover"
              />
            </div>
          </div>

          <div className="space-y-3 max-w-xl mx-auto">
            {PATHWAYS.map((pathway) => {
              const isSelected = activeId === pathway.id;
              return (
                <div
                  key={pathway.id}
                  onClick={() => setActiveId(isSelected ? null : pathway.id)}
                  className={`p-3.5 rounded-2xl bg-white border transition-all duration-300 cursor-pointer ${
                    isSelected ? "border-[#1E5AA8] shadow-md" : "border-gray-200/80"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                        <Image src={pathway.image} alt={pathway.title} fill sizes="48px" className="object-cover" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-[#0B3C5D]">{pathway.title}</h3>
                        <p className="text-xs text-[#64748B]">{pathway.shortDesc}</p>
                      </div>
                    </div>
                    <Link
                      href={pathway.href}
                      aria-label={`Explore ${pathway.title}`}
                      className="p-2 rounded-full bg-blue-50 text-[#1E5AA8] shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
