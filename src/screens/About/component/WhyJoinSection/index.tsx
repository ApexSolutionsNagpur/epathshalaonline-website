"use client";

import React from "react";
import { CheckCircle2, Clock, Users, Video, CalendarCheck, TrendingUp, Sparkles } from "lucide-react";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

interface ComparisonRow {
  category: string;
  icon: React.ReactNode;
  offline: string;
  typicalOnline: string;
  epathshala: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: "Learning Access & Flexibility",
    icon: <Clock className="w-4 h-4 text-[#1E5AA8]" aria-hidden="true" />,
    offline: "Fixed physical campus hours and daily commute required.",
    typicalOnline: "Varies between live schedules and self-paced video modules.",
    epathshala: "Learn from home with structured live classes plus recorded access.",
  },
  {
    category: "Teacher Interaction & Guidance",
    icon: <Users className="w-4 h-4 text-[#00A8A8]" aria-hidden="true" />,
    offline: "In-person classroom instruction, often in larger class sizes.",
    typicalOnline: "Interaction depends on batch size and platform format.",
    epathshala: "Small, focused groups with personal mentoring from CBSE faculty.",
  },
  {
    category: "Live & Recorded Resources",
    icon: <Video className="w-4 h-4 text-[#1E5AA8]" aria-hidden="true" />,
    offline: "Primarily classroom lectures; missed lessons require peer notes.",
    typicalOnline: "Recorded libraries available, with varying live engagement.",
    epathshala: "Interactive live sessions paired with anytime recorded revision.",
  },
  {
    category: "Timetable & Attendance",
    icon: <CalendarCheck className="w-4 h-4 text-[#00A8A8]" aria-hidden="true" />,
    offline: "Structured daily bells and physical roll-call attendance.",
    typicalOnline: "Often flexible or self-paced without a strict daily routine.",
    epathshala: "Structured daily timetable and assignment calendar for consistency.",
  },
  {
    category: "Assessments & Progress Tracking",
    icon: <TrendingUp className="w-4 h-4 text-[#1E5AA8]" aria-hidden="true" />,
    offline: "Periodic term exams and scheduled parent-teacher meetings.",
    typicalOnline: "Automated quizzes with varying levels of personal feedback.",
    epathshala: "Continuous monitoring to identify learning gaps early with feedback.",
  },
  {
    category: "Doubt-Clearing & Extracurriculars",
    icon: <Sparkles className="w-4 h-4 text-[#00A8A8]" aria-hidden="true" />,
    offline: "On-campus clubs and after-school sports where available.",
    typicalOnline: "Usually focused on academics with limited activity programs.",
    epathshala: "Dedicated doubt-clearing plus AIRobotics, Art, Dance & SportsShala.",
  },
];

export default function WhyJoinSectionScreen() {
  return (
    <section className="py-12 md:py-16 border-t border-gray-100 overflow-x-clip">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Centered Editorial Heading */}
        <MotionReveal direction="up" distance={14}>
          <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12">
            <span className="inline-block text-xs font-bold tracking-[0.22em] uppercase text-[#00A8A8]">
              WHY JOIN US
            </span>
            <h2 className="section-heading text-2xl sm:text-3xl md:text-4xl mt-2">
              Why Choose <span className="text-[#1E5AA8]">ePathshala?</span>
            </h2>
            <p className="text-sm md:text-base text-[#5F6675] mt-3 leading-relaxed">
              Explore how different learning models work and discover the learning experience offered by ePathshala.
            </p>
            <div className="w-20 h-1 bg-[#FFC107] mx-auto mt-4 rounded-full" />
          </div>
        </MotionReveal>

        {/* Responsive Comparison Table (Desktop 1024px+) */}
        <MotionReveal direction="up" distance={18} delay={80}>
          <div className="hidden lg:block overflow-x-auto pb-2">
            <div className="min-w-[720px] rounded-3xl border border-gray-200/80 bg-white shadow-sm overflow-hidden">
              {/* Table Header */}
              <div className="grid grid-cols-12 border-b border-gray-200/80 bg-[#F8FAFC]">
                <div className="col-span-3 p-5 flex items-center">
                  <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#64748B]">
                    Learning Aspect
                  </span>
                </div>
                <div className="col-span-3 p-5 border-l border-gray-200/70 flex items-center">
                  <span className="text-sm font-bold text-[#334155] font-heading">
                    Traditional Offline School
                  </span>
                </div>
                <div className="col-span-3 p-5 border-l border-gray-200/70 flex items-center">
                  <span className="text-sm font-bold text-[#334155] font-heading">
                    Typical Online School
                  </span>
                </div>
                <div className="col-span-3 p-5 bg-[#0B3C5D] text-white flex items-center justify-between">
                  <span className="text-sm font-extrabold font-heading tracking-wide">
                    ePathshala
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FFC107] text-[#0B3C5D] px-2.5 py-0.5 rounded-full">
                    Verified
                  </span>
                </div>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-gray-100">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.category}
                    className="grid grid-cols-12 transition-colors duration-200 hover:bg-[#F8FAFC]/80"
                  >
                    <div className="col-span-3 p-5 flex items-start gap-2.5">
                      <span className="mt-0.5 shrink-0">{row.icon}</span>
                      <span className="text-xs sm:text-sm font-bold text-[#0B3C5D] font-heading">
                        {row.category}
                      </span>
                    </div>
                    <div className="col-span-3 p-5 border-l border-gray-100 text-xs sm:text-sm text-[#5F6675] leading-relaxed font-body">
                      {row.offline}
                    </div>
                    <div className="col-span-3 p-5 border-l border-gray-100 text-xs sm:text-sm text-[#5F6675] leading-relaxed font-body">
                      {row.typicalOnline}
                    </div>
                    <div className="col-span-3 p-5 bg-[#EFF6FF]/60 border-l-2 border-[#1E5AA8] flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#00A8A8] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="text-xs sm:text-sm font-medium text-[#0B3C5D] leading-relaxed font-body">
                        {row.epathshala}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Stacked Comparison Cards */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-4">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.category}
                className="rounded-2xl border border-gray-200/80 bg-white shadow-sm overflow-hidden"
              >
                <div className="px-4 py-3.5 bg-[#F8FAFC] border-b border-gray-200/70 flex items-center gap-2.5">
                  <span className="shrink-0">{row.icon}</span>
                  <h3 className="text-sm font-extrabold text-[#0B3C5D] font-heading">
                    {row.category}
                  </h3>
                </div>
                <div className="divide-y divide-gray-100">
                  <div className="p-4">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                      Traditional Offline School
                    </span>
                    <p className="text-xs text-[#5F6675] leading-relaxed font-body">
                      {row.offline}
                    </p>
                  </div>
                  <div className="p-4">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                      Typical Online School
                    </span>
                    <p className="text-xs text-[#5F6675] leading-relaxed font-body">
                      {row.typicalOnline}
                    </p>
                  </div>
                  <div className="p-4 bg-[#EFF6FF]/70 border-l-4 border-[#1E5AA8]">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B3C5D]">
                        ePathshala
                      </span>
                      <span className="text-[9px] font-bold uppercase tracking-wider bg-[#FFC107] text-[#0B3C5D] px-2 py-0.5 rounded-full">
                        Verified
                      </span>
                    </div>
                    <div className="flex items-start gap-2 mt-1">
                      <CheckCircle2
                        className="w-4 h-4 text-[#00A8A8] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <p className="text-xs font-medium text-[#0B3C5D] leading-relaxed font-body">
                        {row.epathshala}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
