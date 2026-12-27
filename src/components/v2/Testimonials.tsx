"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";

const REVIEWS = [
  {
    name: "Neha Sharma",
    role: "Parent",
    content:
      "ePathshala has transformed the way my child learns. The teachers are supportive and their approach to concepts is excellent.",
    avatar: "/images/story/expert-teacher.jpg",
  },
  {
    name: "Arjun Verma",
    role: "Student, Grade 10",
    content:
      "The regular feedback and live classes keep me motivated. I feel more confident and focused on my goals.",
    avatar: "/images/story/school-students.jpg",
  },
  {
    name: "Priya Singh",
    role: "Student, Grade 12",
    content:
      "The JEE foundation course here is amazing. The faculty breaks down complex problems into very simple steps.",
    avatar: "/images/story/student-collaboration.jpg",
  },
];

// 3x cloned track for seamless infinite horizontal sliding in both directions
const TRACK_ITEMS = [...REVIEWS, ...REVIEWS, ...REVIEWS];

const Testimonials = () => {
  const [trackIndex, setTrackIndex] = useState(REVIEWS.length);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const activeDot = ((trackIndex % REVIEWS.length) + REVIEWS.length) % REVIEWS.length;

  const handlePrev = () => {
    setIsTransitioning(true);
    setTrackIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    setIsTransitioning(true);
    setTrackIndex((prev) => prev + 1);
  };

  const handleTransitionEnd = () => {
    if (trackIndex >= REVIEWS.length * 2) {
      setIsTransitioning(false);
      setTrackIndex((prev) => prev - REVIEWS.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsTransitioning(true));
      });
    } else if (trackIndex < REVIEWS.length) {
      setIsTransitioning(false);
      setTrackIndex((prev) => prev + REVIEWS.length);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setIsTransitioning(true));
      });
    }
  };

  // Automatic 4-second sliding; resets on manual navigation and pauses on hover
  useEffect(() => {
    if (isHovered) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTrackIndex((prev) => prev + 1);
    }, 4000);

    return () => clearInterval(timer);
  }, [trackIndex, isHovered]);

  return (
    <section className="py-12 md:py-16 px-4 md:px-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <MotionReveal direction="up" distance={16}>
          <div className="text-center mb-12 px-2">
            <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl break-words">
              <TextRevealWords text="VOICES OF OUR PROUD" delayStepMs={65} />{" "}
              <span className="text-[#1E5AA8]">
                <TextRevealWords text="STUDENTS & PARENTS" delayStepMs={75} />
              </span>
            </h2>
            <MotionReveal direction="none" delay={360} duration={600}>
              <div className="w-24 h-1 bg-[#FFC107] mx-auto mt-5 rounded-full" />
            </MotionReveal>
          </div>
        </MotionReveal>

        {/* Carousel Container (Pause on Hover) */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Left Previous Button */}
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-200 bg-white text-[#0B3C5D] hover:bg-[#1E5AA8] hover:text-white hover:border-[#1E5AA8] hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Sliding Track Viewport */}
            <div className="flex-1 overflow-hidden py-4 [--slide-pct:100%] md:[--slide-pct:50%] lg:[--slide-pct:33.333333%]">
              <div
                onTransitionEnd={handleTransitionEnd}
                className="flex items-stretch"
                style={{
                  transform: `translate3d(calc(-1 * ${trackIndex} * var(--slide-pct)), 0, 0)`,
                  transition: isTransitioning
                    ? "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)"
                    : "none",
                }}
              >
                {TRACK_ITEMS.map((review, idx) => {
                  const isCenter = idx === trackIndex + 1;
                  return (
                  <div
                    key={`${review.name}-${idx}`}
                    className="w-full md:w-1/2 lg:w-1/3 shrink-0 px-2.5"
                  >
                    <div
                      className={`group relative h-full rounded-2xl p-5 border flex flex-col justify-between ${
                        isTransitioning
                          ? "transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                          : "transition-none"
                      } ${
                        isCenter
                          ? "bg-white border-[#1E5AA8]/55 shadow-xl lg:scale-[1.04] lg:-translate-y-1 z-10"
                          : "bg-[#F8FAFC] border-gray-200/80 shadow-sm hover:shadow-md hover:border-[#1E5AA8]/35"
                      }`}
                    >
                      <div>
                        {/* 5-Star Rating */}
                        <div
                          className="flex items-center gap-1 mb-3 text-[#FFC107]"
                          aria-label="5 out of 5 stars"
                        >
                          {[...Array(5)].map((_, sIdx) => (
                            <Star key={sIdx} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                          ))}
                        </div>

                        {/* Quote */}
                        <p className="text-[#334155] text-sm leading-relaxed font-body mb-4">
                          “{review.content}”
                        </p>
                      </div>

                      {/* Author */}
                      <div className="flex items-center gap-3 pt-3 border-t border-gray-200/70">
                        <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 ring-2 ring-[#1E5AA8]/20">
                          <Image
                            src={review.avatar}
                            alt={review.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-heading font-bold text-sm text-[#0B3C5D]">
                            {review.name}
                          </h3>
                          <p className="text-[11px] font-semibold text-[#00A8A8] uppercase tracking-wide">
                            {review.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* Right Next Button */}
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-200 bg-white text-[#0B3C5D] hover:bg-[#1E5AA8] hover:text-white hover:border-[#1E5AA8] hover:scale-105 transition-all duration-300 flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Centered Progress Dots Below */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {REVIEWS.map((r, idx) => (
              <button
                key={r.name}
                type="button"
                aria-label={`Show testimonial ${idx + 1}`}
                onClick={() => {
                  setIsTransitioning(true);
                  setTrackIndex(REVIEWS.length + idx);
                }}
                className={`h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                  activeDot === idx ? "w-7 bg-[#1E5AA8]" : "w-2.5 bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
