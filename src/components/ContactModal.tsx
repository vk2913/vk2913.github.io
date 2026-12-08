import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Instagram, Mail, Phone, Send, X } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialSubject?: string;
}

export const ContactModal: React.FC<ContactModalProps> = ({
  isOpen,
  onClose,
  initialSubject = '',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState(initialSubject);
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(
    null
  );

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setName('');
      setEmail('');
      setMessage('');
      onClose();
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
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
            aria-label="Contact Vishal"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-[32px] border border-[#D7E2EA]/25 bg-[#0C0C0C] p-6 sm:p-8 text-[#D7E2EA] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close contact dialog"
              className="absolute right-5 top-5 rounded-full p-2 text-[#D7E2EA]/70 hover:bg-[#D7E2EA]/10 hover:text-[#D7E2EA] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-1">
              Vishal Kamat · @vkworks.io
            </p>
            <h3 className="hero-heading text-3xl sm:text-4xl font-black uppercase tracking-tight mb-2">
              Let&apos;s Work
            </h3>
            <p className="text-sm sm:text-base font-light text-[#D7E2EA]/70 mb-5">
              Multi-agent AI systems, company AI brains, GEO/SEO growth, or
              creative commercial video production.
            </p>

            {/* Direct contact cards */}
            <div className="mb-5 grid grid-cols-1 gap-2.5">
              <div className="flex items-center justify-between rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-2.5 text-sm">
                <a
                  href="mailto:vkworks.io@gmail.com"
                  className="inline-flex items-center gap-2.5 tracking-wide hover:text-white transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#BBCCD7]" />
                  vkworks.io@gmail.com
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('vkworks.io@gmail.com', 'email')}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70 hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-2.5 text-sm">
                <a
                  href="tel:+919942389941"
                  className="inline-flex items-center gap-2.5 tracking-wide hover:text-white transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#BBCCD7]" />
                  +91 9942389941
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('9942389941', 'phone')}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider text-[#D7E2EA]/70 hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href="https://instagram.com/vkworks.io"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#D7E2EA]/15 bg-white/[0.03] px-4 py-2.5 text-sm hover:border-[#D7E2EA]/35 transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 tracking-wide">
                  <Instagram className="h-4 w-4 text-[#BBCCD7]" />
                  @vkworks.io
                </span>
                <span className="text-xs uppercase tracking-wider text-[#D7E2EA]/60">
                  Instagram ↗
                </span>
              </a>
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
                <Check className="mx-auto mb-2 h-8 w-8 text-emerald-400" />
                <p className="font-medium uppercase tracking-wider">
                  Brief Received
                </p>
                <p className="text-sm font-light text-[#D7E2EA]/70 mt-1">
                  Thanks — Vishal will reach out shortly via email or WhatsApp.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Name / Brand"
                  className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA]/60 focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  className="w-full rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA]/60 focus:outline-none"
                />
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your AI system, GEO/SEO, or video project..."
                  className="w-full resize-none rounded-2xl border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2.5 text-sm text-[#D7E2EA] placeholder:text-[#D7E2EA]/40 focus:border-[#D7E2EA]/60 focus:outline-none"
                />
                <button
                  type="submit"
                  style={{
                    background:
                      'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
                    boxShadow:
                      '0px 4px 4px rgba(181, 1, 167, 0.25), 4px 4px 12px #7721B1 inset',
                    outline: '2px solid #FFFFFF',
                    outlineOffset: '-3px',
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
