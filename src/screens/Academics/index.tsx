"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Compass,
  Lightbulb,
  CheckCircle2,
  ChevronDown,
  Layers,
  Laptop,
  MessageSquare,
  Search,
  Users,
  Sparkles,
  Rocket,
} from "lucide-react";
import SectionContainer from "@/components/SectionContainer";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import {
  TextRevealWords,
  ImageReveal,
} from "@/components/ui/InteractiveEffects";

const PHILOSOPHY_CARDS = [
  {
    number: "01 — UNDERSTAND",
    title: "Conceptual Understanding",
    desc: "Building deep clarity in core subjects rather than rote memorisation.",
    image: "/images/academic-foundational-stage.jpg",
    icon: <BookOpen className="w-5 h-5 text-white" aria-hidden="true" />,
    accent: "#1E5AA8",
    hoverGlow: "hover:shadow-[0_18px_40px_rgba(30,90,168,0.16)]",
  },
  {
    number: "02 — EXPLORE",
    title: "Curiosity & Exploration",
    desc: "Encouraging questions, critical thinking, and practical application.",
    image: "/images/academic-middle-stage.jpg",
    icon: <Lightbulb className="w-5 h-5 text-white" aria-hidden="true" />,
    accent: "#00A8A8",
    featured: true,
    hoverGlow: "hover:shadow-[0_18px_40px_rgba(0,168,168,0.2)]",
  },
  {
    number: "03 — GROW",
    title: "Holistic Development",
    desc: "Balancing strong academics with arts, sports, robotics, and life skills.",
    image: "/images/ai_robotics.webp",
    icon: <Compass className="w-5 h-5 text-[#0B3C5D]" aria-hidden="true" />,
    accent: "#FFC107",
    hoverGlow: "hover:shadow-[0_18px_40px_rgba(255,193,7,0.22)]",
  },
];

const ACADEMIC_STAGES = [
  {
    stage: "01",
    title: "Foundational Stage",
    grades: "Grades 1 – 2",
    desc: "Play-based, activity-led learning focused on early literacy, numeracy, and curiosity.",
    image: "/images/academic-foundational-stage.jpg",
    accent: "#1E5AA8",
    shapeClass: "rounded-full",
  },
  {
    stage: "02",
    title: "Preparatory Stage",
    grades: "Grades 3 – 5",
    desc: "Discovery-oriented learning in languages, mathematics, science, and arts.",
    image: "/images/academic-preparatory-stage.jpg",
    accent: "#00A8A8",
    shapeClass: "[clip-path:polygon(50%_2%,96%_25%,96%_75%,50%_98%,4%_75%,4%_25%)]",
  },
  {
    stage: "03",
    title: "Middle Stage",
    grades: "Grades 6 – 8",
    desc: "Experiential learning across sciences, mathematics, social sciences, and technology.",
    image: "/images/academic-middle-stage.jpg",
    accent: "#0B3C5D",
    shapeClass: "[clip-path:polygon(50%_2%,98%_50%,50%_98%,2%_50%)]",
  },
  {
    stage: "04",
    title: "Secondary Stage",
    grades: "Grades 9 – 10",
    desc: "Multidisciplinary depth, critical thinking, and focused board-level readiness.",
    image: "/images/academic-secondary-stage.jpg",
    accent: "#FFC107",
    shapeClass: "rounded-t-full rounded-b-3xl",
  },
];

const NEP_THEMES = [
  {
    title: "Holistic & Multidisciplinary Education",
    desc: "Connecting academics with arts, sports, and life skills.",
    icon: <Layers className="w-5 h-5 text-[#1E5AA8]" aria-hidden="true" />,
  },
  {
    title: "Flexible Learning Pathways",
    desc: "Live interactive classes paired with recorded revision.",
    icon: <Sparkles className="w-5 h-5 text-[#00A8A8]" aria-hidden="true" />,
  },
  {
    title: "Language & Communication",
    desc: "Strong reading, writing, and expression across grades.",
    icon: <MessageSquare className="w-5 h-5 text-[#1E5AA8]" aria-hidden="true" />,
  },
  {
    title: "Digital Literacy & Technology",
    desc: "Structured online classrooms and technology-enabled tools.",
    icon: <Laptop className="w-5 h-5 text-[#00A8A8]" aria-hidden="true" />,
  },
  {
    title: "Research & Critical Thinking",
    desc: "Moving beyond rote learning toward conceptual clarity.",
    icon: <Search className="w-5 h-5 text-[#1E5AA8]" aria-hidden="true" />,
  },
  {
    title: "Inclusivity & Quality Education",
    desc: "Accessible, supportive learning tailored to every student.",
    icon: <Users className="w-5 h-5 text-[#00A8A8]" aria-hidden="true" />,
  },
];

const METHODOLOGY_ITEMS = [
  "Interactive & Engaging Learning",
  "Activity-based & Experiential",
  "Collaborative Learning",
  "Project-based Learning",
  "Digital-enabled Learning",
];

const ASSESSMENT_ITEMS = [
  "Live & Recorded Learning",
  "Regular Tests & Quizzes",
  "Assignments & Homework",
  "Progress Tracking",
  "Personalised Feedback",
];

const SHALA_LINKS = [
  { title: "AIRoboticsShala", desc: "AI, Coding & Robotics", href: "/airoboticsshala", image: "/images/ai_robotics.webp", pos: "object-[center_20%]" },
  { title: "ArtShala", desc: "Visual Arts & Sketching", href: "/artshala", image: "/images/art_shala.webp", pos: "object-[right_20%]" },
  { title: "DanceShala", desc: "Classical & Contemporary", href: "/danceshala", image: "/images/dance_shala.webp", pos: "object-[right_15%]" },
  { title: "SportsShala", desc: "Fitness & Athletics", href: "/sportsshala", image: "/images/sport_shala.webp", pos: "object-[right_25%]" },
];

const ACADEMIC_FAQS = [
  {
    q: "Which grades does ePathshala offer?",
    a: "ePathshala offers structured online education from Grade 1 to Grade 10.",
  },
  {
    q: "How does ePathshala align with NEP 2020?",
    a: "Our academic journey follows the NEP 2020 stages for Grades 1–10 (Foundational, Preparatory, Middle, and Secondary), emphasizing conceptual understanding and holistic growth.",
  },
  {
    q: "How are live classes and recorded sessions structured?",
    a: "Students attend interactive live sessions with experienced faculty following a daily timetable, with recorded access available for revision.",
  },
  {
    q: "How are student progress and learning gaps tracked?",
    a: "Regular assessments, class tests, and personalised feedback help identify learning gaps early and support steady improvement.",
  },
  {
    q: "Are co-curricular activities part of the learning experience?",
    a: "Yes. Students can explore AIRoboticsShala, ArtShala, DanceShala, and SportsShala alongside core academics.",
  },
];

export default function AcademicsScreen() {
  const [activeStage, setActiveStage] = useState<number>(0);
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);
  const [methodologyVisible, setMethodologyVisible] = useState<boolean>(false);
  const [activeNep, setActiveNep] = useState<number>(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const methodologyRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const progressRef = useRef<number>(0);
  const [rocketPos, setRocketPos] = useState<{ x: number; y: number; angle: number; progress: number }>({
    x: 40,
    y: 48,
    angle: 0,
    progress: 0,
  });

  useEffect(() => {
    const STAGE_PROGRESS = [0.1, 0.38, 0.65, 0.92];
    const targetProgress = hoveredStage !== null ? STAGE_PROGRESS[hoveredStage] : 0;

    const updateAtProgress = (p: number) => {
      const path = pathRef.current;
      if (!path) return;
      const total = path.getTotalLength();
      const len = p * total;
      const pt = path.getPointAtLength(len);
      const ptNext = path.getPointAtLength(Math.min(len + 2, total));
      const angle = (Math.atan2(ptNext.y - pt.y, ptNext.x - pt.x) * 180) / Math.PI;
      progressRef.current = p;
      setRocketPos({ x: pt.x, y: pt.y, angle, progress: p });
    };

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      updateAtProgress(targetProgress);
      return;
    }

    const startProgress = progressRef.current;
    const delta = targetProgress - startProgress;
    if (Math.abs(delta) < 0.001) {
      updateAtProgress(targetProgress);
      return;
    }

    let rafId = 0;
    const duration = 600;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const rawT = Math.min(elapsed / duration, 1);
      const easedT = 1 - Math.pow(1 - rawT, 3);
      updateAtProgress(startProgress + delta * easedT);
      if (rawT < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hoveredStage]);

  useEffect(() => {
    const el = methodologyRef.current;
    if (!el) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setMethodologyVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        setMethodologyVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-white overflow-x-clip">
      {/* SECTION 1 — Full-Width Background Hero */}
      <section
        className="relative py-16 md:py-24 border-b border-gray-100 overflow-x-clip bg-cover bg-[position:75%_center] md:bg-right bg-no-repeat"
        style={{ backgroundImage: "url('/images/academics-hero-classroom.jpg')" }}
      >
        {/* Soft White Left-to-Right Gradient Overlay for Text Readability */}
        <div
          className="absolute inset-0 bg-white/90 md:bg-transparent md:bg-gradient-to-r md:from-white md:via-white/85 md:to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <SectionContainer className="relative z-10">
          <div className="w-full max-w-2xl min-w-0 text-left px-4 min-[375px]:px-5 sm:px-6 md:px-0">
            <MotionReveal direction="up" distance={14}>
              <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                ACADEMICS AT ePATHSHALA
              </span>
              <h1 className="section-heading text-2xl sm:text-4xl md:text-5xl leading-tight mt-3 break-words">
                <TextRevealWords text="BUILDING KNOWLEDGE." delayStepMs={45} />{" "}
                <span className="text-[#1E5AA8]">
                  <TextRevealWords text="INSPIRING FUTURES." delayStepMs={50} />
                </span>
              </h1>
              <p className="text-sm md:text-base text-[#334155] leading-relaxed font-body mt-5 max-w-xl">
                Quality education for Grades 1 to 10 focused on conceptual understanding, NEP 2020 principles, and holistic student development.
              </p>
              <div className="mt-7 flex flex-wrap gap-4">
                <a
                  href="#academic-structure"
                  className="inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-6 py-3 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                >
                  <span>Explore Curriculum</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </MotionReveal>
          </div>
        </SectionContainer>
      </section>

      <SectionContainer>
        {/* SECTION 2 — Academic Philosophy */}
        <section className="relative py-12 md:py-16 border-b border-gray-100 bg-gradient-to-b from-[#F4F8FF]/70 via-white to-[#F0F7FF]/60 rounded-3xl px-4 sm:px-6 my-4 overflow-hidden">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <MotionReveal direction="up" distance={14}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                OUR APPROACH
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                ACADEMIC <span className="text-[#1E5AA8]">PHILOSOPHY</span>
              </h2>
              <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
            </MotionReveal>
          </div>

          {/* Connected Journey Indicator (Desktop) */}
          <div className="hidden md:flex items-center justify-center gap-3 text-[11px] font-bold tracking-[0.2em] uppercase text-[#64748B] mb-8">
            <span className="text-[#1E5AA8]">Understand</span>
            <span className="w-8 h-px bg-[#1E5AA8]/40" />
            <span className="text-[#00A8A8]">Explore</span>
            <span className="w-8 h-px bg-[#00A8A8]/40" />
            <span className="text-[#0B3C5D]">Grow</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7 items-stretch">
            {PHILOSOPHY_CARDS.map((card, idx) => (
              <MotionReveal key={card.title} direction="up" distance={16} delay={idx * 90} className="h-full">
                <div
                  className={`group h-full rounded-2xl bg-white border border-gray-200/80 shadow-sm ${card.hoverGlow} transition-all duration-400 hover:-translate-y-1.5 overflow-hidden border-l-4 flex flex-col motion-reduce:transition-none motion-reduce:transform-none ${
                    card.featured ? "md:-translate-y-2 shadow-md" : ""
                  }`}
                  style={{ borderLeftColor: card.accent }}
                >
                  <div className="relative h-48 w-full overflow-hidden">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                    />
                    <span
                      className="absolute top-3 right-3 font-oswald text-xs font-bold px-2.5 py-0.5 rounded-full bg-white/95 text-[#0B3C5D] shadow-sm"
                    >
                      {card.number}
                    </span>
                  </div>
                  <div className="relative p-6 pt-8 flex-1">
                    <div
                      className="absolute -top-5 left-6 w-10 h-10 rounded-full flex items-center justify-center shadow-md border-2 border-white transition-transform duration-300 group-hover:scale-110"
                      style={{ backgroundColor: card.accent }}
                    >
                      {card.icon}
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading">
                      {card.title}
                    </h3>
                    <p className="text-sm text-[#475569] mt-2 leading-relaxed font-body">
                      {card.desc}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>
        </section>

        {/* SECTION 3 — Academic Structure (Grades 1–10) */}
        <section id="academic-structure" className="py-12 md:py-16 border-b border-gray-100 bg-gradient-to-b from-white via-[#F4F8FF]/60 to-white rounded-3xl px-4 sm:px-6 my-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <MotionReveal direction="up" distance={14}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                CURRICULUM STAGES · GRADES 1–10
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                EVERY STAGE. <span className="text-[#1E5AA8]">A NEW POSSIBILITY.</span>
              </h2>
              <p className="text-sm md:text-base text-[#5F6675] mt-3 leading-relaxed">
                A thoughtfully designed learning journey from foundational skills to academic excellence.
              </p>
              <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
            </MotionReveal>
          </div>

          {/* Rocket Journey Path + 4 Staggered Rectangular Cards */}
          <div className="relative">
            {/* Curved SVG Path Above Cards with Continuous Rocket */}
            <div className="hidden md:block relative h-16 mb-2 pointer-events-none" aria-hidden="true">
              <svg viewBox="0 0 1000 64" preserveAspectRatio="none" className="w-full h-full overflow-visible">
                <path
                  ref={pathRef}
                  d="M 40 48 Q 220 12, 360 44 T 660 28 T 960 48"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 40 48 Q 220 12, 360 44 T 660 28 T 960 48"
                  fill="none"
                  stroke="#00A8A8"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={100}
                  style={{
                    strokeDasharray: 100,
                    strokeDashoffset: 100 - rocketPos.progress * 100,
                  }}
                />
                <g transform={`translate(${rocketPos.x}, ${rocketPos.y}) rotate(${rocketPos.angle})`}>
                  {/* Small Yellow/Orange Exhaust Flame */}
                  <path
                    d="M -13 0 Q -21 -4 -25 0 Q -21 4 -13 0 Z"
                    fill="#FF9800"
                  />
                  <path
                    d="M -13 0 Q -18 -2.2 -20 0 Q -18 2.2 -13 0 Z"
                    fill="#FFC107"
                  />
                  {/* Blue Fins */}
                  <path d="M -10 -4 L -15 -9 L -5 -5 Z" fill="#1E5AA8" />
                  <path d="M -10 4 L -15 9 L -5 5 Z" fill="#1E5AA8" />
                  {/* White & Blue Rocket Body */}
                  <path
                    d="M -12 -5 C -4 -6.5 6 -5.5 14 0 C 6 5.5 -4 6.5 -12 5 Z"
                    fill="#FFFFFF"
                    stroke="#0B3C5D"
                    strokeWidth="1.5"
                  />
                  {/* Blue Nose Cone */}
                  <path
                    d="M 6 -4 C 10 -2.5 13 -1 15 0 C 13 1 10 2.5 6 4 Z"
                    fill="#1E5AA8"
                  />
                  {/* Porthole Window */}
                  <circle cx="0" cy="0" r="2.5" fill="#00A8A8" stroke="#0B3C5D" strokeWidth="1" />
                </g>
              </svg>
            </div>

            <div
              className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start"
              onMouseLeave={() => setHoveredStage(null)}
            >
            {ACADEMIC_STAGES.map((item, idx) => {
              const isSelected = activeStage === idx;
              const isZigzagDown = idx % 2 === 1;
              const directions: Array<"up" | "left" | "up" | "right"> = ["up", "left", "up", "right"];
              return (
                <MotionReveal
                  key={item.stage}
                  direction={directions[idx]}
                  distance={22}
                  delay={idx * 100}
                  className={isZigzagDown ? "lg:mt-12" : "lg:mt-0"}
                >
                    <button
                      type="button"
                      onMouseEnter={() => {
                        setActiveStage(idx);
                        setHoveredStage(idx);
                      }}
                      onClick={() => {
                        setActiveStage(idx);
                        setHoveredStage(idx);
                      }}
                      className={`group w-full text-left rounded-2xl overflow-hidden border transition-all duration-500 ease-out hover:-translate-y-1.5 cursor-pointer flex flex-col motion-reduce:transition-none motion-reduce:transform-none ${
                        isSelected
                          ? "bg-[#0B3C5D] text-white border-[#1E5AA8] shadow-xl"
                          : "bg-white text-[#0B3C5D] border-gray-200/80 shadow-sm hover:shadow-xl hover:border-[#1E5AA8]/50"
                      }`}
                    >
                      <div className="relative h-40 w-full overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 25vw"
                          className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-5 flex-1">
                        <h3
                          className={`text-base font-extrabold font-heading ${
                            isSelected ? "text-white" : "text-[#0B3C5D]"
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p
                          className={`text-xs font-bold uppercase tracking-wider mt-0.5 ${
                            isSelected ? "text-[#FFC107]" : "text-[#1E5AA8]"
                          }`}
                        >
                          {item.grades}
                        </p>
                        <p
                          className={`text-xs sm:text-sm mt-2 leading-relaxed font-body ${
                            isSelected ? "text-white/85" : "text-[#5F6675]"
                          }`}
                        >
                          {item.desc}
                        </p>
                      </div>
                    </button>
                </MotionReveal>
              );
            })}
          </div>
          </div>
        </section>

        {/* SECTION 4 — National Education Policy 2020 (Interactive Orbital Ecosystem) */}
        <section className="py-12 md:py-16 border-b border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <MotionReveal direction="up" distance={14}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                NEP 2020 — THE FUTURE OF LEARNING
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                NATIONAL EDUCATION <span className="text-[#1E5AA8]">POLICY 2020</span>
              </h2>
              <p className="text-sm md:text-base text-[#5F6675] mt-3 leading-relaxed">
                Learning Beyond Boundaries. Building Skills for Life.
              </p>
              <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
            </MotionReveal>
          </div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left 3 Principles (01–03) */}
            <div className="lg:col-span-4 space-y-4">
              {NEP_THEMES.slice(0, 3).map((theme, idx) => {
                const isSelected = activeNep === idx;
                return (
                  <button
                    key={theme.title}
                    type="button"
                    onMouseEnter={() => setActiveNep(idx)}
                    onClick={() => setActiveNep(idx)}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-400 cursor-pointer flex items-start gap-3.5 ${
                      isSelected
                        ? "bg-[#0B3C5D] text-white border-[#1E5AA8] shadow-xl -translate-y-0.5"
                        : "bg-[#F8FAFC] text-[#0B3C5D] border-gray-200/80 hover:border-[#1E5AA8]/50"
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isSelected ? "bg-white/15 text-[#FFC107] scale-110" : "bg-white border border-gray-200/70"
                      }`}
                    >
                      {theme.icon}
                    </span>
                    <div>
                      <span className={`text-[10px] font-bold tracking-[0.16em] uppercase ${isSelected ? "text-[#FFC107]" : "text-[#00A8A8]"}`}>
                        0{idx + 1}
                      </span>
                      <h3 className={`text-sm font-extrabold font-heading mt-0.5 ${isSelected ? "text-white" : "text-[#0B3C5D]"}`}>
                        {theme.title}
                      </h3>
                      <p className={`text-xs mt-1 leading-relaxed font-body ${isSelected ? "text-white/85" : "text-[#5F6675]"}`}>
                        {theme.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Center Orbital Visual */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center py-4">
              <div className="relative w-60 h-60 sm:w-68 sm:h-68 flex items-center justify-center">
                <svg viewBox="0 0 260 260" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
                  <circle
                    cx="130"
                    cy="130"
                    r="124"
                    fill="none"
                    stroke="#00A8A8"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    className="origin-center animate-spin-slow motion-reduce:animate-none"
                    style={{ animationDuration: "24s" }}
                  />
                  <circle cx="130" cy="130" r="110" fill="none" stroke="#1E5AA8" strokeWidth="1" opacity="0.25" />
                </svg>
                <div className="relative w-48 h-48 sm:w-52 sm:h-52 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                  <Image
                    src="/images/recognizedschool.webp"
                    alt="NEP 2020 collaborative learning at ePathshala"
                    fill
                    sizes="220px"
                    className="object-cover object-[center_20%]"
                  />
                </div>
                <span className="absolute -bottom-2 bg-[#0B3C5D] text-white text-[10px] font-bold tracking-[0.16em] uppercase px-4 py-1.5 rounded-full shadow-md border border-[#FFC107]/60">
                  NEP 2020 | FUTURE-READY
                </span>
              </div>
            </div>

            {/* Right 3 Principles (04–06) */}
            <div className="lg:col-span-4 space-y-4">
              {NEP_THEMES.slice(3, 6).map((theme, offset) => {
                const idx = offset + 3;
                const isSelected = activeNep === idx;
                return (
                  <button
                    key={theme.title}
                    type="button"
                    onMouseEnter={() => setActiveNep(idx)}
                    onClick={() => setActiveNep(idx)}
                    className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-400 cursor-pointer flex items-start gap-3.5 ${
                      isSelected
                        ? "bg-[#0B3C5D] text-white border-[#1E5AA8] shadow-xl -translate-y-0.5"
                        : "bg-[#F8FAFC] text-[#0B3C5D] border-gray-200/80 hover:border-[#1E5AA8]/50"
                    }`}
                  >
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 ${
                        isSelected ? "bg-white/15 text-[#FFC107] scale-110" : "bg-white border border-gray-200/70"
                      }`}
                    >
                      {theme.icon}
                    </span>
                    <div>
                      <span className={`text-[10px] font-bold tracking-[0.16em] uppercase ${isSelected ? "text-[#FFC107]" : "text-[#00A8A8]"}`}>
                        0{idx + 1}
                      </span>
                      <h3 className={`text-sm font-extrabold font-heading mt-0.5 ${isSelected ? "text-white" : "text-[#0B3C5D]"}`}>
                        {theme.title}
                      </h3>
                      <p className={`text-xs mt-1 leading-relaxed font-body ${isSelected ? "text-white/85" : "text-[#5F6675]"}`}>
                        {theme.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 5 — Methodology & Assessment (Alternating Vertical Timeline) */}
        <section className="py-12 md:py-16 border-b border-gray-100 overflow-x-hidden">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <MotionReveal direction="up" distance={14}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                HOW STUDENTS LEARN
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                METHODOLOGY &amp; <span className="text-[#1E5AA8]">ASSESSMENT</span>
              </h2>
              <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
            </MotionReveal>
          </div>

          <div ref={methodologyRef} className="relative max-w-4xl mx-auto">
            {/* Subtle Unfilled Base Timeline Line */}
            <div
              className="hidden md:block absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-0.5 bg-gray-200/70"
              aria-hidden="true"
            />
            {/* Central Vertical Timeline Line */}
            <div
              className={`hidden md:block absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#FFC107] via-[#00A8A8] to-[#1E5AA8] origin-top transition-transform duration-1000 ease-out motion-reduce:transition-none motion-reduce:scale-y-100 ${
                methodologyVisible ? "scale-y-100" : "scale-y-0"
              }`}
              aria-hidden="true"
            />

            <div className="space-y-4 md:space-y-5">
              {METHODOLOGY_ITEMS.map((teachTitle, idx) => {
                const assessTitle = ASSESSMENT_ITEMS[idx];
                return (
                  <div
                    key={teachTitle}
                    className="relative grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-12 items-center"
                  >
                    {/* Central Timeline Node */}
                    <div
                      style={{ transitionDelay: methodologyVisible ? `${idx * 160}ms` : "0ms" }}
                      className={`hidden md:flex absolute left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm z-10 transition-all duration-500 ease-out motion-reduce:transition-none motion-reduce:scale-100 motion-reduce:opacity-100 ${
                        idx % 2 === 0 ? "bg-[#FFC107]" : "bg-[#00A8A8]"
                      } ${methodologyVisible ? "scale-100 opacity-100" : "scale-0 opacity-0"}`}
                      aria-hidden="true"
                    />

                    {/* Left Card: Teaching Methodology */}
                    <div
                      style={{ transitionDelay: methodologyVisible ? `${idx * 160}ms` : "0ms" }}
                      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                        methodologyVisible ? "translate-x-0 opacity-100" : "-translate-x-12 opacity-0"
                      }`}
                    >
                      <div className="group rounded-2xl p-3.5 sm:p-4 border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-3.5 bg-[#FFFDF2] border-[#FEF08A] hover:border-[#FFC107]">
                        <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 bg-[#FFC107] text-[#0B3C5D]">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B45309]">
                            Teaching Methodology
                          </span>
                          <h3 className="text-sm sm:text-base font-extrabold text-[#0B3C5D] font-heading">
                            {teachTitle}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Right Card: Assessment & Evaluation */}
                    <div
                      style={{ transitionDelay: methodologyVisible ? `${idx * 160 + 80}ms` : "0ms" }}
                      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:transform-none motion-reduce:opacity-100 ${
                        methodologyVisible ? "translate-x-0 opacity-100" : "translate-x-12 opacity-0"
                      }`}
                    >
                      <div className="group rounded-2xl p-3.5 sm:p-4 border shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-3.5 bg-[#F4F8FF] border-[#DCE8F5] hover:border-[#00A8A8]">
                        <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 bg-[#00A8A8] text-white">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#1E5AA8]">
                            Assessment &amp; Evaluation
                          </span>
                          <h3 className="text-sm sm:text-base font-extrabold text-[#0B3C5D] font-heading">
                            {assessTitle}
                          </h3>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 6 — Beyond Textbooks */}
        <section className="py-12 md:py-16 border-b border-gray-100">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <MotionReveal direction="up" distance={14}>
              <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                HOLISTIC PROGRAMS
              </span>
              <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                BEYOND <span className="text-[#1E5AA8]">TEXTBOOKS</span>
              </h2>
              <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
            </MotionReveal>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SHALA_LINKS.map((item) => (
              <Link
                key={item.title}
                href={item.href}
                className="group relative h-64 rounded-2xl overflow-hidden bg-[#0B3C5D] shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1 flex flex-col justify-end"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className={`object-cover ${item.pos} transition-transform duration-500 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3C5D]/95 via-[#0B3C5D]/40 to-transparent" aria-hidden="true" />
                <div className="relative z-10 p-5 flex items-end justify-between gap-2">
                  <div>
                    <h3 className="text-base font-extrabold text-white font-heading">
                      {item.title}
                    </h3>
                    <p className="text-xs text-white/80 mt-0.5">{item.desc}</p>
                  </div>
                  <span className="w-8 h-8 rounded-full bg-white text-[#0B3C5D] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:bg-[#FFC107] group-hover:rotate-45">
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* SECTION 7 — Academic FAQs (Editorial Two-Column Experience) */}
        <section className="py-12 md:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Column — Interactive Editorial Panel */}
            <div className="lg:col-span-5 text-center lg:text-left">
              <MotionReveal direction="up" distance={14}>
                <span className="text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  HAVE QUESTIONS?
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
                  Learning, <span className="text-[#1E5AA8]">Made Clear.</span>
                </h2>
                <p className="text-sm md:text-base text-[#5F6675] mt-3 leading-relaxed">
                  Explore answers about the ePathshala academic experience, Grades 1–10 structure, and student support.
                </p>

                {/* Abstract SVG Academic Q&A Visual */}
                <div className="relative mt-8 p-6 rounded-3xl bg-[#F8FAFC] border border-gray-200/80 overflow-hidden max-w-sm mx-auto lg:mx-0">
                  <svg viewBox="0 0 200 120" className="w-full h-24 text-[#1E5AA8]/15" aria-hidden="true">
                    <circle cx="100" cy="60" r="52" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
                    <circle cx="100" cy="60" r="36" fill="none" stroke="#00A8A8" strokeWidth="1.2" opacity="0.4" />
                    <text
                      x="100"
                      y="72"
                      textAnchor="middle"
                      className="font-heading font-extrabold text-3xl fill-[#0B3C5D]"
                    >
                      Q&amp;A
                    </text>
                  </svg>
                  <p className="text-xs font-bold text-[#0B3C5D] text-center mt-2">
                    Everything you need to know about the learning journey.
                  </p>
                </div>
              </MotionReveal>
            </div>

            {/* Right Column — Interactive FAQ Accordion */}
            <div className="lg:col-span-7 space-y-3">
              {ACADEMIC_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <MotionReveal key={faq.q} direction="up" distance={12} delay={idx * 60}>
                    <div
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isOpen
                          ? "bg-[#FEFCE8] border-[#FFC107] shadow-sm"
                          : "bg-white border-gray-200/80 hover:border-[#1E5AA8]/40"
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="font-heading font-bold text-sm md:text-base text-[#0B3C5D]">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#1E5AA8] shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#0B3C5D]" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`overflow-hidden transition-all duration-300 ${
                          isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                        }`}
                      >
                        <div className="px-6 pb-4 text-sm text-[#475569] leading-relaxed font-body">
                          {faq.a}
                        </div>
                      </div>
                    </div>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>
      </SectionContainer>

      {/* SECTION 8 — Final CTA (Clean White Two-Column Design) */}
      <section className="py-12 md:py-16 border-t border-gray-100 bg-white overflow-x-clip">
        <SectionContainer>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Side — Content */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <MotionReveal direction="up" distance={14}>
                <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
                  GET STARTED
                </span>
                <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl leading-tight mt-2">
                  START YOUR JOURNEY TO{" "}
                  <span className="text-[#1E5AA8]">GREATNESS TOGETHER</span>
                </h2>
                <p className="text-sm md:text-base text-[#475569] leading-relaxed font-body mt-3 max-w-xl mx-auto lg:mx-0">
                  A holistic learning journey that nurtures knowledge, skills, confidence, and character — for a brighter tomorrow.
                </p>

                <div className="mt-6 flex justify-center lg:justify-start">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 bg-[#FFC107] hover:bg-[#FFB300] text-[#0B3C5D] font-heading font-extrabold text-xs sm:text-sm uppercase tracking-wider px-7 py-3.5 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <span>Get Started</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>

                {/* Three Compact Feature Highlights */}
                <div className="mt-6 pt-5 border-t border-gray-100 grid grid-cols-3 gap-3 max-w-lg mx-auto lg:mx-0">
                  <div className="group flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                    <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1E5AA8] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <BookOpen className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#0B3C5D]">Quality Education</span>
                  </div>
                  <div className="group flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                    <span className="w-8 h-8 rounded-lg bg-[#F0FDFA] text-[#00A8A8] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <Users className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#0B3C5D]">Expert Mentors</span>
                  </div>
                  <div className="group flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
                    <span className="w-8 h-8 rounded-lg bg-[#FEFCE8] text-[#0B3C5D] flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110">
                      <Sparkles className="w-4 h-4 text-[#FFC107]" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold text-[#0B3C5D]">Holistic Growth</span>
                  </div>
                </div>
              </MotionReveal>
            </div>

            {/* Right Side — Celebratory Students Image */}
            <div className="lg:col-span-5">
              <MotionReveal direction="up" distance={18} delay={100}>
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  <div
                    className="absolute -inset-2 rounded-[36px_14px_36px_14px] border-2 border-[#00A8A8]/25 rotate-1 pointer-events-none"
                    aria-hidden="true"
                  />
                  <div className="relative rounded-[32px_12px_32px_12px] overflow-hidden shadow-md border-2 border-white">
                    <div className="group relative h-[240px] sm:h-[280px] w-full overflow-hidden">
                      <Image
                        src="/images/heroimages.webp"
                        alt="Students celebrating their achievement together"
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className="object-cover object-[center_20%] transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                </div>
              </MotionReveal>
            </div>
          </div>
        </SectionContainer>
      </section>
    </main>
  );
}
