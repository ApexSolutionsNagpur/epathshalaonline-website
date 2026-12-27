"use client";
import React, { useState } from 'react';
import { PhoneCall, ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';
import DemoClassModal from '../v2/DemoClassModal';

const CTASection = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const pathname = usePathname();
  const isSportsShala = pathname === '/sportsshala';
  const isArtShala = pathname === '/artshala';
  const isAIRoboticsShala = pathname === '/airoboticsshala';
  const isDanceShala = pathname === '/danceshala';

  // Define themes based on current route
  const themes = {
    default: {
      gradient: "from-[#0B3C5D] via-[#0B3C5D] to-[#0B4C6D]",
      accent: "text-[#FFC107]",
      button: "bg-[#FFC107] text-[#0B4362]",
      phone: "text-[#FFC107]",
      label: "text-[#0B4362]"
    },
    sports: {
      gradient: "from-[#062B5B] via-[#0B3C5D] to-[#95C11F]",
      accent: "text-[#95C11F]",
      button: "bg-[#95C11F] text-white",
      phone: "text-[#95C11F]",
      label: "text-[#555555]"
    },
    art: {
      gradient: "from-[#ff3f87] via-[#ff4f87] to-[#a21caf]",
      accent: "text-[#a21caf]",
      button: "bg-[#a21caf] text-white",
      phone: "text-[#a21caf]",
      label: "text-[#0B3C5D]"
    },
    robotics: {
      gradient: "from-[#072B61] via-[#0D6EFD] to-[#0047CC]",
      accent: "text-[#072B61]",
      button: "bg-[#072B61] text-white",
      phone: "text-white",
      label: "text-white/70"
    },
    danceshala: {
      gradient: "from-[#FF7A00] via-[#FF8F1C] to-[#FF9F1C]] ",
      accent: "text-[#a21caf]",
      button: "bg-[#FF9F1C] text-white",
      phone: "text-[#a21caf]",
      label: "text-black"
    }
  };

  const theme = isSportsShala ? themes.sports : isArtShala ? themes.art : isAIRoboticsShala ? themes.robotics : isDanceShala ? themes.danceshala : themes.default;
  return (
    <section className="relative py-8 md:py-12 px-4 md:px-14 bg-transparent">

      {/* ── SHARED RESPONSIVE CARD ── */}
      <div>
        <div className="relative bg-white border-2 rounded-2xl sm:rounded-3xl md:rounded-[3rem] overflow-hidden shadow-xl flex flex-row items-stretch">

          {/* LEFT SECTION */}
          <div
            onClick={() => setIsModalOpen(true)}
            className={`relative w-[56%] md:w-[58%] lg:w-3/5 bg-gradient-to-r ${theme.gradient} p-3 sm:p-5 md:p-7 lg:p-12 text-white flex flex-row justify-start sm:justify-center items-center gap-2 sm:gap-4 md:gap-5 lg:gap-7 cursor-pointer group`}
          >
            <div className="block absolute right-0 top-0 h-full w-[32px] sm:w-[60px] md:w-[80px] lg:w-[220px] pointer-events-none">
              <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="w-full h-full">
                <path d="M0,200 C120,200 80,0 200,0 L200,200 Z" fill="white" />
              </svg>
            </div>

            <a
              href="tel:+917887889306"
              aria-label="Call ePathshala at +91 7887889306"
              onClick={(e) => e.stopPropagation()}
              className="relative shrink-0 z-20 group/dial"
            >
              <div className="relative w-10 h-10 sm:w-14 sm:h-14 lg:w-28 lg:h-28 flex items-center justify-center">
                {/* Expanding Ring Wave 1 */}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full border-2 border-[#FFC107]/50 animate-ping"
                  style={{ animationDuration: "2.4s" }}
                />
                {/* Expanding Ring Wave 2 */}
                <span
                  aria-hidden="true"
                  className="absolute inset-2 rounded-full border border-white/40 animate-ping"
                  style={{ animationDuration: "2.4s", animationDelay: "0.9s" }}
                />
                {/* Layered Glass Dial */}
                <div className="relative w-10 h-10 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-24 lg:h-24 bg-[#062B5B]/60 rounded-full flex items-center justify-center backdrop-blur-md border-2 border-[#FFC107]/60 shadow-[0_0_28px_rgba(255,193,7,0.35)] group-hover/dial:scale-110 group-hover/dial:shadow-[0_0_38px_rgba(255,193,7,0.6)] transition-all duration-300">
                  <PhoneCall className={`w-4 h-4 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-10 lg:h-10 ${theme.phone} animate-phone-ring`} aria-hidden="true" />
                </div>
              </div>
            </a>

            <div className="relative z-10 min-w-0 text-left pr-6 sm:pr-12 md:pr-20 lg:pr-28">
              <div className="inline-block bg-white/10 backdrop-blur-sm text-white font-bold px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[9px] sm:text-xs mb-1.5 sm:mb-3 md:mb-4 border border-white/20 tracking-wider uppercase">
                ADMISSION OPEN
              </div>
              <h2 className="text-base sm:text-2xl md:text-[26px] lg:text-5xl font-extrabold mb-1 sm:mb-2 md:mb-3 leading-tight uppercase whitespace-nowrap">
                ENROLL <span className={theme.accent}>NOW</span>
              </h2>
              <p className="text-white/80 text-[10px] sm:text-xs md:text-sm lg:text-base max-w-md leading-snug">
                {"Limited Seats! Secure your child's future today."}
              </p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="w-[44%] md:w-[42%] lg:w-2/5 p-3 sm:p-5 md:p-6 lg:p-12 flex flex-col justify-center items-center text-center bg-white">
            <div className={`${theme.label} font-bold text-[9px] sm:text-xs lg:text-base tracking-[1px] sm:tracking-[2px] mb-1 sm:mb-2 uppercase`}>
              CALL / WHATSAPP
            </div>
            <a href="tel:+917887889306" className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-4 group/phone transition-all">
              <div className="text-[#062B5B] font-oswald font-extrabold text-[13px] sm:text-xl md:text-2xl lg:text-5xl tracking-tight group-hover/phone:text-[#1E5AA8] transition-colors whitespace-nowrap">
                +91 7887889306
              </div>
              <div className="flex w-6 h-6 sm:w-8 sm:h-8 lg:w-12 lg:h-12 shrink-0 rounded-full border-2 border-[#062B5B] items-center justify-center text-[#062B5B] rotate-[-45deg] group-hover/phone:rotate-0 group-hover/phone:border-[#1E5AA8] group-hover/phone:text-[#1E5AA8] transition-all duration-300">
                <ArrowRight size={20} className="w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6" />
              </div>
            </a>
          </div>

        </div>
      </div>

      <DemoClassModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default CTASection;