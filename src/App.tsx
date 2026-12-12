import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { ProjectDialog } from './components/ProjectDialog';
import { navItems } from './data/profile';
import { projects } from './data/projects';
import { useActiveSection } from './hooks/useActiveSection';
import { useReveal } from './hooks/useReveal';
import { useTheme } from './hooks/useTheme';
import { scrollToSection } from './lib/scroll';
import { About } from './sections/About';
import { Certifications } from './sections/Certifications';
import { Contact } from './sections/Contact';
import { Education } from './sections/Education';
import { Experience } from './sections/Experience';
import { Hero } from './sections/Hero';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';

// The assistant is not needed for first paint: load it in its own chunk.
const Chatbot = lazy(() => import('./components/chatbot/Chatbot'));

const sectionIds = navItems.map((n) => n.id);
const PROJECT_HASH = '#project/';

function projectFromHash(): string | null {
  const { hash } = window.location;
  if (!hash.startsWith(PROJECT_HASH)) return null;
  const id = decodeURIComponent(hash.slice(PROJECT_HASH.length));
  return projects.some((p) => p.id === id) ? id : null;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const active = useActiveSection(sectionIds);
  const [projectId, setProjectId] = useState<string | null>(projectFromHash);
  const [showChat, setShowChat] = useState(false);

  useReveal();

  // Deep links: #project/<id> opens the detail view; #<section> scrolls to it on load.
  useEffect(() => {
    const onHash = () => setProjectId(projectFromHash());
    window.addEventListener('hashchange', onHash);
    const { hash } = window.location;
    if (hash && !hash.startsWith(PROJECT_HASH)) {
      const id = hash.slice(1);
      if (sectionIds.includes(id as (typeof sectionIds)[number])) {
        requestAnimationFrame(() => scrollToSection(id, { focus: false }));
      }
    }
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Defer the chatbot until the browser is idle.
  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 1500));
    const handle = idle(() => setShowChat(true));
    return () => {
      if (window.cancelIdleCallback) window.cancelIdleCallback(handle);
      else window.clearTimeout(handle);
    };
  }, []);

  const openProject = useCallback((id: string) => {
    history.pushState(null, '', `${PROJECT_HASH}${id}`);
    setProjectId(id);
  }, []);

  const closeProject = useCallback(() => {
    setProjectId(null);
    if (window.location.hash.startsWith(PROJECT_HASH)) {
      history.replaceState(null, '', '#projects');
    }
  }, []);

  const project = projects.find((p) => p.id === projectId) ?? null;

  return (
    <>
      <Header active={active} theme={theme} onToggleTheme={toggleTheme} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Experience onOpenProject={openProject} />
        <Projects onOpenProject={openProject} />
        <Skills />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer />
      <ProjectDialog project={project} onClose={closeProject} />
      {showChat && (
        <Suspense fallback={null}>
          <Chatbot />
        </Suspense>
      )}
    </>
  );
}
