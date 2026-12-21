import HeroSection from "./component/HeroSection";
import OurCoachSection from "./component/OurCoachSection";
import WhoWeAreSection from "./component/WhoWeAre";
import SectionContainer from "@/components/SectionContainer";
import WhyJoinSectionScreen from "./component/WhyJoinSection";
import GetStartedSectionScreen from "./component/GetStartedSection";
import { MotionReveal } from "@/components/ui/MotionPrimitives";

export default function AboutPage() {
    return (
        <>
            <HeroSection />
            <SectionContainer>
                <MotionReveal direction="up" distance={24}>
                    <WhoWeAreSection />
                </MotionReveal>
                <MotionReveal direction="up" distance={24}>
                    <OurCoachSection />
                </MotionReveal>
                <MotionReveal direction="up" distance={24}>
                    <WhyJoinSectionScreen />
                </MotionReveal>
            </SectionContainer>
            <MotionReveal direction="up" distance={24}>
                <GetStartedSectionScreen />
            </MotionReveal>
        </>
    )}