import React from 'react';
import { FadeIn } from '../components/FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: '01',
    name: 'Multi-Agent Systems & AI Brains',
    description:
      'Custom company AI brains, private RAG knowledge layers, and multi-agent architectures that coordinate research, intake, and internal operations reliably.',
  },
  {
    number: '02',
    name: 'AI Automations',
    description:
      'Deterministic workflow pipelines connecting CRMs, social auto-publishing, reporting digests, and APIs so repetitive operational tasks run on autopilot.',
  },
  {
    number: '03',
    name: 'GEO & SEO for Brands',
    description:
      'Generative Engine Optimization (GEO) and technical SEO systems engineered so brands rank across organic search and get cited inside AI answer engines.',
  },
  {
    number: '04',
    name: 'Creative Video Making',
    description:
      'High-impact commercial films, 3D & AI product ads, hyper-kinetic motion graphics, and sound-synced brand reels crafted for modern social feeds.',
  },
  {
    number: '05',
    name: 'Web & Product Engineering',
    description:
      'Full-stack research engines, interactive data dashboards, and conversion-focused brand websites built with React, TypeScript, Python, and WebGL.',
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative w-full bg-[#FFFFFF] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="text-[#0C0C0C] font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SERVICES.map((service, i) => (
          <FadeIn key={service.number} delay={i * 0.1} y={30}>
            <div
              className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12"
              style={{
                borderBottom:
                  i < SERVICES.length - 1
                    ? '1px solid rgba(12, 12, 12, 0.15)'
                    : undefined,
              }}
            >
              <span
                className="font-black leading-none text-[#0C0C0C] shrink-0"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase text-[#0C0C0C] leading-tight tracking-wide"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
};
