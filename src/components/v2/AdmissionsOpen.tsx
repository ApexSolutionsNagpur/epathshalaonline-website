"use client";

import React from "react";

const ANNOUNCEMENTS = [
  "✦ ADMISSIONS OPEN FOR 2026–27",
  "✦ NURSERY TO GRADE 8",
  "✦ ENROLLMENT NOW OPEN",
  "✦ EXPLORE ePATHSHALA",
];

const AdmissionsOpen = () => {
  const tickerItems = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <div className="w-full overflow-hidden">
      <div className="group relative w-full h-12 md:h-14 flex items-center bg-gradient-to-r from-[#EAB308] via-[#FDE047] to-[#D97706] border-y border-[#92400E]/30 shadow-sm overflow-hidden">
        <div
          className="flex shrink-0 items-center whitespace-nowrap animate-marquee-smooth group-hover:[animation-play-state:paused]"
          style={{ animationDuration: "22s" }}
        >
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center shrink-0" aria-hidden={dupIndex === 1}>
              {tickerItems.map((item, idx) => (
                <span
                  key={`${dupIndex}-${idx}`}
                  className="mx-5 md:mx-8 font-heading text-xs md:text-sm font-extrabold tracking-widest uppercase text-[#0B3C5D]"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdmissionsOpen;
