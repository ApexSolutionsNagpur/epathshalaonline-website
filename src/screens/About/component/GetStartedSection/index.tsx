"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Users, Sparkles } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

export default function GetStartedSectionScreen() {
  return (
    <section className="relative py-10 md:py-12 border-t border-gray-100 bg-white overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Side — Content */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <MotionReveal direction="up" distance={14}>
              <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                GET STARTED
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl leading-tight mt-1.5">
                Start Your Journey to{" "}
                <span className="text-[#1E5AA8]">Greatness Together</span>
              </h2>
              <p className="text-sm text-[#475569] leading-relaxed font-body mt-2.5 max-w-xl mx-auto lg:mx-0">
                A holistic learning journey that nurtures knowledge, skills, confidence, and character — for a brighter tomorrow.
              </p>

              {/* Prominent Yellow Get Started Button */}
              <div className="mt-5 flex justify-center lg:justify-start">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B3C5D] focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  <span>Get Started</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              {/* Three Compact Feature Highlights */}
              <div className="mt-5 pt-4 border-t border-gray-100 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0">
                <div className="group flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                  <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1E5AA8] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <BookOpen className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-[#0B3C5D]">
                    Quality Education
                  </span>
                </div>
                <div className="group flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                  <span className="w-8 h-8 rounded-lg bg-[#F0FDFA] text-[#00A8A8] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Users className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-[#0B3C5D]">
                    Expert Mentors
                  </span>
                </div>
                <div className="group flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                  <span className="w-8 h-8 rounded-lg bg-[#FEFCE8] text-[#0B3C5D] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                    <Sparkles className="w-4 h-4 text-[#FFC107]" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-bold text-[#0B3C5D]">
                    Holistic Growth
                  </span>
                </div>
              </div>
            </MotionReveal>
          </div>

          {/* Right Side — Compact Organic Visual */}
          <div className="lg:col-span-5">
            <MotionReveal direction="up" distance={18} delay={100}>
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Layered Brand Curve */}
                <div
                  className="absolute -inset-2 rounded-[36px_14px_36px_14px] border-2 border-[#00A8A8]/25 rotate-1 pointer-events-none"
                  aria-hidden="true"
                />

                {/* Compact Image Container */}
                <div className="relative h-[220px] sm:h-[260px] w-full rounded-[32px_12px_32px_12px] overflow-hidden shadow-md border-2 border-white">
                  <Image
                    src="/images/heroimages.webp"
                    alt="Indian school students learning together around a laptop"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[center_20%]"
                  />
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
