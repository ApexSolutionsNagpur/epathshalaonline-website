"use client";

import React from "react";
import { Tilt3DCard } from "@/components/ui/InteractiveEffects";

export type FeatureIconType = "video" | "clock" | "mentors" | "lightbulb";

interface HeroFeatureCardProps {
  title: string;
  iconType: FeatureIconType;
}

const THEME_CONFIG: Record<
  FeatureIconType,
  {
    strokeStart: string;
    strokeEnd: string;
    dropShadow: string;
    glow: string;
    iconBg: string;
  }
> = {
  video: {
    strokeStart: "#06b6d4",
    strokeEnd: "#2563eb",
    dropShadow: "drop-shadow(0 0 6px rgba(6,182,212,0.85))",
    glow: "group-hover:shadow-[0_12px_32px_-6px_rgba(6,182,212,0.45)]",
    iconBg: "from-cyan-50 to-blue-100/80",
  },
  clock: {
    strokeStart: "#8b5cf6",
    strokeEnd: "#3b82f6",
    dropShadow: "drop-shadow(0 0 6px rgba(139,92,246,0.85))",
    glow: "group-hover:shadow-[0_12px_32px_-6px_rgba(139,92,246,0.45)]",
    iconBg: "from-violet-50 to-blue-100/80",
  },
  mentors: {
    strokeStart: "#ec4899",
    strokeEnd: "#8b5cf6",
    dropShadow: "drop-shadow(0 0 6px rgba(236,72,153,0.85))",
    glow: "group-hover:shadow-[0_12px_32px_-6px_rgba(236,72,153,0.45)]",
    iconBg: "from-pink-50 to-purple-100/80",
  },
  lightbulb: {
    strokeStart: "#f97316",
    strokeEnd: "#facc15",
    dropShadow: "drop-shadow(0 0 6px rgba(249,115,22,0.85))",
    glow: "group-hover:shadow-[0_12px_32px_-6px_rgba(249,115,22,0.45)]",
    iconBg: "from-amber-50 to-orange-100/80",
  },
};

function Feature3DIcon({ type }: { type: FeatureIconType }) {
  switch (type) {
    case "video":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="vidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="vidLens" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect x="4" y="12" width="28" height="24" rx="6" fill="url(#vidGrad)" />
          <path d="M32 19L43 13V35L32 29V19Z" fill="#0EA5E9" />
          <circle cx="18" cy="24" r="6" fill="url(#vidLens)" />
          <circle cx="16" cy="22" r="2" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );
    case "clock":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="clkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A78BFA" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="19" fill="url(#clkGrad)" />
          <circle cx="24" cy="24" r="14" fill="#EEF2FF" />
          <path d="M24 14V24L31 28" stroke="#4F46E5" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx="24" cy="24" r="2.2" fill="#7C3AED" />
          <ellipse cx="18" cy="14" rx="5" ry="2" transform="rotate(-25 18 14)" fill="#FFFFFF" opacity="0.45" />
        </svg>
      );
    case "mentors":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="menGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F472B6" />
              <stop offset="100%" stopColor="#9333EA" />
            </linearGradient>
            <linearGradient id="menGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <circle cx="19" cy="16" r="6.5" fill="url(#menGrad1)" />
          <path d="M8 36C8 29.5 13 25 19 25C25 25 30 29.5 30 36" fill="url(#menGrad1)" />
          <circle cx="32" cy="18" r="5" fill="url(#menGrad2)" />
          <path d="M25 36C25 31 28.5 27.5 33 27.5C37.5 27.5 41 31 41 36" fill="url(#menGrad2)" opacity="0.9" />
        </svg>
      );
    case "lightbulb":
      return (
        <svg viewBox="0 0 48 48" className="w-8 h-8 drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id="bulbGrad" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="55%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
          </defs>
          <path
            d="M24 6C15.7 6 9 12.7 9 21C9 26.4 11.9 31.1 16.2 33.7C17.3 34.4 18 35.6 18 36.9V38H30V36.9C30 35.6 30.7 34.4 31.8 33.7C36.1 31.1 39 26.4 39 21C39 12.7 32.3 6 24 6Z"
            fill="url(#bulbGrad)"
          />
          <rect x="19" y="39" width="10" height="3.5" rx="1.5" fill="#9A3412" />
          <rect x="20.5" y="43.5" width="7" height="2.5" rx="1.2" fill="#7C2D12" />
          <ellipse cx="19" cy="15" rx="3.5" ry="2" transform="rotate(-30 19 15)" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );
  }
}

export default function HeroFeatureCard({ title, iconType }: HeroFeatureCardProps) {
  const theme = THEME_CONFIG[iconType];

  return (
    <Tilt3DCard maxTilt={8} className="h-full rounded-xl">
      <div
        className={`group relative h-full rounded-xl p-[2px] overflow-hidden bg-gray-100/90 shadow-sm transition-shadow duration-300 ${theme.glow}`}
      >
        {/* Start-to-End Travelling SVG Border (Top -> Right -> Bottom -> Left) */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{ filter: theme.dropShadow }}
        >
          <defs>
            <linearGradient id={`border-grad-${iconType}`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={theme.strokeStart} />
              <stop offset="100%" stopColor={theme.strokeEnd} />
            </linearGradient>
          </defs>
          <rect
            x="1.5"
            y="1.5"
            width="calc(100% - 3px)"
            height="calc(100% - 3px)"
            rx="11"
            fill="none"
            stroke={`url(#border-grad-${iconType})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="28 72"
            className="animate-border-travel"
          />
        </svg>

        {/* Inner Card Surface */}
        <div
          className="relative z-10 h-full bg-white rounded-[10px] p-4 flex flex-col items-center text-center gap-3"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className={`bg-gradient-to-br ${theme.iconBg} p-2.5 rounded-xl shadow-inner transition-transform duration-300 group-hover:-translate-y-1.5 group-hover:rotate-3`}
            style={{ transform: "translateZ(20px)" }}
          >
            <Feature3DIcon type={iconType} />
          </div>
          <p
            className="text-[11px] md:text-xs font-bold text-[#0B3C5D] leading-tight px-1 uppercase tracking-tight"
            style={{ transform: "translateZ(12px)" }}
          >
            {title}
          </p>
        </div>
      </div>
    </Tilt3DCard>
  );
}
