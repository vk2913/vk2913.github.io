import { useState } from 'react';
import { ContactButton } from './components/ContactButton';
import { ContactModal } from './components/ContactModal';
import { ProjectModal, type ProjectCaseDetail } from './components/ProjectModal';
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

      {/* Footer Contact Strip */}
      <footer className="relative z-10 w-full bg-[#0C0C0C] border-t border-[#D7E2EA]/15 px-6 md:px-10 py-14 sm:py-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-widest text-[#D7E2EA]/50 mb-2">
              Vishal Kamat · Creative &amp; AI Systems
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm sm:text-base text-[#D7E2EA]">
              <a
                href="https://instagram.com/vkworks.io"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
              >
                @vkworks.io
              </a>
              <a
                href="tel:+919942389941"
                className="hover:opacity-70 transition-opacity"
              >
                +91 9942389941
              </a>
              <a
                href="mailto:vkworks.io@gmail.com"
                className="hover:opacity-70 transition-opacity"
              >
                vkworks.io@gmail.com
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
