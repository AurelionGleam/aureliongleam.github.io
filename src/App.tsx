import { useCallback, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { BottomNav } from './components/BottomNav';
import { CapabilitiesMarquee } from './components/CapabilitiesMarquee';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Process } from './components/Process';
import { ProjectDialog } from './components/ProjectDialog';
import { Snackbar, type SnackbarMessage } from './components/Snackbar';
import { Work } from './components/Work';
import { profile, projects, sectionIds } from './data/content';
import { useActiveSection } from './hooks/useActiveSection';
import { useReveal } from './hooks/useReveal';
import { useRipple } from './hooks/useRipple';
import { useTheme } from './hooks/useTheme';

const PROJECT_HASH_PREFIX = 'work-';

function projectIdFromHash(hash: string): string | null {
  let clean = hash.replace(/^#/, '');
  try {
    clean = decodeURIComponent(clean);
  } catch {
    return null;
  }
  if (!clean.startsWith(PROJECT_HASH_PREFIX)) return null;
  const id = clean.slice(PROJECT_HASH_PREFIX.length);
  return projects.some((project) => project.id === id) ? id : null;
}

async function copyText(text: string): Promise<void> {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.left = '-9999px';
  helper.style.top = '0';
  document.body.appendChild(helper);
  helper.select();
  const copied = document.execCommand('copy');
  helper.remove();
  if (!copied) throw new Error('Copy command was rejected');
}

export default function App() {
  const { toggleTheme } = useTheme();
  const activeSection = useActiveSection(sectionIds);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState<SnackbarMessage | null>(null);
  const snackbarCounter = useRef(0);

  useReveal();
  useRipple();

  useEffect(() => {
    window.__AURELION_READY__ = true;
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      setActiveProjectId(projectIdFromHash(window.location.hash));
    };

    syncFromLocation();
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const showSnackbar = useCallback((text: string, tone: SnackbarMessage['tone']) => {
    snackbarCounter.current += 1;
    setSnackbar({ id: snackbarCounter.current, text, tone });
  }, []);

  const dismissSnackbar = useCallback(() => setSnackbar(null), []);

  const openProject = useCallback((id: string) => {
    setActiveProjectId(id);
    const nextHash = `#${PROJECT_HASH_PREFIX}${id}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }, []);

  const closeProject = useCallback(() => {
    setActiveProjectId(null);
    if (window.location.hash.startsWith(`#${PROJECT_HASH_PREFIX}`)) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  }, []);

  const selectProject = useCallback((id: string) => {
    setActiveProjectId(id);
    window.history.replaceState(null, '', `#${PROJECT_HASH_PREFIX}${id}`);
  }, []);

  const handleCopyLink = useCallback(async () => {
    const url = window.location.href;
    try {
      await copyText(url);
      showSnackbar('链接已复制，可以分享给朋友了', 'success');
    } catch {
      showSnackbar('复制失败，请从浏览器地址栏复制网址', 'error');
    }
  }, [showSnackbar]);

  const activeProject = activeProjectId
    ? projects.find((project) => project.id === activeProjectId) ?? null
    : null;

  return (
    <div id="top" className="app">
      <a className="skip-link" href="#main-content">
        跳到主要内容
      </a>

      <Header activeSection={activeSection} onToggleTheme={toggleTheme} />

      <main id="main-content">
        <Hero />
        <CapabilitiesMarquee />
        <Work projects={projects} onOpenProject={openProject} />
        <About profile={profile} />
        <Process />
        <Contact profile={profile} onCopyLink={handleCopyLink} />
      </main>

      <Footer profile={profile} />
      <BottomNav activeSection={activeSection} />
      <BackToTop />
      <Snackbar message={snackbar} onDismiss={dismissSnackbar} />

      {activeProject ? (
        <ProjectDialog
          project={activeProject}
          projects={projects}
          onClose={closeProject}
          onSelect={selectProject}
        />
      ) : null}
    </div>
  );
}
