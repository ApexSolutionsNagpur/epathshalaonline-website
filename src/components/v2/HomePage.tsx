"use client";

import React from 'react';
import Hero from './Hero';
import RecognizedSchool from './RecognizedSchool';
import FeaturesRow from './FeaturesRow';
import DiscoverExcellence from './DiscoverExcellence';
import AcademicPrograms from './AcademicPrograms';
import SuccessSection from './SuccessSection';
import Stats from './Stats';
import Testimonials from './Testimonials';
import AdmissionsOpen from './AdmissionsOpen';
import FacilitiesSection from './FacilitiesSection';
import DemoClassModal from './DemoClassModal';
import { useFirstScrollPopup } from '@/hooks/useFirstScrollPopup';
import CTASection from '../EnrollCTA/CTASection';
import { MotionReveal, ScrollProgressBar } from '@/components/ui/MotionPrimitives';

const HomePageV2 = () => {
  const { isOpen, closeModal } = useFirstScrollPopup(500);

  return (
    <div className="font-sans antialiased text-[#1F2937] bg-[#F5F7FA] min-h-screen">
      <ScrollProgressBar />
      <main className="overflow-x-hidden">
        <Hero />
        <MotionReveal direction="up" distance={20}>
          <FeaturesRow />
        </MotionReveal>
        <MotionReveal direction="up" distance={24}>
          <DiscoverExcellence />
        </MotionReveal>
        <div id="admissions">
          <MotionReveal direction="up" distance={24}>
            <AdmissionsOpen />
          </MotionReveal>
        </div>
        <MotionReveal direction="up" distance={24}>
          <RecognizedSchool />
        </MotionReveal>
        <MotionReveal direction="up" distance={24}>
          <SuccessSection />
        </MotionReveal>
        <AcademicPrograms />
        <MotionReveal direction="up" distance={24}>
          <FacilitiesSection />
        </MotionReveal>
        <Stats />
        <MotionReveal direction="up" distance={24}>
          <Testimonials />
        </MotionReveal>
        <MotionReveal direction="up" distance={24}>
          <CTASection />
        </MotionReveal>
      </main>
      <DemoClassModal isOpen={isOpen} onClose={closeModal} />
    </div>
  );
};

export default HomePageV2;
