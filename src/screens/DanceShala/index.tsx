'use client';
import React from 'react';
import HeroSection from './sections/HeroSection';
import FeatureStrip from './sections/FeatureStrip';
import ProgramsSection from './sections/ProgramsSection';
import StatsSection from './sections/StatsSection';
import WhyChooseSection from './sections/WhyChooseSection';
import CTASection from '@/components/EnrollCTA/CTASection';
import { MotionReveal } from '@/components/ui/MotionPrimitives';

const DanceShalaScreen = () => {
  return (
    <div className="font-body selection:bg-dance-peach selection:text-dance-orange">
      <HeroSection />
      <MotionReveal direction="up" distance={20}><FeatureStrip /></MotionReveal>
      <MotionReveal direction="up" distance={24}><ProgramsSection /></MotionReveal>
      <MotionReveal direction="up" distance={20}><StatsSection /></MotionReveal>
      <div className='overflow-hidden bg-cover bg-center bg-no-repeat ' style={{ backgroundImage: "url('/images/danceshala/whychooseimg.webp')" }} >
        <MotionReveal direction="up" distance={24}><WhyChooseSection /></MotionReveal>
        <MotionReveal direction="up" distance={24}><CTASection /></MotionReveal>
      </div>
    </div>
  );
};

export default DanceShalaScreen;

