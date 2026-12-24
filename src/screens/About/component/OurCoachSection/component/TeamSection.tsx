"use client";

import Image from "next/image";
import { FC, useState } from "react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

interface MentorCardData {
  title: string;
  designation: string;
  image: string;
  waveColor: string;
}

const mentorData: MentorCardData[] = [
  {
    title: "Aarav Sharma",
    designation: "Academic Mentor",
    image: "/images/coach-educator-01.jpg",
    waveColor: "#1E5AA8",
  },
  {
    title: "Dr. Ananya Deshmukh",
    designation: "Learning Coach",
    image: "/images/coach-educator-02.jpg",
    waveColor: "#00A8A8",
  },
  {
    title: "Rohan Mehta",
    designation: "Wellness & Activity Coach",
    image: "/images/coach-educator-03.jpg",
    waveColor: "#FFC107",
  },
];

const TeamSection: FC = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
        {mentorData.map((mentor, index) => {
          const isOpen = activeIdx === index;

          return (
            <MotionReveal
              key={mentor.title}
              direction="up"
              distance={18}
              delay={index * 100}
            >
              <div
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                onClick={() => setActiveIdx(isOpen ? null : index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(isOpen ? null : index);
                  }
                }}
                className="group relative h-[420px] sm:h-[440px] w-full rounded-2xl overflow-hidden bg-white border border-gray-200/80 hover:border-[#1E5AA8]/60 shadow-sm hover:shadow-xl cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC107] focus-visible:ring-offset-2 transition-all duration-400 ease-out motion-reduce:transition-none"
              >
                {/* Layer 1: Full-Card Portrait Image */}
                <Image
                  src={mentor.image}
                  alt={mentor.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-[center_15%] transition-transform duration-400 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:transform-none"
                  priority={index === 0}
                />

                {/* Layer 2: Default Bottom Information Strip */}
                <div
                  className={`absolute inset-x-0 bottom-0 z-10 transition-opacity duration-300 pointer-events-none ${
                    isOpen
                      ? "opacity-0"
                      : "opacity-100 group-hover:opacity-0 group-focus-within:opacity-0"
                  }`}
                >
                  <svg
                    viewBox="0 0 400 28"
                    preserveAspectRatio="none"
                    className="block w-full h-6"
                    aria-hidden="true"
                  >
                    <path d="M0,28 L0,12 Q200,0 400,12 L400,28 Z" fill="#FFFFFF" />
                    <path
                      d="M0,13 Q200,1 400,13"
                      fill="none"
                      stroke={mentor.waveColor}
                      strokeWidth="3.5"
                    />
                  </svg>
                  <div className="bg-white py-4 px-5 text-center">
                    <h3 className="text-lg font-extrabold text-[#0B3C5D] font-heading tracking-tight">
                      {mentor.title}
                    </h3>
                  </div>
                </div>

                {/* Layer 3 & 4: Full-Card Hover Overlay + Centered Profile Content */}
                <div
                  className={`absolute inset-0 w-full h-full z-20 bg-[#0B3C5D]/80 backdrop-blur-[2px] flex flex-col items-center justify-center p-6 text-center transition-opacity duration-400 ease-out motion-reduce:transition-none ${
                    isOpen
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100"
                  }`}
                >
                  <div
                    className={`transition-all duration-400 ease-out motion-reduce:transition-none motion-reduce:transform-none ${
                      isOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100"
                    }`}
                  >
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white font-heading tracking-tight">
                      {mentor.title}
                    </h3>
                    <p className="text-sm font-bold text-[#FFC107] mt-1.5">
                      {mentor.designation}
                    </p>
                    <div className="w-12 h-0.5 bg-[#FFC107] mx-auto mt-3 rounded-full" />
                    <div className="flex items-center justify-center gap-3 mt-5" aria-hidden="true">
                      <span className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-md">
                        <FaFacebookF className="w-4 h-4" />
                      </span>
                      <span className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-md">
                        <FaInstagram className="w-4 h-4" />
                      </span>
                      <span className="w-9 h-9 rounded-full bg-[#0A66C2] text-white flex items-center justify-center shadow-md">
                        <FaLinkedinIn className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>
          );
        })}
      </div>
    </div>
  );
};

export default TeamSection;
