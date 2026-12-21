import React from 'react';
import Hero from './sections/Hero';
import FeatureStrip from './sections/FeatureStrip';
import Programs from './sections/Programs';
import StatsStrip from './sections/StatsStrip';
import WhyChoose from './sections/WhyChoose';
import AdmissionCTA from '@/components/EnrollCTA/CTASection';
import { MotionReveal } from '@/components/ui/MotionPrimitives';

export default function AIRoboticsShalaScreen() {
  return (
    <div className="font-body overflow-x-hidden">
      <Hero />
      <MotionReveal direction="up" distance={20}><FeatureStrip /></MotionReveal>
      <MotionReveal direction="up" distance={24}><Programs /></MotionReveal>
      <MotionReveal direction="up" distance={20}><StatsStrip /></MotionReveal>
      <MotionReveal direction="up" distance={24}><WhyChoose /></MotionReveal>
      <MotionReveal direction="up" distance={24}><AdmissionCTA /></MotionReveal>
    </div>
  );
}
