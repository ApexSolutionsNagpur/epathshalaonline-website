"use client";

import React from "react";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  return (
    <a
      href="https://wa.me/917887889306?text=Hello!%20may%20i%20know%20more%20about%20ePathshala%20Online%20School"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      style={{
        right: "max(16px, env(safe-area-inset-right))",
        bottom: "max(84px, calc(env(safe-area-inset-bottom) + 76px))",
      }}
      className="group fixed z-50 flex items-center justify-center"
    >
      {/* Pulse Orbit Ring 1 */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/40 animate-ping"
        style={{ animationDuration: "2.6s" }}
      />
      {/* Pulse Orbit Ring 2 */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1.5 rounded-full border border-[#25D366]/50 animate-ping"
        style={{ animationDuration: "2.6s", animationDelay: "1.1s" }}
      />

      {/* Main Button */}
      <span className="relative z-10 w-13 h-13 md:w-14 md:h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_28px_rgba(37,211,102,0.45)] group-hover:shadow-[0_12px_36px_rgba(37,211,102,0.65)] group-hover:scale-110 group-hover:-translate-y-1 transition-all duration-300 animate-bounce-slow">
        <FaWhatsapp className="w-7 h-7 md:w-8 md:h-8" aria-hidden="true" />
      </span>

      {/* Tooltip */}
      <span className="pointer-events-none absolute right-full mr-3.5 bg-white text-[#0B3C5D] px-3.5 py-2 rounded-xl text-xs font-bold shadow-xl border border-gray-100 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap hidden md:block">
        Chat with us on WhatsApp
      </span>
    </a>
  );
};

export default WhatsAppButton;
