import React from 'react';
import Hero from './sections/Hero';
import FeatureStrip from './sections/FeatureStrip';
import Programs from './sections/Programs';
import StatsCounter from './sections/StatsCounter';
import WhyChoose from './sections/WhyChoose';
import CTASection from '@/components/EnrollCTA/CTASection';
import { MotionReveal } from '@/components/ui/MotionPrimitives';

export default function SportsShalaScreen() {
  return (
    <div className="font-body overflow-x-hidden">
      <Hero />
      <MotionReveal direction="up" distance={20}><FeatureStrip /></MotionReveal>
      <MotionReveal direction="up" distance={24}><Programs /></MotionReveal>
      <MotionReveal direction="up" distance={20}><StatsCounter /></MotionReveal>
      <MotionReveal direction="up" distance={24}><WhyChoose /></MotionReveal>
      <MotionReveal direction="up" distance={24}><CTASection /></MotionReveal>
    </div>
  );
}
