"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Cpu, Palette, Music, Trophy } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

interface ProgramItem {
  number: string;
  category: string;
  title: string;
  desc: string;
  image: string;
  objectPosition: string;
  href: string;
  icon: React.ReactNode;
  cornerColor: string;
}

const PROGRAMS: ProgramItem[] = [
  {
    number: "01",
    category: "STEM & AI",
    title: "AIRoboticsShala",
    desc: "AI, Coding, and Robotics through hands-on STEM projects.",
    image: "/images/ai_robotics.webp",
    objectPosition: "object-[center_20%]",
    href: "/airoboticsshala",
    icon: <Cpu className="w-3.5 h-3.5 text-[#1E5AA8]" aria-hidden="true" />,
    cornerColor: "#00A8A8",
  },
  {
    number: "02",
    category: "CREATIVE ARTS",
    title: "ArtShala",
    desc: "Visual arts, sketching, painting, and creative expression.",
    image: "/images/art_shala.webp",
    objectPosition: "object-[right_20%]",
    href: "/artshala",
    icon: <Palette className="w-3.5 h-3.5 text-[#0B3C5D]" aria-hidden="true" />,
    cornerColor: "#FFC107",
  },
  {
    number: "03",
    category: "PERFORMING ARTS",
    title: "DanceShala",
    desc: "Classical, Bollywood, Hip Hop, and contemporary movement.",
    image: "/images/dance_shala.webp",
    objectPosition: "object-[right_15%]",
    href: "/danceshala",
    icon: <Music className="w-3.5 h-3.5 text-[#1E5AA8]" aria-hidden="true" />,
    cornerColor: "#9333EA",
  },
  {
    number: "04",
    category: "ATHLETICS & FITNESS",
    title: "SportsShala",
    desc: "Structured online sports coaching, fitness, and athletics.",
    image: "/images/sport_shala.webp",
    objectPosition: "object-[right_25%]",
    href: "/sportsshala",
    icon: <Trophy className="w-3.5 h-3.5 text-[#0B3C5D]" aria-hidden="true" />,
    cornerColor: "#00A8A8",
  },
];

function ProgramCard({
  prog,
  className = "",
  sizes,
  featured = false,
}: {
  prog: ProgramItem;
  className?: string;
  sizes: string;
  featured?: boolean;
}) {
  return (
    <Link
      href={prog.href}
      className={`group relative block rounded-3xl p-1.5 bg-white border border-[#DCE8F5] hover:border-[#1E5AA8] shadow-md hover:shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2 motion-reduce:transition-none motion-reduce:transform-none ${className}`}
    >
      {/* Inner Image Card */}
      <div className="relative w-full h-full rounded-[20px] overflow-hidden bg-[#0B3C5D] flex flex-col justify-between">
        {/* Background Image */}
        <Image
          src={prog.image}
          alt={prog.title}
          fill
          sizes={sizes}
          className={`object-cover ${prog.objectPosition} transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:transform-none`}
        />

        {/* Light Sweep Effect on Hover */}
        <div
          className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none z-10 motion-reduce:hidden"
          aria-hidden="true"
        />

        {/* Readability Gradient Overlay */}
        <div
          className={`absolute inset-0 transition-opacity duration-500 ${
            featured
              ? "bg-gradient-to-t from-[#0B3C5D]/95 via-[#0B3C5D]/40 to-transparent"
              : "bg-gradient-to-r from-[#0B3C5D]/95 via-[#0B3C5D]/70 to-transparent"
          }`}
          aria-hidden="true"
        />

        {/* Top-Left Category Pill */}
        <div className="relative z-10 p-4 sm:p-5">
          <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase bg-white/95 text-[#0B3C5D] px-3 py-1 rounded-full shadow-sm">
            <span className="w-5 h-5 rounded-full bg-[#EFF6FF] flex items-center justify-center">
              {prog.icon}
            </span>
            <span>
              {prog.number} — {prog.category}
            </span>
          </span>
        </div>

        {/* Bottom Content */}
        <div className="relative z-10 p-4 sm:p-6 flex items-end justify-between gap-4 mt-auto">
          <div className={featured ? "max-w-md" : "max-w-[65%] sm:max-w-[58%]"}>
            <h3
              className={`font-extrabold text-white font-heading tracking-tight ${
                featured ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
              }`}
            >
              {prog.title}
            </h3>
            <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-body mt-1.5">
              {prog.desc}
            </p>
            {featured && (
              <span className="mt-4 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFC107] border border-[#FFC107]/80 bg-[#0B3C5D]/60 px-4 py-1.5 rounded-full group-hover:bg-[#FFC107] group-hover:text-[#0B3C5D] transition-colors duration-300">
                <span>Explore Program</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
              </span>
            )}
          </div>

          {!featured && (
            <span className="w-10 h-10 shrink-0 rounded-full bg-white text-[#0B3C5D] flex items-center justify-center shadow-md transition-all duration-300 group-hover:bg-[#FFC107] group-hover:rotate-45 group-hover:translate-x-0.5">
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </span>
          )}
        </div>

        {/* Bottom-Right Curved Accent */}
        <div
          className="absolute bottom-0 right-0 w-16 h-16 rounded-tl-full opacity-80 pointer-events-none transition-transform duration-500 ease-out group-hover:scale-125"
          style={{ backgroundColor: prog.cornerColor }}
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export default function BeyondAcademicsSection() {
  const [robotics, art, dance, sports] = PROGRAMS;

  return (
    <section className="py-12 md:py-16 border-t border-gray-100 overflow-x-clip">

      {/* Centered Section Heading */}
      <div className="text-center max-w-2xl mx-auto px-4 mb-10 md:mb-12">
        <MotionReveal direction="up" distance={14}>
          <div className="inline-flex items-center gap-3">
            <span className="w-6 h-0.5 bg-[#00A8A8] rounded-full" />
            <span className="text-[#00A8A8] font-heading font-bold text-xs tracking-[0.2em] uppercase">
              HOLISTIC DEVELOPMENT
            </span>
            <span className="w-6 h-0.5 bg-[#00A8A8] rounded-full" />
          </div>
          <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
            BEYOND <span className="text-[#1E5AA8]">ACADEMICS</span>
          </h2>
          <p className="text-sm md:text-base text-[#5F6675] mt-3 leading-relaxed">
            Discover interests, develop talents, and build confidence beyond the classroom.
          </p>
          <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
        </MotionReveal>
      </div>

      {/* Asymmetric Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6 max-w-6xl mx-auto px-4 sm:px-6">
        {/* 01 — Featured Large Left Card */}
        <MotionReveal
          direction="up"
          distance={18}
          className="md:col-span-2 lg:col-span-7 lg:row-span-2"
        >
          <ProgramCard
            prog={robotics}
            featured
            className="min-h-[320px] sm:min-h-[360px] lg:h-full lg:min-h-[456px]"
            sizes="(max-width: 1024px) 100vw, 58vw"
          />
        </MotionReveal>

        {/* 02 — ArtShala Top-Right */}
        <MotionReveal
          direction="up"
          distance={18}
          delay={100}
          className="lg:col-span-5"
        >
          <ProgramCard
            prog={art}
            className="min-h-[220px] lg:min-h-[216px]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
          />
        </MotionReveal>

        {/* 03 — DanceShala Below ArtShala */}
        <MotionReveal
          direction="up"
          distance={18}
          delay={180}
          className="lg:col-span-5"
        >
          <ProgramCard
            prog={dance}
            className="min-h-[220px] lg:min-h-[216px]"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 42vw"
          />
        </MotionReveal>

        {/* 04 — SportsShala Full-Width Bottom */}
        <MotionReveal
          direction="up"
          distance={18}
          delay={240}
          className="md:col-span-2 lg:col-span-12"
        >
          <ProgramCard
            prog={sports}
            className="min-h-[220px] lg:min-h-[220px]"
            sizes="100vw"
          />
        </MotionReveal>
      </div>
    </section>
  );
}
