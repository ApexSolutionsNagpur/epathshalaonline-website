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
    <section className="fixed bottom-0 left-0 right-0 z-50 md:relative md:bottom-auto py-0 md:py-12 md:px-14 bg-white md:bg-transparent shadow-[0_-10px_20px_rgba(0,0,0,0.1)] md:shadow-none">

      {/* ── MOBILE BAR ── */}
      <div className="flex md:hidden w-full min-h-[64px]">
        {/* Enroll Now */}
        <button
          onClick={() => setIsModalOpen(true)}
          className={`flex-1 bg-gradient-to-r ${theme.gradient} flex flex-col items-center justify-center py-3 px-4 gap-0.5 active:brightness-90 transition-all`}
        >
          <span className="text-white/75 text-[9px] font-bold uppercase tracking-widest leading-none">
            Admission Open
          </span>
          <span className="text-white font-extrabold text-[15px] uppercase leading-tight tracking-wide">
            Enroll <span className={theme.accent}>Now</span>
          </span>
        </button>

        {/* Divider */}
        <div className="w-px bg-white/20 self-stretch" />

        {/* Call */}
        <a
          href="tel:+917887889306"
          className="flex-1 bg-white flex flex-col items-center justify-center py-3 px-4 gap-0.5 active:bg-gray-50 transition-all"
        >
          <span className="text-gray-400 text-[9px] font-bold uppercase tracking-widest leading-none">
            Call / WhatsApp
          </span>
          <span className="text-[#062B5B] font-extrabold text-[13px] tracking-tight leading-tight whitespace-nowrap">
            +91 78878 89306
          </span>
        </a>
      </div>

      {/* ── DESKTOP CARD ── */}
      <div className="hidden md:block">
        <div className="relative bg-white md:border-2 md:rounded-[3rem] overflow-hidden shadow-xl flex md:flex-row items-stretch">

          {/* LEFT SECTION */}
          <div
            onClick={() => setIsModalOpen(true)}
            className={`relative md:w-3/5 bg-gradient-to-r ${theme.gradient} md:p-12 text-white flex md:flex-row justify-center items-center cursor-pointer group`}
          >
            <div className="absolute right-0 top-0 h-full w-[220px]">
              <svg viewBox="0 0 200 200" preserveAspectRatio="none" className="w-full h-full">
                <path d="M0,200 C120,200 80,0 200,0 L200,200 Z" fill="white" />
              </svg>
            </div>

            <a
              href="tel:+917887889306"
              aria-label="Call ePathshala at +91 7887889306"
              onClick={(e) => e.stopPropagation()}
              className="absolute left-28 z-20 group/dial"
            >
              <div className="relative w-28 h-28 flex items-center justify-center">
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
                <div className="relative w-24 h-24 bg-[#062B5B]/60 rounded-full flex items-center justify-center backdrop-blur-md border-2 border-[#FFC107]/60 shadow-[0_0_28px_rgba(255,193,7,0.35)] group-hover/dial:scale-110 group-hover/dial:shadow-[0_0_38px_rgba(255,193,7,0.6)] transition-all duration-300">
                  <PhoneCall className={`w-10 h-10 ${theme.phone} animate-phone-ring`} aria-hidden="true" />
                </div>
              </div>
            </a>

            <div className="relative z-10 pl-20 px-20">
              <div className="inline-block bg-white/10 backdrop-blur-sm text-white font-bold px-3 py-1 rounded-full text-xs mb-4 border border-white/20 tracking-wider uppercase">
                ADMISSION OPEN
              </div>
              <h2 className="text-5xl font-extrabold mb-3 leading-tight uppercase">
                ENROLL <span className={theme.accent}>NOW</span>
              </h2>
              <p className="text-white/80 text-base max-w-md">
                {"Limited Seats! Secure your child's future today."}
              </p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="md:w-2/5 md:p-12 flex flex-col justify-center items-center text-center bg-white">
            <div className={`${theme.label} font-bold text-base tracking-[2px] mb-2 uppercase`}>
              CALL / WHATSAPP
            </div>
            <a href="tel:+917887889306" className="flex items-center gap-4 group/phone transition-all">
              <div className="text-[#062B5B] font-oswald font-extrabold text-5xl tracking-tight group-hover/phone:text-[#1E5AA8] transition-colors">
                +91 7887889306
              </div>
              <div className="flex w-12 h-12 rounded-full border-2 border-[#062B5B] items-center justify-center text-[#062B5B] rotate-[-45deg] group-hover/phone:rotate-0 group-hover/phone:border-[#1E5AA8] group-hover/phone:text-[#1E5AA8] transition-all duration-300">
                <ArrowRight size={20} className="w-6 h-6" />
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