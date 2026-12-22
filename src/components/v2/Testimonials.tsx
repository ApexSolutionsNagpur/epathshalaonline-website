"use client";

import React from "react";
import Image from "next/image";
import { Star } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { InfiniteMarquee, TextRevealWords } from "@/components/ui/InteractiveEffects";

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

const Testimonials = () => {
  return (
    <section className="py-12 md:py-16 px-4 md:px-14 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <MotionReveal direction="up" distance={16}>
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#0B3C5D] font-heading uppercase">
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

        {/* Automatic Seamless Horizontal Scrolling Carousel */}
        <InfiniteMarquee speedSeconds={28} pauseOnHover={true} className="py-2">
          {REVIEWS.map((review) => (
            <div
              key={review.name}
              className="group relative w-[300px] sm:w-[340px] md:w-[380px] shrink-0 bg-[#F8FAFC] rounded-2xl p-6 md:p-7 border border-gray-200/80 shadow-sm hover:shadow-xl hover:border-[#1E5AA8]/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Subtle Light Reflection on Hover Only */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 transition-transform duration-700 ease-out group-hover:translate-x-[300%]"
              />

              <div className="relative z-10">
                {/* 5-Star Rating */}
                <div
                  className="flex items-center gap-1 mb-4 text-[#FFC107]"
                  aria-label="5 out of 5 stars"
                >
                  {[...Array(5)].map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="w-4 h-4 fill-current transition-transform duration-300 group-hover:scale-110"
                      style={{ transitionDelay: `${sIdx * 35}ms` }}
                      aria-hidden="true"
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-[#334155] text-sm md:text-base leading-relaxed font-body mb-6">
                  “{review.content}”
                </p>
              </div>

              {/* Author */}
              <div className="relative z-10 flex items-center gap-3.5 pt-4 border-t border-gray-200/70">
                <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 ring-2 ring-[#1E5AA8]/20">
                  <Image
                    src={review.avatar}
                    alt={review.name}
                    fill
                    sizes="48px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-[#0B3C5D]">
                    {review.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#00A8A8] uppercase tracking-wide">
                    {review.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </InfiniteMarquee>
      </div>
    </section>
  );
};

export default Testimonials;
