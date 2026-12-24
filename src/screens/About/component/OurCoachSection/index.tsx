"use client";

import TeamSection from "./component/TeamSection";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

export default function OurCoachSection() {
  return (
    <section className="py-12 md:py-16 border-t border-gray-100 overflow-x-clip">

      {/* Centered Section Header */}
      <div className="text-center max-w-2xl mx-auto px-4 mb-12">
        <MotionReveal direction="up" distance={14}>
          <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
            OUR COACH
          </span>
          <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
            Meet the <span className="text-[#1E5AA8]">Brilliant Minds</span> Behind the Team
          </h2>
          <p className="text-sm md:text-base text-[#5F6675] mt-3 leading-relaxed">
            Dedicated mentors and coaches guiding students with structured support, encouragement, and care.
          </p>
          <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
        </MotionReveal>
      </div>

      <TeamSection />
    </section>
  );
}
