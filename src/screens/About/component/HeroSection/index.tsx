"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";

export default function HeroSection() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
  }, []);

  return (
    <section className="relative w-full min-h-[420px] sm:min-h-[480px] md:min-h-[540px] bg-white overflow-hidden flex items-center py-16 md:py-24 px-6 md:px-14">
      {/* Full-Width Original School Background Image (No Blue Overlay) */}
      <div
        className={`absolute inset-0 transition-transform duration-1000 ease-out ${
          loaded ? "scale-100" : "scale-[1.08]"
        }`}
      >
        <Image
          src="/images/Modern ePathshala School Campus.png"
          alt="Modern ePathshala School Campus"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
      </div>

      {/* Hero Text Content on Clean Light Left Side */}
      <div className="relative z-10 max-w-7xl mx-auto w-full">
        <div className="max-w-2xl space-y-5 text-left">
          <MotionReveal direction="up" distance={14} duration={550}>
            <span className="inline-block text-xs md:text-sm font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
              ABOUT ePATHSHALA
            </span>
          </MotionReveal>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-[#0B3C5D] font-heading tracking-tight leading-[1.1]">
            <TextRevealWords text="Shaping Bright Futures" delayStepMs={55} />{" "}
            <span className="text-[#1E5AA8]">
              <TextRevealWords text="Through Meaningful Learning" delayStepMs={65} />
            </span>
          </h1>

          <MotionReveal direction="up" distance={16} delay={260} duration={650}>
            <p className="text-sm sm:text-base md:text-lg text-[#334155] max-w-xl leading-relaxed font-body font-medium">
              Discover an educational ecosystem that brings students, educators and technology together to create engaging and meaningful learning experiences.
            </p>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
