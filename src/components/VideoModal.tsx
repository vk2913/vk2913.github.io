import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play, X } from 'lucide-react';

export interface ReelClip {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster: string;
}

interface VideoModalProps {
  isOpen: boolean;
  clips: ReelClip[];
  activeClipId: string;
  onSelectClip: (id: string) => void;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  isOpen,
  clips,
  activeClipId,
  onSelectClip,
  onClose,
}) => {
  const activeClip = clips.find((c) => c.id === activeClipId) ?? clips[0];

  return (
    <AnimatePresence>
      {isOpen && activeClip && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeClip.title}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full max-w-4xl max-h-[90vh] rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-5 sm:p-7 text-[#D7E2EA] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">
                  {activeClip.subtitle}
                </p>
                <h3 className="hero-heading text-2xl sm:text-3xl font-black uppercase tracking-tight">
                  {activeClip.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="rounded-full p-2 text-[#D7E2EA]/70 hover:bg-[#D7E2EA]/10 hover:text-[#D7E2EA] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative flex-1 min-h-0 flex items-center justify-center rounded-2xl bg-black overflow-hidden border border-[#D7E2EA]/10">
              <video
                key={activeClip.src}
                src={activeClip.src}
                poster={activeClip.poster}
                controls
                autoPlay
                playsInline
                className="max-h-[56vh] w-auto max-w-full object-contain"
              />
            </div>

            <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
              {clips.map((clip) => {
                const isActive = clip.id === activeClip.id;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => onSelectClip(clip.id)}
                    className={`flex shrink-0 items-center gap-2.5 rounded-2xl border px-3 py-2 text-left transition-colors ${
                      isActive
                        ? 'border-[#D7E2EA] bg-[#D7E2EA]/10 text-white'
                        : 'border-[#D7E2EA]/15 bg-white/[0.02] text-[#D7E2EA]/70 hover:border-[#D7E2EA]/40'
                    }`}
                  >
                    <img
                      src={clip.poster}
                      alt=""
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                    <div>
                      <div className="text-xs font-medium uppercase tracking-wider flex items-center gap-1">
                        {isActive && <Play className="h-3 w-3 fill-current" />}
                        {clip.title}
                      </div>
                      <div className="text-[11px] font-light text-[#D7E2EA]/50">
                        {clip.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
