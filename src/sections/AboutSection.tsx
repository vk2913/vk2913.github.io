import React from 'react';
import { AnimatedText } from '../components/AnimatedText';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { GlassAmbientMatrix } from '../components/GlassAmbientMatrix';
import { GlowingRidges } from '../components/GlowingRidges';

interface AboutSectionProps {
  onContactClick: () => void;
}

const ABOUT_COPY =
  "I'm Vishal — creative video director and AI systems builder behind @vkworks.io. I engineer multi-agent systems, AI automations, company AI brains, and brand GEO/SEO pipelines while directing striking 3D and AI commercial films. Let's build something unforgettable!";

export const AboutSection: React.FC<AboutSectionProps> = ({
  onContactClick,
}) => {
  return (
    <section
      id="about"
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 overflow-hidden"
    >
      {/* Rolling iridescent folded-silk ridges ripple layer */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <GlowingRidges opacity={0.45} />
      </div>

      {/* Subtle architectural frosted-glass facet field */}
      <GlassAmbientMatrix className="absolute inset-0 z-0 opacity-65" />

      {/* Top-left: Moon icon */}
      <div className="pointer-events-none absolute z-10 top-[4%] left-[1%] sm:left-[2%] md:left-[4%]">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/moon_icon.11395d36.png"
            alt=""
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain select-none"
          />
        </FadeIn>
      </div>

      {/* Bottom-left: 3D object */}
      <div className="pointer-events-none absolute z-10 bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/p59_1.4659672e.png"
            alt=""
            className="w-[100px] sm:w-[140px] md:w-[180px] h-auto object-contain select-none"
          />
        </FadeIn>
      </div>

      {/* Top-right: Lego icon */}
      <div className="pointer-events-none absolute z-10 top-[4%] right-[1%] sm:right-[2%] md:right-[4%]">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/lego_icon-1.703bb594.png"
            alt=""
            className="w-[120px] sm:w-[160px] md:w-[210px] h-auto object-contain select-none"
          />
        </FadeIn>
      </div>

      {/* Bottom-right: 3D group */}
      <div className="pointer-events-none absolute z-10 bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <img
            src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
            alt=""
            className="w-[130px] sm:w-[170px] md:w-[220px] h-auto object-contain select-none"
          />
        </FadeIn>
      </div>

      {/* Center Content */}
      <div className="pointer-events-none relative z-20 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight text-center"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
            >
              About me
            </h2>
          </FadeIn>

          <AnimatedText
            text={ABOUT_COPY}
            className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[600px]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <FadeIn delay={0.15} y={20}>
          <div className="pointer-events-auto">
            <ContactButton onClick={onContactClick} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
