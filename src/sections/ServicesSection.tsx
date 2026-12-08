import React from 'react';
import { FadeIn } from '../components/FadeIn';
import MicroSlats from '../components/MicroSlats';

interface ServiceItem {
  number: string;
  name: string;
  tag: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Multi-Agent Systems & AI Brains',
    tag: 'AI BRAINS · MULTI-AGENT',
    description:
      'Custom company AI brains, private RAG knowledge layers, and multi-agent architectures that coordinate research, intake, and internal operations reliably.',
  },
  {
    number: '02',
    name: 'AI Automations',
    tag: 'WORKFLOWS · DETERMINISTIC',
    description:
      'End-to-end deterministic workflow pipelines connecting CRMs, social auto-publishing, reporting digests, and APIs so repetitive operational tasks run on autopilot.',
  },
  {
    number: '03',
    name: 'GEO & SEO for Brands',
    tag: 'AI SEARCH · ORGANIC RANK',
    description:
      'Generative Engine Optimization (GEO) and technical SEO systems engineered so brands rank across organic search and get cited inside AI answer engines.',
  },
  {
    number: '04',
    name: 'Creative Video Making',
    tag: 'UGC · 3D COMMERCIALS',
    description:
      'High-impact UGC ads, commercial films, 3D product spots, hyper-kinetic motion graphics, and sound-synced brand reels crafted for modern feeds.',
  },
  {
    number: '05',
    name: 'Web & Product Engineering',
    tag: 'REACT · PYTHON · WEBGL',
    description:
      'Full-stack research engines, interactive data dashboards, and conversion-focused brand websites built with React, TypeScript, Python, and WebGL.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative w-full rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] pt-[18px] sm:pt-[24px] px-[10px] sm:px-[14px] pb-0 bg-[#0C0C0C] overflow-hidden"
    >
      {/* Interactive MicroSlats wave layer forming the visible kinetic outer border frame */}
      <div className="pointer-events-auto absolute inset-0 z-0">
        <MicroSlats
          preset="swell"
          color="#A855F7"
          glintColor="#FFFFFF"
          backgroundColor="#0C0C0C"
          slatWidth={5}
          slatHeight={12}
          gap={2}
          roundness={0.85}
          interactive
          cursorStrength={1.6}
          cursorSize={65}
          swirl={0.6}
          lean={0.35}
          trail={1.4}
          intro
        />
      </div>

      {/* Main White Editorial Card Body inside MicroSlats border */}
      <div className="relative z-10 w-full bg-[#FFFFFF] rounded-t-[32px] sm:rounded-t-[40px] md:rounded-t-[48px] px-5 sm:px-8 md:px-10 pt-14 sm:pt-20 md:pt-24 pb-24 sm:pb-28 md:pb-36">
        <FadeIn delay={0} y={40}>
          <div className="flex flex-col items-center mb-12 sm:mb-16 md:mb-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#0C0C0C]/15 bg-[#0C0C0C]/[0.03] px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#0C0C0C]/70 mb-4">
              Capabilities &amp; Systems
            </span>
            <div className="relative w-48 sm:w-64 h-[24px] rounded-full overflow-hidden border border-[#0C0C0C]/15 mb-5">
              <MicroSlats
                preset="signal"
                color="#7621B0"
                glintColor="#0C0C0C"
                backgroundColor="#FFFFFF"
                slatWidth={5}
                slatHeight={14}
                gap={2}
                roundness={0.85}
                interactive
                cursorStrength={1.2}
                cursorSize={48}
                trail={1.2}
                intro
              />
            </div>
            <h2
              className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 11vw, 148px)' }}
            >
              Services
            </h2>
          </div>
        </FadeIn>

        <div className="max-w-5xl mx-auto flex flex-col gap-4 sm:gap-5">
          {SERVICES.map((service, i) => (
            <FadeIn key={service.number} delay={i * 0.08} y={24}>
              <div className="group relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-10 md:gap-14 rounded-[28px] sm:rounded-[34px] border border-[#0C0C0C]/15 bg-[#FAFAFA] hover:bg-white hover:border-[#0C0C0C]/40 hover:shadow-[0_18px_40px_-24px_rgba(12,12,12,0.22)] transition-all duration-300 px-6 sm:px-9 py-6 sm:py-8">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-12">
                  <span
                    className="font-black leading-none tracking-tighter text-[#0C0C0C] shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    style={{ fontSize: 'clamp(2.8rem, 7.5vw, 108px)' }}
                  >
                    {service.number}
                  </span>

                  <div className="flex flex-col gap-2">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-full border border-[#0C0C0C]/15 bg-white px-3 py-0.5 text-[10px] font-medium uppercase tracking-[0.18em] text-[#0C0C0C]/65">
                        {service.tag}
                      </span>
                    </div>
                    <h3
                      className="font-semibold uppercase text-[#0C0C0C] leading-tight tracking-tight"
                      style={{ fontSize: 'clamp(1.05rem, 2.1vw, 1.9rem)' }}
                    >
                      {service.name}
                    </h3>
                    <p
                      className="font-normal leading-relaxed max-w-2xl text-[#0C0C0C]/65"
                      style={{ fontSize: 'clamp(0.85rem, 1.45vw, 1.15rem)' }}
                    >
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
