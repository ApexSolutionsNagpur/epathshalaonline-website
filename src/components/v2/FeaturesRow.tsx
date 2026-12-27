"use client";

import React, { useEffect, useRef, useState } from "react";
import { Calendar, FileText, CheckSquare, MessageCircle } from "lucide-react";

const FeaturesRow = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: <Calendar className="w-6 h-6 md:w-8 md:h-8 text-white" />, label: "Daily Class Schedule" },
    { icon: <FileText className="w-6 h-6 md:w-8 md:h-8 text-white" />, label: "Assignment Calendar" },
    { icon: <CheckSquare className="w-6 h-6 md:w-8 md:h-8 text-white" />, label: "Assessment Schedule" },
    { icon: <MessageCircle className="w-6 h-6 md:w-8 md:h-8 text-white" />, label: "Regular Feedback" },
  ];

  return (
    <div
      ref={sectionRef}
      className="bg-[#0B3C5D] py-5 md:py-4 relative z-20 shadow-xl border-y border-white/10 mt-4 mb-8 md:my-0 max-md:rounded-4xl overflow-hidden"
    >
      {/* Subtle Horizontal Gradient Light Sweep */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-300/15 to-transparent blur-xl animate-strip-sweep"
      />

      <div className="px-4 sm:px-6 lg:px-16 xl:px-32 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 divide-y divide-white/10 md:divide-y-0">
          {features.map((feature, index) => (
            <div
              key={index}
              className="relative min-w-0 flex items-center px-3 py-3.5 md:p-6"
            >
              <div className="flex items-center gap-3.5 w-full min-w-0">
                {/* Static Icon Container */}
                <div className="w-11 h-11 md:w-14 md:h-14 bg-white/10 rounded-2xl shadow-lg border border-white/10 backdrop-blur-sm shrink-0 flex items-center justify-center">
                  <div className="text-white">{feature.icon}</div>
                </div>

                {/* Animated Text Label */}
                <span
                  className="text-white font-bold text-xs md:text-sm leading-tight uppercase tracking-wide transition-all duration-600 ease-out break-words"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? "translateY(0px)" : "translateY(10px)",
                    transitionDelay: `${index * 95}ms`,
                  }}
                >
                  {feature.label}
                </span>
              </div>

              {/* Animated Desktop Divider (Top to Bottom) */}
              {index < features.length - 1 && (
                <div className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2">
                  <div
                    className="w-[1px] h-10 bg-gradient-to-b from-transparent via-white/30 to-transparent origin-top transition-all duration-700 ease-out"
                    style={{
                      opacity: visible ? 1 : 0,
                      transform: visible ? "scaleY(1)" : "scaleY(0)",
                      transitionDelay: `${120 + index * 95}ms`,
                    }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesRow;
