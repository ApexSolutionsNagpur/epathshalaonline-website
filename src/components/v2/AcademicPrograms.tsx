"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";
import { TextRevealWords } from "@/components/ui/InteractiveEffects";

const AcademicPrograms = () => {
  const programs = [
    {
      title: "CBSE Program",
      desc: "Structured learning aligned with CBSE curriculum.",
      grade: "Grade 1 - 12",
      image: "/images/story/school-students.jpg",
      href: "/about",
    },
    {
      title: "JEE & NEET Foundation",
      desc: "Strong foundation for engineering & medical aspirants.",
      grade: "Grade 6 - 12",
      image: "/images/story/online-classroom.jpg",
      href: "/about",
    },
    {
      title: "STEM & Coding",
      desc: "Build problem solving and coding skills for the future.",
      grade: "Grade 3 - 12",
      image: "/images/story/robotics-stem.jpg",
      href: "/airoboticsshala",
    },
    {
      title: "Spoken English",
      desc: "Improve communication skills with confidence.",
      grade: "Grade 3 - 12",
      image: "/images/story/personalised-learning.jpg",
      href: "/about",
    },
    {
      title: "Career Guidance",
      desc: "Personalized guidance to help you choose the right path.",
      grade: "Grade 8 - 12",
      image: "/images/story/expert-teacher.jpg",
      href: "/about",
    },
    {
      title: "Discipline & Life Skills",
      desc: "Build habits and values for lifelong success.",
      grade: "All Grades",
      image: "/images/story/student-collaboration.jpg",
      href: "/about",
    },
  ];

  return (
    <section id="academic-programs" className="py-14 px-4 md:px-10 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto">
        <MotionReveal direction="up" distance={20}>
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-4xl font-extrabold text-[#0B3C5D] mb-4">
              <TextRevealWords text="OUR" />{" "}
              <span className="text-[#1E5AA8]">
                <TextRevealWords text="ACADEMIC PROGRAMS" delayStepMs={70} />
              </span>
            </h2>
            <div className="w-24 h-1 bg-[#FFC107] mx-auto mt-6 rounded-full" />
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {programs.map((program, index) => (
            <MotionReveal
              key={index}
              delay={index * 70}
              direction="up"
              distance={24}
              className="h-full"
            >
              <Link
                href={program.href}
                className="group relative block h-[280px] sm:h-[310px] rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl ring-1 ring-black/5 hover:ring-2 hover:ring-[#1E5AA8]/80 hover:ring-offset-4 hover:ring-offset-[#F5F7FA] transition-all duration-300 hover:scale-[1.015] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E5AA8]"
              >
                {/* Background Photograph */}
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B3C5D]/90 via-[#0B3C5D]/35 to-transparent transition-opacity duration-300 group-hover:from-[#0B3C5D]/95" />

                {/* Grade Pill */}
                <span className="absolute top-4 left-4 z-10 text-[11px] font-bold tracking-wide uppercase text-white bg-white/15 backdrop-blur-md border border-white/25 px-3 py-1 rounded-full">
                  {program.grade}
                </span>

                {/* Bottom Content: Title + Arrow */}
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6 z-10 flex items-end justify-between gap-4">
                  <div className="text-left">
                    <h3 className="text-lg md:text-xl font-extrabold text-white font-heading leading-snug">
                      {program.title}
                    </h3>
                    <p className="text-xs md:text-sm text-white/85 mt-1 line-clamp-2">
                      {program.desc}
                    </p>
                  </div>

                  <div className="shrink-0 w-10 h-10 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#FFC107] group-hover:text-[#0B3C5D] group-hover:border-[#FFC107] transition-all duration-300">
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                  </div>
                </div>
              </Link>
            </MotionReveal>
          ))}
        </div>

        <div className="mt-14 text-center">
          <Link
            href="/about"
            className="group inline-flex items-center gap-2 bg-[#1E5AA8] hover:bg-[#0B3C5D] text-white font-bold py-4 px-10 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all duration-300 text-base"
          >
            <span>View All Programs</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default AcademicPrograms;
