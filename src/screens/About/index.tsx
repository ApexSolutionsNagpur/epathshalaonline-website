"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ArrowRight } from "lucide-react";
import HeroSection from "./component/HeroSection";
import OurCoachSection from "./component/OurCoachSection";
import WhoWeAreSection from "./component/WhoWeAre";
import SectionContainer from "@/components/SectionContainer";
import WhyJoinSectionScreen from "./component/WhyJoinSection";
import GetStartedSectionScreen from "./component/GetStartedSection";

const LEARNING_STEPS = [
  {
    step: "01",
    title: "Admission & Onboarding",
    desc: "Simple online registration, grade placement, and orientation for students and parents.",
  },
  {
    step: "02",
    title: "Structured Timetable",
    desc: "Daily class schedule and assignment calendar designed for balanced academic focus.",
  },
  {
    step: "03",
    title: "Live & Recorded Classes",
    desc: "Interactive sessions with experienced CBSE faculty plus recorded access anytime.",
  },
  {
    step: "04",
    title: "Assessments & Feedback",
    desc: "Regular assessments and personalized feedback to track progress and build confidence.",
  },
];

const SHALA_PROGRAMS = [
  {
    title: "AIRoboticsShala",
    desc: "AI, Coding, and Robotics through hands-on STEM projects.",
    image: "/images/ai_robotics.webp",
    href: "/airoboticsshala",
  },
  {
    title: "ArtShala",
    desc: "Visual arts, sketching, painting, and creative expression.",
    image: "/images/art_shala.webp",
    href: "/artshala",
  },
  {
    title: "DanceShala",
    desc: "Classical, Bollywood, Hip Hop, and contemporary movement.",
    image: "/images/dance_shala.webp",
    href: "/danceshala",
  },
  {
    title: "SportsShala",
    desc: "Structured online sports coaching, fitness, and athletics.",
    image: "/images/sport_shala.webp",
    href: "/sportsshala",
  },
];

const FAQS = [
  {
    q: "Which grades and curriculum does ePathshala offer?",
    a: "ePathshala Online School offers a structured, CBSE-aligned curriculum from Nursery to Grade 12, including JEE & NEET foundation tracks.",
  },
  {
    q: "How do online classes and doubt-solving work?",
    a: "Students attend live interactive classes led by experienced faculty, with recorded sessions available for revision and regular feedback to address doubts early.",
  },
  {
    q: "Are extracurricular activities included?",
    a: "Yes. Beyond core academics, students can explore AIRoboticsShala, ArtShala, DanceShala, and SportsShala for holistic development.",
  },
  {
    q: "How can parents track their child's progress?",
    a: "Through our daily class schedule, assignment calendar, assessment schedule, and regular teacher feedback.",
  },
];

export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-white overflow-x-hidden">
      {/* 01. Hero */}
      <HeroSection />

      <SectionContainer>
        {/* 02. Who We Are & Vision/Mission */}
        <WhoWeAreSection />

        {/* 03. How ePathshala Learning Works */}
        <section className="py-12 md:py-16 border-t border-gray-100">
          <div className="text-center mb-10">
            <span className="text-[#00A8A8] font-heading font-bold text-xs tracking-[0.2em] uppercase">
              THE LEARNING JOURNEY
            </span>
            <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
              HOW <span className="text-[#1E5AA8]">ePATHSHALA</span> WORKS
            </h2>
            <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LEARNING_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-[#F8FAFC] rounded-2xl p-6 border border-gray-200/80"
              >
                <span className="font-oswald text-lg font-bold text-[#1E5AA8]">
                  {item.step}
                </span>
                <h3 className="text-lg font-bold text-[#0B3C5D] font-heading mt-2 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[#5F6675] leading-relaxed font-body">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 04. Beyond Academics */}
        <section className="py-12 md:py-16 border-t border-gray-100">
          <div className="text-center mb-10">
            <span className="text-[#00A8A8] font-heading font-bold text-xs tracking-[0.2em] uppercase">
              HOLISTIC DEVELOPMENT
            </span>
            <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
              BEYOND <span className="text-[#1E5AA8]">ACADEMICS</span>
            </h2>
            <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SHALA_PROGRAMS.map((prog) => (
              <Link
                key={prog.title}
                href={prog.href}
                className="group block rounded-2xl overflow-hidden border border-gray-200/80 bg-white shadow-sm"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={prog.image}
                    alt={prog.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-[#0B3C5D] font-heading flex items-center justify-between">
                    <span>{prog.title}</span>
                    <ArrowRight className="w-4 h-4 text-[#1E5AA8]" />
                  </h3>
                  <p className="text-xs text-[#5F6675] mt-1.5 leading-relaxed">
                    {prog.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 05. Our Team / Coaches */}
        <OurCoachSection />

        {/* 06. Why Choose ePathshala */}
        <WhyJoinSectionScreen />

        {/* 07. Frequently Asked Questions */}
        <section className="py-12 md:py-16 border-t border-gray-100 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <span className="text-[#00A8A8] font-heading font-bold text-xs tracking-[0.2em] uppercase">
              PARENT INFORMATION
            </span>
            <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
              FREQUENTLY ASKED <span className="text-[#1E5AA8]">QUESTIONS</span>
            </h2>
            <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-gray-200/80 bg-[#F8FAFC] overflow-hidden"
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
                      className={`w-5 h-5 text-[#1E5AA8] shrink-0 transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-4 text-sm text-[#5F6675] leading-relaxed font-body">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </SectionContainer>

      {/* 08. Final CTA */}
      <GetStartedSectionScreen />
    </div>
  );
}
