"use client";

import React, { useEffect, useRef, useState } from "react";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 255, 255, 0.32)",
  radius = 350,
}: SpotlightCardProps & { radius?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-[5]"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(${radius}px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 80%)`,
        }}
      />
      {children}
    </div>
  );
}

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

export function Tilt3DCard({
  children,
  className = "",
  maxTilt = 8,
}: Tilt3DCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState("perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateX = ((0.5 - py) * maxTilt * 2).toFixed(2);
    const rotateY = ((px - 0.5) * maxTilt * 2).toFixed(2);
    setTransform(`perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(12px)`);
    setGlare({ x: px * 100, y: py * 100, opacity: 0.18 });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)");
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
      style={{
        transform,
        transition: "transform 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        transformStyle: "preserve-3d",
      }}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.65), transparent 55%)`,
        }}
      />
    </div>
  );
}

interface ImageRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageReveal({ children, className = "", delay = 0 }: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.01, rootMargin: "0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${className}`}
      style={{
        clipPath: revealed ? "inset(0% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
        transform: revealed ? "scale(1)" : "scale(1.06)",
        opacity: revealed ? 1 : 0.2,
        transition: `clip-path 800ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, transform 900ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms, opacity 600ms ease ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

interface InfiniteMarqueeProps {
  children: React.ReactNode;
  speedSeconds?: number;
  className?: string;
  pauseOnHover?: boolean;
}

export function InfiniteMarquee({
  children,
  speedSeconds = 32,
  className = "",
  pauseOnHover = true,
}: InfiniteMarqueeProps) {
  return (
    <div className={`group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] ${className}`}>
      <div
        className={`flex shrink-0 gap-6 py-2 animate-marquee-smooth ${pauseOnHover ? "group-hover:[animation-play-state:paused]" : ""}`}
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}

interface TextRevealWordsProps {
  text: string;
  className?: string;
  delayStepMs?: number;
}

export function TextRevealWords({
  text,
  className = "",
  delayStepMs = 55,
}: TextRevealWordsProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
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
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");

  return (
    <span ref={ref} className={`inline-block [perspective:600px] ${className}`}>
      {words.map((word, i) => (
        <span
          key={i}
          className="inline-block mr-[0.25em] transition-all duration-600 ease-out"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible
              ? "rotateX(0deg) translateZ(0px) translateY(0px)"
              : "rotateX(-35deg) translateZ(-24px) translateY(12px)",
            transformOrigin: "bottom center",
            transitionDelay: `${i * delayStepMs}ms`,
          }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}

interface DraggableCardProps {
  children: React.ReactNode;
  className?: string;
  maxDrag?: number;
}

export function DraggableCard({
  children,
  className = "",
  maxDrag = 90,
}: DraggableCardProps) {
  const [dragging, setDragging] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const startRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startRef.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const rawX = e.clientX - startRef.current.x;
    const rawY = e.clientY - startRef.current.y;
    const x = Math.max(-maxDrag, Math.min(maxDrag, rawX));
    const y = Math.max(-maxDrag, Math.min(maxDrag, rawY));
    setOffset({ x, y });
  };

  const handlePointerEnd = () => {
    if (!dragging) return;
    setDragging(false);
    setOffset({ x: 0, y: 0 });
  };

  const rotateZ = (offset.x * 0.08).toFixed(2);
  const rotateY = (offset.x * 0.12).toFixed(2);
  const rotateX = (-offset.y * 0.12).toFixed(2);

  return (
    <div
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      className={`select-none touch-pan-y ${dragging ? "cursor-grabbing z-30" : "cursor-grab"} ${className}`}
      style={{
        transform: dragging
          ? `perspective(1100px) translate3d(${offset.x}px, ${offset.y}px, 20px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg) scale(1.03)`
          : "perspective(1100px) translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)",
        transition: dragging
          ? "none"
          : "transform 520ms cubic-bezier(0.34, 1.56, 0.64, 1)",
        willChange: dragging ? "transform" : "auto",
      }}
    >
      {children}
    </div>
  );
}
