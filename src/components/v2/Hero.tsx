import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GraduationCap } from 'lucide-react';
import DemoClassModal from './DemoClassModal';
import { MotionReveal, MagneticButton, ParallaxLayer } from '@/components/ui/MotionPrimitives';
import HeroFeatureCard, { type FeatureIconType } from './HeroFeatureCard';

const Hero = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const words = ["POSSIBLE", "REALITY", "ACHIEVABLE"];
  const typingSpeed = 150;
  const deletingSpeed = 75;
  const pauseDuration = 2000;

  React.useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[wordIndex];

      if (!isDeleting) {
        setDisplayText(currentWord.substring(0, displayText.length + 1));
        if (displayText === currentWord) {
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        setDisplayText(currentWord.substring(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    };

    const timeout = setTimeout(
      handleTyping,
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, wordIndex]);

  return (
    <section className="relative bg-[#F5F7FA] overflow-hidden">
      {/* Background Image for Desktop */}
      <div className="absolute inset-0 hidden md:block">
        <Image
          src="/images/herosection.webp"
          alt=""
          fill
          priority
          quality={85}
          className="object-cover object-center"
          sizes="100vw"
        />
      </div>

      {/* Top Image for Mobile */}
      <div className="md:hidden w-full relative z-10">
        <Image
          src="/images/mobillehero.webp"
          alt="Hero Banner"
          width={1030}
          height={1526}
          priority
          quality={80}
          className="w-full h-auto"
          sizes="100vw"
        />
        {/* Transparent Clickable Area for Enroll Now on Mobile */}
        {/* <button
          onClick={() => setIsModalOpen(true)}
          className="absolute bottom-16 left-20 w-fit   cursor-pointer font-body bg-[#FFC107] hover:bg-[#E0A800] text-[#1F2937] font-bold py-4 uppercase px-12 rounded-2xl shadow-lg hover:scale-105 transition-all duration-300 text-center text-lg"
        >
          Enroll Now
        </button> */}

        <div className="relative h-full flex items-end justify-end z-50 ">
          <div className="absolute bottom-8 right-2 group">
            {/* Outer Gradient Card */}
            <div className="bg-gradient-to-br from-[#00A8A8] to-[#1E5AA8] p-2 pr-2 rounded-[1.5rem] shadow-2xl transform hover:scale-105 transition-all duration-500">
              <div className="bg-white rounded-[1.5rem] p-6  flex items-center gap-5">
                {/* Icon Container */}
                <div className="">
                  <GraduationCap className="w-10 h-10 text-[#0B3C5D]" />
                </div>

                {/* Text Content */}
                <div>
                  <div className="text-[#0B3C5D] font-extrabold text-xl leading-tight tracking-tight uppercase">
                    Flexible <br /> Learning
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-[#005F6B] font-bold text-xs">
                    <span className="w-4 h-[2px] bg-[#005F6B]"></span>
                    BETTER FUTURE
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Glow */}
            <div className="absolute -inset-4 bg-[#00A8A8]/20 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
          </div>
        </div>
      </div>

      <div className="hidden md:block relative z-20 px-4  md:px-14 py-8 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}
          <div className="space-y-8 relative z-10 text-center lg:text-left">
            <MotionReveal direction="up" distance={20} duration={650}>
              <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-[#0B3C5D] leading-[1.1] tracking-tight">
                हर सपना है ... <br />
                <span className="text-transparent md:text-8xl bg-clip-text bg-gradient-to-r from-[#1E5AA8] to-[#00A8A8] relative inline-block min-h-[1.1em] leading-tight">
                  {displayText || "\u00A0"}
                  <span className="absolute -right-2 top-1/2 -translate-y-1/2 h-[0.8em] w-[4px] bg-[#00A8A8] animate-pulse"></span>
                </span>
              </h1>
            </MotionReveal>

            <MotionReveal direction="up" distance={18} delay={120} duration={650}>
              <p className="font-body text-lg md:text-2xl text-[#1F2937] font-bold leading-relaxed">
                सही <span className="text-[#1E5AA8] font-bold">Education</span> से आज का <span className="text-[#00A8A8] font-bold">Focus</span>
                <br />
                कल का <span className="text-[#00A8A8] font-bold">Champion</span> बनाता है।
              </p>
            </MotionReveal>

            {/* Feature Cards Row */}
            <div className="pt-2 grid grid-cols-2 md:grid-cols-4 gap-4">
              {(
                [
                  { iconType: "video", title: "Live Classes Expert Faculty" },
                  { iconType: "clock", title: "Flexible Learning Anytime" },
                  { iconType: "mentors", title: "Personalized Mentorship" },
                  { iconType: "lightbulb", title: "Future Ready Skills & Values" },
                ] as { iconType: FeatureIconType; title: string }[]
              ).map((card, i) => (
                <MotionReveal key={i} delay={180 + i * 70} direction="up" distance={16} className="h-full">
                  <HeroFeatureCard title={card.title} iconType={card.iconType} />
                </MotionReveal>
              ))}
            </div>

            <MotionReveal direction="up" distance={16} delay={360}>
              <div className="flex flex-col sm:flex-row gap-4 pt-4 max-md:pb-4 justify-center lg:justify-start">
                <MagneticButton
                  onClick={() => setIsModalOpen(true)}
                  className="cursor-pointer font-body bg-[#FFC107] hover:bg-[#E0A800] text-[#1F2937] font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-xl text-center text-base"
                >
                  Enroll Now
                </MagneticButton>
                <Link
                  href="/#academic-programs"
                  className="font-body bg-white/95 border-2 border-[#1E5AA8] text-[#1E5AA8] hover:bg-blue-50 font-bold py-4 px-8 rounded-2xl shadow-lg hover:scale-[1.03] transition-all duration-300 text-center text-base"
                >
                  Explore More
                </Link>
              </div>
            </MotionReveal>
          </div>

          {/* Right Content - Floating Card */}
          <div className="relative h-full hidden lg:flex items-end justify-end z-50">
            <ParallaxLayer speed={-0.06} className="absolute -bottom-20 right-0 group">
              {/* Outer Gradient Card */}
              <div className="bg-gradient-to-br from-[#00A8A8] to-[#1E5AA8] p-2 pr-2 rounded-[1.5rem] shadow-2xl transform hover:scale-105 transition-all duration-500">
                <div className="bg-white rounded-[1.5rem] p-6  flex items-center gap-5">
                  {/* Icon Container */}
                  <div className="">
                    <GraduationCap className="w-10 h-10 text-[#0B3C5D]" />
                  </div>

                  {/* Text Content */}
                  <div>
                    <div className="text-[#0B3C5D] font-extrabold text-xl leading-tight tracking-tight uppercase">
                      Flexible <br /> Learning
                    </div>
                    <div className="flex items-center gap-2 mt-1 text-[#00A8A8] font-bold text-xs">
                      <span className="w-4 h-[2px] bg-[#00A8A8]"></span>
                      BETTER FUTURE
                    </div>
                  </div>
                </div>
              </div>

              {/* Decorative Glow */}
              <div className="absolute -inset-4 bg-[#00A8A8]/20 rounded-[2.5rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
            </ParallaxLayer>
          </div>
        </div>
      </div>

      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-[#20C997] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-[#1E5AA8] rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      {/* Modal */}
      <DemoClassModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default Hero;
