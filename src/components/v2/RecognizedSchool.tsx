"use client";

import React from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { TextRevealWords } from '@/components/ui/InteractiveEffects';

const RecognizedSchool = () => {
  return (
    <section className=" py-8 md:py-12 px-4 md:px-14 overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#1E5AA8] rounded-full blur-3xl opacity-20 -mr-32 -mt-32"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00A8A8] rounded-full blur-3xl opacity-20 -ml-32 -mb-32"></div>

      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-4xl font-extrabold text-black font-heading leading-tight max-w-4xl mx-auto text-[#0B3C5D] ">
            {"Welcome to India's "} <span className="text-[#1E5AA8]">{"First & Only"}</span> {"Recognized Online School"}
          </h2>
          <div className="w-24 h-1.5 bg-[#FFC107] mx-auto mt-8 rounded-full"></div>
        </div>
        <MotionReveal direction="up" distance={24} className="max-w-5xl mx-auto">
          <div className="relative group">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/recognizedschool.webp"
                alt="School Environment"
                width={1623}
                height={969}
                className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 85vw, 1024px"
              />
              {/* Overlay Content */}
              <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center p-6 md:p-10 text-center">
                <h3 className="text-white font-heading text-xl md:text-5xl font-extrabold leading-tight mb-6 md:mb-8 drop-shadow-lg uppercase italic">
                  <TextRevealWords text="THIS IS HOW A SCHOOL" delayStepMs={65} />{" "}
                  <span className="text-[#FFC107]">
                    <TextRevealWords text="SHOULD BE" delayStepMs={75} />
                  </span>
                </h3>

                {/* Play Button with Subtle Pulse & Glow */}
                <div className="relative flex items-center justify-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-white/25 animate-ping"
                    style={{ animationDuration: "2.4s" }}
                  />
                  <button
                    aria-label="Play introduction video"
                    className="relative z-10 w-16 h-16 md:w-20 md:h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border-2 border-white/60 shadow-[0_0_28px_rgba(255,255,255,0.4)] hover:bg-white hover:text-[#0B3C5D] hover:scale-110 transition-all duration-300 cursor-pointer"
                  >
                    <Play size={30} fill="currentColor" aria-hidden="true" className="ml-0.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Background Accent Card Effect */}
            <div className="absolute -inset-4 border-2 border-[#00A8A8]/30 rounded-[2.5rem] -z-10 group-hover:scale-[1.03] transition-transform duration-500"></div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
};

export default RecognizedSchool;
