import { useState } from 'react';
import { Instagram, Mail } from 'lucide-react';
import { ContactButton } from './components/ContactButton';
import { ContactModal } from './components/ContactModal';
import { ProjectModal, type ProjectCaseDetail } from './components/ProjectModal';
import SpecularButton from './components/SpecularButton';
import { VideoModal } from './components/VideoModal';
import { AboutSection } from './sections/AboutSection';
import { HeroSection } from './sections/HeroSection';
import { MarqueeSection, REEL_CLIPS } from './sections/MarqueeSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { ServicesSection } from './sections/ServicesSection';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [activeClipId, setActiveClipId] = useState<string | null>(null);
  const [activeProject, setActiveProject] = useState<ProjectCaseDetail | null>(
    null
  );

  const handleOpenContact = (subject = '') => {
    setContactSubject(subject);
    setContactOpen(true);
  };

  return (
    <main
      className="min-h-screen w-full bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      <HeroSection onContactClick={() => handleOpenContact()} />
      <MarqueeSection onSelectClip={(clipId) => setActiveClipId(clipId)} />
      <AboutSection onContactClick={() => handleOpenContact()} />
      <ServicesSection />
      <ProjectsSection
        onWatchReel={(clipId) => setActiveClipId(clipId)}
        onOpenProjectDetail={(project) => setActiveProject(project)}
      />

      {/* Footer with SpecularButton Vishal Kamat badge + Instagram & WhatsApp logos */}
      <footer className="relative z-10 w-full bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-6 md:px-10 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="flex flex-col items-start gap-4">
            <SpecularButton
              size="md"
              radius={999}
              tint="#ffffff"
              tintOpacity={0.05}
              textColor="#f5f5f5"
              lineColor="#ffffff"
              baseColor="#525252"
              intensity={1}
              idleIntensity={0.45}
              shineSize={12}
              shineFade={36}
              thickness={1.2}
              glow={1}
              followMouse
              autoAnimate
              proximity={260}
              onClick={() => handleOpenContact()}
              className="uppercase tracking-[0.16em]"
            >
              Vishal Kamat · @vkworks.io
            </SpecularButton>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm text-[#D7E2EA]">
              <a
                href="https://instagram.com/vkworks.io"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @vkworks.io"
                className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2 hover:border-[#D7E2EA]/50 hover:bg-white/[0.08] transition-colors"
              >
                <Instagram className="h-4 w-4 text-[#E4405F]" />
                <span>@vkworks.io</span>
              </a>

              <a
                href="https://wa.me/919942389941"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp +91 9942389941"
                className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2 hover:border-[#D7E2EA]/50 hover:bg-white/[0.08] transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4 text-[#25D366]"
                  aria-hidden="true"
                >
                  <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.656-3.094-1.344-5.109-4.469-5.266-4.672-.156-.203-1.266-1.688-1.266-3.219 0-1.531.797-2.281 1.078-2.594.281-.312.609-.391.813-.391.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.141.328-.281.5-.141.172-.297.375-.422.5-.141.141-.297.297-.125.594.172.297.766 1.266 1.641 2.047 1.125 1 2.078 1.313 2.375 1.469.297.156.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.672-.156.266.094 1.719.813 2.016.953.297.141.484.219.563.344.078.125.078.734-.172 1.438z" />
                </svg>
                <span>+91 9942389941</span>
              </a>

              <a
                href="mailto:vkworks.io@gmail.com"
                aria-label="Email vkworks.io@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-[#D7E2EA]/20 bg-white/[0.03] px-4 py-2 hover:border-[#D7E2EA]/50 hover:bg-white/[0.08] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#BBCCD7]" />
                <span>vkworks.io@gmail.com</span>
              </a>
            </div>
          </div>

          <ContactButton onClick={() => handleOpenContact()} />
        </div>
      </footer>

      <ContactModal
        key={contactSubject || 'default'}
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        initialSubject={contactSubject}
      />

      <VideoModal
        isOpen={activeClipId !== null}
        clips={REEL_CLIPS}
        activeClipId={activeClipId ?? REEL_CLIPS[0].id}
        onSelectClip={(id) => setActiveClipId(id)}
        onClose={() => setActiveClipId(null)}
      />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onContact={(projectName) =>
          handleOpenContact(`Interested in: ${projectName}`)
        }
      />
    </main>
  );
}

export default App;
