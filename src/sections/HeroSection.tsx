import React from 'react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';
import NeonGlyphs from '../components/NeonGlyphs';
import GlyphMoundVoiceInput from '../components/ui/glyph-mound-voice-input';
import { ShaderAnimation } from '../components/ui/shader-animation';
import { VaporType } from '../components/VaporType';

interface HeroSectionProps {
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  return (
    <section
      className="relative h-screen w-full flex flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Subtle Three.js Shader rings accent masked softly around center */}
      <div
        className="pointer-events-none absolute inset-0 z-0 mix-blend-screen"
        style={{
          maskImage:
            'radial-gradient(circle at 50% 52%, rgba(0,0,0,0.85) 0%, transparent 62%)',
          WebkitMaskImage:
            'radial-gradient(circle at 50% 52%, rgba(0,0,0,0.85) 0%, transparent 62%)',
        }}
      >
        <ShaderAnimation opacity={0.18} />
      </div>

      {/* 3D WebGL2 NeonGlyphs atmospheric depth plane behind portrait */}
      <div className="absolute inset-0 z-0">
        <NeonGlyphs
          colors={['#646973', '#BBCCD7', '#a6f3fa', '#d351b6', '#5aaef0']}
          cellSize={18}
          depth={10}
          tilt={28}
          turn={0}
          perspective={62}
          sway={0.45}
          speed={0.14}
          density={0.075}
          trails={0.22}
          glow={0.65}
          scramble={0.45}
          brightness={0.9}
          fade={0.85}
          aberration={0.45}
          opacity={0.34}
          mouseInteraction={true}
          burstOnClick={true}
        />
      </div>

      {/* Top Content: Navbar + Hero Heading */}
      <div className="relative z-20 w-full pointer-events-none">
        <FadeIn delay={0} y={-20}>
          <nav className="pointer-events-auto flex w-full items-center justify-between px-6 md:px-10 pt-6 md:pt-8">
            <a
              href="#about"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              About
            </a>
            <a
              href="#services"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              Services
            </a>
            <a
              href="#projects"
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200"
            >
              Projects
            </a>
            <button
              type="button"
              onClick={onContactClick}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] hover:opacity-70 transition-opacity duration-200 cursor-pointer bg-transparent border-0"
            >
              Contact
            </button>
          </nav>
        </FadeIn>

        <div className="overflow-hidden px-4 md:px-8">
          <FadeIn delay={0.15} y={40}>
            <h1 className="font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-center text-[11.2vw] sm:text-[12.2vw] md:text-[13.2vw] lg:text-[13.8vw] mt-6 sm:mt-4 md:-mt-4 select-none">
              <span className="hero-heading">Hi, i&apos;m </span>
              <VaporType text="vishal" className="pointer-events-auto" delay={0.3} />
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered 3D Portrait of Vishal */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 top-[54%] -translate-y-1/2 sm:top-[48%] md:top-auto md:translate-y-0 md:bottom-8 pointer-events-auto">
        <FadeIn delay={0.4} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src="./media/vishal-3d-portrait.png"
              alt="Vishal 3D stylized portrait"
              className="w-[240px] sm:w-[280px] md:w-[350px] lg:w-[410px] h-auto object-contain select-none pointer-events-none drop-shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-20 flex w-full items-end justify-between px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 pointer-events-none">
        <FadeIn delay={0.35} y={20}>
          <div className="pointer-events-auto flex flex-col items-start gap-2.5">
            <div className="hidden sm:block w-[224px] md:w-[264px] lg:w-[276px]">
              <GlyphMoundVoiceInput
                compact
                headerLabel="VK // CRAFT"
                phrase="AI Brains · Multi-Agent · GEO · Video"
                placeholder="Tap to stream stack"
                listeningLabel="Streaming…"
                height="auto"
              />
            </div>
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[180px] sm:max-w-[240px] md:max-w-[290px]"
              style={{ fontSize: 'clamp(0.75rem, 1.3vw, 1.35rem)' }}
            >
              creative video director &amp; ai systems architect — @vkworks.io
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <div className="pointer-events-auto">
            <ContactButton onClick={onContactClick} />
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
