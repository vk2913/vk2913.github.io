import React, { useRef } from 'react';
import { motion, MotionValue, useScroll, useTransform } from 'framer-motion';
import {
  Activity,
  Bot,
  Brain,
  Globe,
  Play,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import GhostFibers from '../components/GhostFibers';
import { GlassCoinsLoop } from '../components/GlassCoinsLoop';
import { LiveProjectButton } from '../components/LiveProjectButton';
import type { ProjectCaseDetail } from '../components/ProjectModal';
import GlyphMoundVoiceInput from '../components/ui/glyph-mound-voice-input';

export const PROJECT_DETAILS: Record<string, ProjectCaseDetail> = {
  investfinder: {
    number: '02',
    name: 'InvestFinder — Indian Stock Research Engine',
    category: 'FinTech · Data Modeling · Rule-Based Screening',
    summary:
      'A capital-to-opportunity research engine covering 46 NSE equities and ETFs. Designed for structured, auditable screening rather than blind trade execution.',
    highlights: [
      'Evaluates capital fit, holding horizon inputs, and estimated brokerage/statutory transaction charges before ranking opportunities.',
      'Maintains an internal paper-tracking ledger separating research evidence from public-facing views.',
      'Applies fail-closed validation whenever market quote data is stale or unverified.',
    ],
    stack: [
      'Python',
      'SQLite / SQL',
      'NSE Equities & ETFs',
      'Rule Engine',
      'Data Validation',
    ],
  },
  'ai-brains': {
    number: '03',
    name: 'AI Brains & Multi-Agent Automation Suite',
    category: 'Multi-Agent Systems · CutForge · AutoPilot · Job Intake',
    summary:
      'End-to-end multi-agent architectures and company AI brains built for deterministic operations, autonomous media publishing, and team knowledge retrieval.',
    highlights: [
      'Company AI Brains & Job Intake Desk: private document retrieval, structured brief triage, and automated CRM/CSV work-order hand-off.',
      'CutForge Engine: FastAPI + Gemini Vision scene DNA + Librosa beat-grid sync + OpenTimelineIO exports for automated video assembly.',
      'Viral Social Auto-Pilot: autonomous IG Reels & YouTube Shorts pipeline generating hooks, SEO titles, and scheduled Graph/OAuth publishing.',
    ],
    stack: [
      'FastAPI',
      'Multi-Agent Systems',
      'Gemini Vision',
      'LanceDB',
      'Librosa',
      'OTIO',
    ],
  },
  'geo-seo': {
    number: '04',
    name: 'GEO / SEO for Brands & Interactive Systems',
    category: 'Brand Visibility · Artist Link · BariWorks ERP · 3D Motion',
    summary:
      'Generative Engine Optimization (GEO) and technical SEO systems paired with creator engagement analytics, industrial ERP architecture, and 3D product motion.',
    highlights: [
      'GEO & Technical SEO: structured entity schemas, high-authority content pipelines, and LLM answer-engine citation optimization for brands.',
      'Artist Link & Two Deck: QR-led creator engagement analytics (Flask) and persistent background media processing web apps (FastAPI + Docker).',
      'BariWorks ERP & Product 3D Ads: GST-compliant manufacturing ERP architecture alongside commercial 3D packaging films.',
    ],
    stack: [
      'GEO & SEO',
      'Schema Architecture',
      'React + TypeScript',
      'Flask / Docker',
      '3D Motion',
    ],
  },
};

interface ProjectsSectionProps {
  onWatchReel: (clipId: string) => void;
  onOpenProjectDetail: (project: ProjectCaseDetail) => void;
}

interface CardShellProps {
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  number: string;
  category: string;
  title: string;
  onAction: () => void;
  leftTop: React.ReactNode;
  leftBottom: React.ReactNode;
  rightTall: React.ReactNode;
}

const StickyCardShell: React.FC<CardShellProps> = ({
  index,
  totalCards,
  progress,
  number,
  category,
  title,
  onAction,
  leftTop,
  leftBottom,
  rightTall,
}) => {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="h-[85vh] flex items-start justify-center sticky top-24 md:top-32">
      <motion.div
        style={{
          scale,
          top: `${index * 28}px`,
        }}
        className="relative w-full max-w-6xl origin-top rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C]/95 backdrop-blur-md p-4 sm:p-6 md:p-8 shadow-[0_24px_80px_rgba(0,0,0,0.85)]"
      >
        {/* Top Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 sm:mb-8">
          <div className="flex items-center gap-4 sm:gap-8">
            <span
              className="font-black leading-none text-[#D7E2EA]"
              style={{ fontSize: 'clamp(3rem, 9.5vw, 130px)' }}
            >
              {number}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-xs sm:text-sm uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {category}
              </span>
              <h3
                className="font-semibold uppercase text-[#D7E2EA] leading-tight tracking-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.3vw, 2.1rem)' }}
              >
                {title}
              </h3>
            </div>
          </div>

          <div className="self-start sm:self-center">
            <LiveProjectButton onClick={onAction} />
          </div>
        </div>

        {/* Bottom Row: Two-column 40% / 60% grid with architectural frame borders */}
        <div className="flex flex-col md:flex-row gap-3 sm:gap-4">
          <div className="w-full md:w-[40%] flex flex-col gap-3 sm:gap-4">
            <div
              className="w-full overflow-hidden rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/25"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              {leftTop}
            </div>
            <div
              className="w-full overflow-hidden rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/25"
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
            >
              {leftBottom}
            </div>
          </div>

          <div className="w-full md:w-[60%] relative min-h-[220px] overflow-hidden rounded-[28px] sm:rounded-[36px] border border-[#D7E2EA]/25">
            {rightTall}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onWatchReel,
  onOpenProjectDetail,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const totalCards = 4;

  return (
    <section
      id="projects"
      className="relative z-10 w-full bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-20 sm:pb-24 md:pb-32 overflow-x-clip"
    >
      {/* Minimal ambient GhostFibers WebGL2 background */}
      <div className="pointer-events-none absolute inset-0 z-0 opacity-35">
        <GhostFibers
          glowColor="#8b5cf6"
          layers={2}
          twist={1.1}
          threads={48}
          fiberStyle="dots"
          depthOfField={0.85}
          hoverEffect="focus"
          particles={0.35}
          glow={0.55}
          vignette={0.55}
          intro={true}
          mouseInteraction={true}
        />
      </div>

      <div className="relative z-10">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Project
          </h2>
        </FadeIn>

        <div ref={containerRef} className="relative">
          {/* 01: Creative UGC & Commercial Video Reel */}
          <StickyCardShell
            index={0}
            totalCards={totalCards}
            progress={scrollYProgress}
            number="01"
            category="UGC & 3D Commercials · Recent Films"
            title="Froya Glow · FIKN · ETUDE"
            onAction={() => onWatchReel('froya-glow-ugc')}
            leftTop={
              <button
                type="button"
                onClick={() => onWatchReel('fikn-six-worlds')}
                className="group relative h-full w-full cursor-pointer"
              >
                <img
                  src="./media/posters/fikn-six-worlds.jpg"
                  alt="FIKN SixWorlds commercial"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-3 left-5 rounded-full bg-black/65 px-3 py-1 text-[11px] uppercase tracking-widest text-white backdrop-blur-sm">
                  FIKN SixWorlds
                </span>
              </button>
            }
            leftBottom={
              <button
                type="button"
                onClick={() => onWatchReel('etude-mascara')}
                className="group relative h-full w-full cursor-pointer"
              >
                <img
                  src="./media/posters/etude-mascara.jpg"
                  alt="ETUDE Dr. Mascara Fixer commercial"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-5 rounded-full bg-black/65 px-3 py-1 text-[11px] uppercase tracking-widest text-white backdrop-blur-sm">
                  ETUDE Mascara Fixer
                </span>
              </button>
            }
            rightTall={
              <button
                type="button"
                onClick={() => onWatchReel('froya-glow-ugc')}
                className="group relative h-[220px] md:absolute md:inset-0 md:h-full w-full cursor-pointer"
              >
                <video
                  src="./media/videos/froya-glow-ugc.mp4"
                  poster="./media/posters/froya-glow-ugc.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/65 px-4 py-2 text-xs uppercase tracking-widest text-white backdrop-blur-sm">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Froya Glow UGC Ad
                </span>
              </button>
            }
          />

          {/* 02: InvestFinder — Stock Research Engine (with Double-Sided Glass Coins) */}
          <StickyCardShell
            index={1}
            totalCards={totalCards}
            progress={scrollYProgress}
            number="02"
            category="FinTech · Python & Rule-Based Screening"
            title="InvestFinder Engine"
            onAction={() => onOpenProjectDetail(PROJECT_DETAILS.investfinder)}
            leftTop={
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#141923] to-[#0C0C0C] p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#BBCCD7]">
                  <span>NSE Scope</span>
                  <TrendingUp className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-3xl sm:text-4xl font-black text-white leading-none">
                    46 NSE
                  </div>
                  <p className="mt-1 text-xs font-light text-[#D7E2EA]/65">
                    Equities &amp; ETFs screened for capital fit &amp; holding horizon
                  </p>
                </div>
              </div>
            }
            leftBottom={
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#13171D] to-[#0C0C0C] p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#BBCCD7]">
                  <span>Guardrails</span>
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div className="space-y-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#D7E2EA]/85">
                    Fail-Closed Stale Quote Validation
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#D7E2EA]/85">
                    Transaction Charge &amp; Paper Ledger Audit
                  </div>
                </div>
              </div>
            }
            rightTall={
              <div className="flex h-full min-h-[220px] md:absolute md:inset-0 w-full flex-col justify-between bg-gradient-to-br from-[#151A24] via-[#0F1218] to-[#0C0C0C] p-6 sm:p-8">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[#BBCCD7]/30 px-3 py-1 text-[11px] uppercase tracking-widest text-[#BBCCD7]">
                    Capital-to-Opportunity Workflow
                  </span>
                  <Activity className="h-5 w-5 text-[#BBCCD7]" />
                </div>

                <GlassCoinsLoop />

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                    <div className="text-[11px] uppercase tracking-wider text-[#D7E2EA]/50">
                      Stage 01
                    </div>
                    <div className="mt-1 text-sm sm:text-base font-medium text-white">
                      Capital &amp; Horizon Fit
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                    <div className="text-[11px] uppercase tracking-wider text-[#D7E2EA]/50">
                      Stage 02
                    </div>
                    <div className="mt-1 text-sm sm:text-base font-medium text-white">
                      Brokerage &amp; Tax Model
                    </div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/65">
                  Structured equity &amp; ETF screening with zero hallucinated pricing.
                </p>
              </div>
            }
          />

          {/* 03: AI Brains & Multi-Agent Automation Suite (with GlyphMoundVoiceInput) */}
          <StickyCardShell
            index={2}
            totalCards={totalCards}
            progress={scrollYProgress}
            number="03"
            category="Multi-Agent · AI Brains · GEO · Automation"
            title="CutForge & AI Brains"
            onAction={() => onOpenProjectDetail(PROJECT_DETAILS['ai-brains'])}
            leftTop={
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#1B1224] to-[#0C0C0C] p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#BBCCD7]">
                  <span>Company AI Brain</span>
                  <Brain className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-medium uppercase text-white">
                    RAG + Multi-Agent Ops
                  </div>
                  <p className="mt-1 text-xs font-light text-[#D7E2EA]/65">
                    Brief intake, deterministic reporting, &amp; internal knowledge ops
                  </p>
                </div>
              </div>
            }
            leftBottom={
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#18141E] to-[#0C0C0C] p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#BBCCD7]">
                  <span>Viral Auto-Pilot</span>
                  <Bot className="h-4 w-4" />
                </div>
                <div className="space-y-2">
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#D7E2EA]/85">
                    IG Reels &amp; YouTube Shorts Auto-Publisher
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-[#D7E2EA]/85">
                    CutForge · Job Intake Desk · BariWorks ERP
                  </div>
                </div>
              </div>
            }
            rightTall={
              <div className="flex h-full min-h-[220px] md:absolute md:inset-0 w-full flex-col justify-between bg-gradient-to-br from-[#181122] via-[#100D16] to-[#0C0C0C] p-5 sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-[#BBCCD7]/30 px-3 py-1 text-[11px] uppercase tracking-widest text-[#BBCCD7]">
                    Live AI Systems Stream
                  </span>
                  <span className="text-[11px] uppercase tracking-widest text-[#D7E2EA]/50">
                    Interactive
                  </span>
                </div>

                {/* GlyphMoundVoiceInput streaming Vishal's AI Brains / GEO / Multi-Agent capabilities */}
                <div className="my-2 flex-1 flex items-center justify-center">
                  <GlyphMoundVoiceInput
                    variant="glyph"
                    phrase="Multi-Agent Systems, Company AI Brains, GEO & SEO for Brands, AI Automations, and Creative Video."
                    placeholder="Tap mic to inspect AI stack"
                    listeningLabel="Orchestrating agents…"
                    autoPlay={true}
                    height="auto"
                  />
                </div>

                <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/65">
                  FastAPI · Gemini Vision DNA · Librosa Beat Sync · LanceDB · OTIO
                </p>
              </div>
            }
          />

          {/* 04: Brand GEO / SEO & 3D Packaging Spots (with Bodega uploaded video) */}
          <StickyCardShell
            index={3}
            totalCards={totalCards}
            progress={scrollYProgress}
            number="04"
            category="GEO · SEO · Artist Link · 3D Product Ads"
            title="Brand GEO & 3D Product"
            onAction={() => onOpenProjectDetail(PROJECT_DETAILS['geo-seo'])}
            leftTop={
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#111B1D] to-[#0C0C0C] p-6">
                <div className="flex items-center justify-between text-xs uppercase tracking-widest text-[#BBCCD7]">
                  <span>GEO &amp; SEO Systems</span>
                  <Globe className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-lg sm:text-xl font-medium uppercase text-white">
                    AI Search + Organic Rank
                  </div>
                  <p className="mt-1 text-xs font-light text-[#D7E2EA]/65">
                    Entity graphs, structured schemas, &amp; Artist Link QR tracking
                  </p>
                </div>
              </div>
            }
            leftBottom={
              <button
                type="button"
                onClick={() => onWatchReel('phofay')}
                className="group relative h-full w-full cursor-pointer"
              >
                <img
                  src="./media/posters/phofay-glowcharm.jpg"
                  alt="PHOFAY GlowCharm commercial"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute bottom-4 left-5 rounded-full bg-black/65 px-3 py-1 text-[11px] uppercase tracking-widest text-white backdrop-blur-sm">
                  PHOFAY GlowCharm
                </span>
              </button>
            }
            rightTall={
              <button
                type="button"
                onClick={() => onWatchReel('bodega-product-ad')}
                className="group relative h-[220px] md:absolute md:inset-0 md:h-full w-full cursor-pointer"
              >
                <video
                  src="./media/videos/bodega-product-ad.mp4"
                  poster="./media/posters/bodega-product-ad.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover"
                />
                <span className="absolute bottom-5 right-5 inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/65 px-4 py-2 text-xs uppercase tracking-widest text-white backdrop-blur-sm">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Bodega 3D Packaging Spot
                </span>
              </button>
            }
          />
        </div>
      </div>
    </section>
  );
};
