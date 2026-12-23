"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";

interface StoryChapter {
  num: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  primaryImage: string;
  secondaryImage: string;
  alt: string;
}

const CHAPTERS: StoryChapter[] = [
  {
    num: "01",
    label: "OUR SCHOOL",
    title: "A Recognized Foundation for Modern Learning",
    description:
      "ePathshala Online CBSE School is built on a foundation of trust and proven results, offering a structured learning environment from Nursery to Grade 12.",
    highlights: ["CBSE-aligned curriculum", "Structured daily schedule", "Nationwide accessibility"],
    primaryImage: "/images/story/school-students.jpg",
    secondaryImage: "/images/recognizedschool.webp",
    alt: "Students studying in a classroom",
  },
  {
    num: "02",
    label: "EXPERT FACULTY",
    title: "Learning Led by Experienced Educators",
    description:
      "Our technology-enabled infrastructure and experienced faculty ensure that every student receives the individual attention and concept clarity they deserve.",
    highlights: ["Interactive live instruction", "Concept-first explanations", "Continuous academic feedback"],
    primaryImage: "/images/story/expert-teacher.jpg",
    secondaryImage: "/images/our_vision.webp",
    alt: "Teacher mentoring students",
  },
  {
    num: "03",
    label: "ONLINE CLASSROOMS",
    title: "Your Classroom, Anywhere",
    description:
      "Attend live interactive classes from home and revisit recorded sessions anytime, giving students the flexibility to learn at their own pace.",
    highlights: ["Live & recorded sessions", "Digital study resources", "Regular assessment tracking"],
    primaryImage: "/images/story/online-classroom.jpg",
    secondaryImage: "/images/journeyimage.webp",
    alt: "Students attending online classes",
  },
  {
    num: "04",
    label: "BEYOND ACADEMICS",
    title: "Creative Arts & Holistic Expression",
    description:
      "Education goes beyond textbooks. Through ArtShala and creative programs, learners build imagination, confidence, and expressive skills.",
    highlights: ["Visual arts & sketching", "Creative storytelling", "Guided portfolio building"],
    primaryImage: "/images/story/creative-learning.jpg",
    secondaryImage: "/images/art_shala.webp",
    alt: "Students engaged in creative art activities",
  },
  {
    num: "05",
    label: "ROBOTICS & STEM",
    title: "Future-Ready STEM & AI Skills",
    description:
      "Through AIRoboticsShala, students explore coding, artificial intelligence, and robotics with hands-on projects that build problem-solving skills.",
    highlights: ["AI & coding foundations", "Hands-on STEM projects", "Critical thinking mindset"],
    primaryImage: "/images/story/robotics-stem.jpg",
    secondaryImage: "/images/roboticshala/ai_roboticshero.webp",
    alt: "Students learning robotics and STEM",
  },
  {
    num: "06",
    label: "SPORTS & WELLNESS",
    title: "Discipline, Fitness & Team Spirit",
    description:
      "SportsShala encourages active lifestyles, resilience, and leadership through structured online coaching and fitness routines.",
    highlights: ["Guided fitness & sports", "Discipline & resilience", "Healthy daily routines"],
    primaryImage: "/images/story/school-sports.jpg",
    secondaryImage: "/images/sportsshala/sport_hero.webp",
    alt: "Students participating in sports and wellness",
  },
  {
    num: "07",
    label: "PERSONALISED LEARNING",
    title: "Every Learner Moves at Their Own Rhythm",
    description:
      "We support each child's unique talents, interests, and learning pace with dedicated mentorship and balanced academic-activity schedules.",
    highlights: ["Dedicated mentorship", "Talent & hobby balance", "Confidence building"],
    primaryImage: "/images/story/personalised-learning.jpg",
    secondaryImage: "/images/danceshala/childrendance.webp",
    alt: "Individual teacher guidance and personalised learning",
  },
  {
    num: "08",
    label: "OUR VISION",
    title: "Building Tomorrow's Thinkers",
    description:
      "To provide high-quality CBSE education that is accessible, inclusive, and tailored to every child's potential.",
    highlights: ["Inclusive online access", "Strong academic values", "Lifelong learning habits"],
    primaryImage: "/images/story/student-collaboration.jpg",
    secondaryImage: "/images/studentwinimg.webp",
    alt: "Students collaborating and celebrating achievement",
  },
];

const SuccessSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [secondImageActive, setSecondImageActive] = useState<boolean[]>(
    () => CHAPTERS.map(() => false)
  );
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const vh = window.innerHeight;
        let currentActive = 0;
        const nextSecond = CHAPTERS.map((_, idx) => {
          const el = chapterRefs.current[idx];
          if (!el) return false;
          const rect = el.getBoundingClientRect();
          if (rect.top <= vh * 0.55) {
            currentActive = idx;
          }
          // Transition from Image 1 -> Image 2 as user scrolls past the upper threshold
          return rect.top < vh * 0.3;
        });
        setActiveIndex(currentActive);
        setSecondImageActive(nextSecond);
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  const progressPercent = (activeIndex / (CHAPTERS.length - 1)) * 100;

  return (
    <section className="py-14 md:py-24 px-4 md:px-10 lg:px-16 bg-[#FAFAFA] overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        {/* Section Intro */}
        <div className="max-w-3xl mx-auto text-center mb-14 md:mb-20">
          <span className="text-[#FF7A18] font-heading font-bold text-xs md:text-sm tracking-[0.2em] uppercase">
            20+ YEARS OF EXCELLENCE
          </span>
          <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-3">
            <TextRevealWords text="LEADING CBSE ACADEMIC" delayStepMs={45} />{" "}
            <span className="text-[#1E5AA8]">
              <TextRevealWords text="SUCCESS FOR TWO DECADES" delayStepMs={55} />
            </span>
          </h2>
          <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-5 rounded-full" />
        </div>

        {/* Center-Timeline Alternating Chapters */}
        <div className="relative pl-10 lg:pl-0">
          {/* Vertical Track (Left on Mobile, Center on Desktop) */}
          <div
            aria-hidden="true"
            className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 top-4 bottom-4 w-[2px] bg-gray-200 rounded-full"
          />
          {/* Scroll-Synchronized Progress Fill */}
          <div
            aria-hidden="true"
            className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 top-4 w-[2px] bg-gradient-to-b from-[#00A8A8] to-[#FFC107] rounded-full transition-all duration-500 ease-out"
            style={{ height: `calc(${progressPercent}% - 16px)` }}
          />

          <div className="space-y-16 lg:space-y-24">
            {CHAPTERS.map((chapter, idx) => {
              const isEven = idx % 2 === 0; // 01,03,05,07: Text Left, Images Right | 02,04,06,08: Images Left, Text Right
              const isActive = activeIndex === idx;
              const isCompleted = idx <= activeIndex;

              return (
                <div
                  key={chapter.num}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  className="relative grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center"
                >
                  {/* Timeline Node Marker */}
                  <div
                    className={`absolute -left-10 lg:left-1/2 lg:-translate-x-1/2 top-2 lg:top-1/2 lg:-translate-y-1/2 z-20 w-8 h-8 rounded-full flex items-center justify-center font-oswald text-xs font-bold transition-all duration-300 ${
                      isActive
                        ? "bg-[#0B3C5D] text-[#FFC107] ring-4 ring-[#00A8A8]/25 scale-110"
                        : isCompleted
                          ? "bg-[#00A8A8] text-white"
                          : "bg-white border-2 border-gray-300 text-gray-400"
                    }`}
                  >
                    {chapter.num}
                  </div>

                  {/* Text Column */}
                  <div
                    className={`space-y-4 ${
                      isEven ? "lg:order-1 lg:pr-8" : "lg:order-2 lg:pl-8"
                    }`}
                  >
                    <MotionReveal direction={isEven ? "right" : "left"} distance={20}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-heading text-xs font-bold tracking-[0.18em] text-[#00A8A8] uppercase">
                          {chapter.label}
                        </span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-bold text-[#0B3C5D] font-heading tracking-[-0.025em] leading-[1.15] mb-3">
                        {chapter.title}
                      </h3>
                      <p className="text-[#5F6675] text-sm md:text-base leading-relaxed font-body mb-4">
                        {chapter.description}
                      </p>
                      <ul className="space-y-1.5 border-t border-gray-200/80 pt-3">
                        {chapter.highlights.map((hl, hIdx) => (
                          <li
                            key={hIdx}
                            className="flex items-center gap-2 text-xs md:text-sm font-semibold text-[#0B3C5D]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#FFC107] shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </MotionReveal>
                  </div>

                  {/* Single Image Viewport with Layered Scroll Crossfade (Image 1 -> Image 2) */}
                  <div
                    className={`transition-all duration-700 ease-out ${
                      isEven ? "lg:order-2 lg:pl-8" : "lg:order-1 lg:pr-8"
                    } ${isActive ? "opacity-100" : "opacity-65"}`}
                  >
                    <div className="relative rounded-2xl overflow-hidden shadow-xl h-[260px] sm:h-[320px] md:h-[360px] bg-[#0B3C5D]">
                      {/* Image 1 */}
                      <Image
                        src={chapter.primaryImage}
                        alt={chapter.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className={`object-cover object-center transition-all duration-700 ease-out ${
                          secondImageActive[idx]
                            ? "opacity-0 scale-95"
                            : "opacity-100 scale-100"
                        }`}
                      />
                      {/* Image 2 */}
                      <Image
                        src={chapter.secondaryImage}
                        alt={`${chapter.label} activity`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 45vw"
                        className={`object-cover object-center transition-all duration-700 ease-out ${
                          secondImageActive[idx]
                            ? "opacity-100 scale-100"
                            : "opacity-0 scale-105"
                        }`}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SuccessSection;
