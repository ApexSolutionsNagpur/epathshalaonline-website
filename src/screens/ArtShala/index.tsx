import React from 'react';
import HeroSection from './sections/HeroSection';
import ExperienceSection from './sections/ExperienceSection';
import ProgramsSection from './sections/ProgramsSection';
import WhyChooseSection from './sections/WhyChooseSection';
import StatsSection from './sections/StatsSection';
import CTASection from '@/components/EnrollCTA/CTASection';
import { MotionReveal } from '@/components/ui/MotionPrimitives';

export default function ArtShalaScreen() {
  return (
    <div className="font-heading overflow-x-hidden selection:bg-pink-100 selection:text-[#ff4f87]">
      <HeroSection />
      <MotionReveal direction="up" distance={24}><ExperienceSection /></MotionReveal>
      <MotionReveal direction="up" distance={24}><ProgramsSection /></MotionReveal>
      <MotionReveal direction="up" distance={20}><StatsSection /></MotionReveal>
      <MotionReveal direction="up" distance={24}><WhyChooseSection /></MotionReveal>
      <MotionReveal direction="up" distance={24}><CTASection /></MotionReveal>
    </div>
  );
}
