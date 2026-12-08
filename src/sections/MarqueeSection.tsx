import React, { useEffect, useRef, useState } from 'react';
import { Play } from 'lucide-react';
import type { ReelClip } from '../components/VideoModal';

export const REEL_CLIPS: ReelClip[] = [
  {
    id: 'froya-glow-ugc',
    title: 'Froya Glow UGC Ad',
    subtitle: 'Nordic Skincare UGC · 25s',
    src: './media/videos/froya-glow-ugc.mp4',
    poster: './media/posters/froya-glow-ugc.jpg',
  },
  {
    id: 'bodega-product-ad',
    title: 'Bodega Boyz 3D Spot',
    subtitle: '3D Packaging Motion · 24s',
    src: './media/videos/bodega-product-ad.mp4',
    poster: './media/posters/bodega-product-ad.jpg',
  },
  {
    id: 'fikn-six-worlds',
    title: 'FIKN SixWorlds',
    subtitle: '3D Fragrance Campaign · 19s',
    src: './media/videos/fikn-six-worlds.mp4',
    poster: './media/posters/fikn-six-worlds.jpg',
  },
  {
    id: 'etude-mascara',
    title: 'ETUDE Mascara Fixer',
    subtitle: 'Beauty Commercial · 16s',
    src: './media/videos/etude-mascara.mp4',
    poster: './media/posters/etude-mascara.jpg',
  },
  {
    id: 'phofay',
    title: 'PHOFAY GlowCharm',
    subtitle: 'Luxury Beauty Spot · 23s',
    src: './media/videos/phofay-glowcharm.mp4',
    poster: './media/posters/phofay-glowcharm.jpg',
  },
  {
    id: 'vitapop-fiber',
    title: 'VitaPop Fiber Ad',
    subtitle: 'Functional Beverage Spot · 21s',
    src: './media/videos/vitapop-fiber-ad.mp4',
    poster: './media/posters/vitapop-fiber-ad.jpg',
  },
  {
    id: 'vitapop-ending',
    title: 'VitaPop Dual SKU',
    subtitle: 'Kinetic Beverage Launch · 18s',
    src: './media/videos/vitapop-new-ending.mp4',
    poster: './media/posters/vitapop-new-ending.jpg',
  },
  {
    id: 'rooftop-sneaker',
    title: 'Rooftop Court Drop',
    subtitle: '3D Footwear Motion · 6s',
    src: './media/videos/rooftop-sneaker.mp4',
    poster: './media/posters/rooftop-sneaker.jpg',
  },
  {
    id: 'desert-buggy',
    title: 'Dune Drift Rig',
    subtitle: 'Automotive Spec Spot · 3s',
    src: './media/videos/desert-buggy.mp4',
    poster: './media/posters/desert-buggy.jpg',
  },
  {
    id: 'desert-runner',
    title: 'Terrain Stride',
    subtitle: 'Footwear Desert Cut · 6s',
    src: './media/videos/desert-runner.mp4',
    poster: './media/posters/desert-runner.jpg',
  },
  {
    id: 'spiderverse-motion',
    title: 'Cel-Shaded Portrait',
    subtitle: 'Stylized 3D Character · 3s',
    src: './media/videos/spiderverse-motion.mp4',
    poster: './media/posters/spiderverse-motion.jpg',
  },
  {
    id: 'nocturne-amber',
    title: 'Nocturne Amber',
    subtitle: 'Macro Caustics Study · 6s',
    src: './media/videos/nocturne-amber.mp4',
    poster: './media/posters/nocturne-amber.jpg',
  },
];

interface MarqueeTile {
  clipId: string;
  label: string;
  src: string;
  poster: string;
  isVideo?: boolean;
}

const ROW_1_ITEMS: MarqueeTile[] = [
  {
    clipId: 'froya-glow-ugc',
    label: 'Froya Glow UGC Ad',
    src: './media/videos/froya-glow-ugc.mp4',
    poster: './media/posters/froya-glow-ugc.jpg',
    isVideo: true,
  },
  {
    clipId: 'fikn-six-worlds',
    label: 'FIKN SixWorlds',
    src: './media/videos/fikn-six-worlds.mp4',
    poster: './media/posters/fikn-six-worlds.jpg',
    isVideo: true,
  },
  {
    clipId: 'etude-mascara',
    label: 'ETUDE Mascara Fixer',
    src: './media/videos/etude-mascara.mp4',
    poster: './media/posters/etude-mascara.jpg',
    isVideo: true,
  },
  {
    clipId: 'phofay',
    label: 'PHOFAY GlowCharm',
    src: './media/videos/phofay-glowcharm.mp4',
    poster: './media/posters/phofay-glowcharm.jpg',
    isVideo: true,
  },
  {
    clipId: 'vitapop-fiber',
    label: 'VitaPop Fiber Ad',
    src: './media/videos/vitapop-fiber-ad.mp4',
    poster: './media/posters/vitapop-fiber-ad.jpg',
    isVideo: true,
  },
  {
    clipId: 'fikn-six-worlds',
    label: 'F/KN Apple Note',
    src: './media/videos/fikn-six-worlds.mp4',
    poster: './media/posters/fikn-six-worlds-apple.jpg',
    isVideo: false,
  },
];

const ROW_2_ITEMS: MarqueeTile[] = [
  {
    clipId: 'bodega-product-ad',
    label: 'Bodega Boyz 3D Spot',
    src: './media/videos/bodega-product-ad.mp4',
    poster: './media/posters/bodega-product-ad.jpg',
    isVideo: true,
  },
  {
    clipId: 'vitapop-ending',
    label: 'VitaPop Dual SKU',
    src: './media/videos/vitapop-new-ending.mp4',
    poster: './media/posters/vitapop-new-ending.jpg',
    isVideo: true,
  },
  {
    clipId: 'rooftop-sneaker',
    label: 'Rooftop Court Drop',
    src: './media/videos/rooftop-sneaker.mp4',
    poster: './media/posters/rooftop-sneaker.jpg',
    isVideo: true,
  },
  {
    clipId: 'desert-buggy',
    label: 'Dune Drift Rig',
    src: './media/videos/desert-buggy.mp4',
    poster: './media/posters/desert-buggy.jpg',
    isVideo: true,
  },
  {
    clipId: 'spiderverse-motion',
    label: 'Cel-Shaded Portrait',
    src: './media/videos/spiderverse-motion.mp4',
    poster: './media/posters/spiderverse-motion.jpg',
    isVideo: true,
  },
  {
    clipId: 'desert-runner',
    label: 'Terrain Stride',
    src: './media/videos/desert-runner.mp4',
    poster: './media/posters/desert-runner.jpg',
    isVideo: true,
  },
  {
    clipId: 'phofay',
    label: 'PHOFAY Macro Shade',
    src: './media/videos/phofay-glowcharm.mp4',
    poster: './media/posters/phofay-model.jpg',
    isVideo: false,
  },
];

interface MarqueeSectionProps {
  onSelectClip: (clipId: string) => void;
}

export const MarqueeSection: React.FC<MarqueeSectionProps> = ({
  onSelectClip,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.offsetTop;
      const scrollOffset =
        (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(scrollOffset);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const renderRow = (items: MarqueeTile[], rowKey: string, transformX: number) => (
    <div className="flex justify-center overflow-hidden">
      <div
        className="flex shrink-0 gap-3"
        style={{
          transform: `translateX(${transformX}px)`,
          willChange: 'transform',
        }}
      >
        {[0, 1, 2].map((copyIdx) =>
          items.map((item, idx) => {
            const shouldRenderVideo = copyIdx === 1 && item.isVideo;
            return (
              <button
                key={`${rowKey}-${copyIdx}-${idx}`}
                type="button"
                onClick={() => onSelectClip(item.clipId)}
                className="group relative w-[420px] h-[270px] shrink-0 overflow-hidden rounded-2xl border border-[#D7E2EA]/20 bg-[#141414] text-left cursor-pointer"
              >
                {shouldRenderVideo ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={item.poster}
                    alt={item.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-between p-4">
                  <span className="text-xs font-medium uppercase tracking-widest text-white">
                    {item.label}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm text-white">
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
    >
      <div className="flex flex-col gap-3">
        {renderRow(ROW_1_ITEMS, 'row1', offset - 200)}
        {renderRow(ROW_2_ITEMS, 'row2', -(offset - 200))}
      </div>
    </section>
  );
};
