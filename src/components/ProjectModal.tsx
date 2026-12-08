import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Layers, X } from 'lucide-react';
import { ContactButton } from './ContactButton';

export interface ProjectCaseDetail {
  number: string;
  name: string;
  category: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

interface ProjectModalProps {
  project: ProjectCaseDetail | null;
  onClose: () => void;
  onContact: (projectName: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onContact,
}) => {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={project.name}
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute right-5 top-5 rounded-full p-2 text-[#D7E2EA]/70 hover:bg-[#D7E2EA]/10 hover:text-[#D7E2EA] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
              <span>{project.number}</span>
              <span>·</span>
              <span>{project.category}</span>
            </div>

            <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-4">
              {project.name}
            </h3>

            <p className="text-sm sm:text-base font-light leading-relaxed text-[#D7E2EA]/85 mb-6">
              {project.summary}
            </p>

            <div className="mb-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#D7E2EA]/50">
                <Layers className="h-3.5 w-3.5" />
                Architecture &amp; Capabilities
              </div>
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#D7E2EA]/12 bg-white/[0.03] px-4 py-3 text-sm font-light text-[#D7E2EA]/90"
                >
                  {item}
                </div>
              ))}
            </div>

            <div className="mb-7 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#D7E2EA]/20 px-3.5 py-1 text-xs uppercase tracking-wider text-[#BBCCD7]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#D7E2EA]/15 pt-5">
              <a
                href="https://instagram.com/vkworks.io"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#D7E2EA]/70 hover:text-white transition-colors"
              >
                @vkworks.io
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <ContactButton
                onClick={() => {
                  const title = project.name;
                  onClose();
                  onContact(title);
                }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
