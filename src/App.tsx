import { useEffect, useState } from 'react';
import { SECTIONS, SECTION_MAP } from './data/sections';
import { ActiveRoute } from './types/study';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Sidebar } from './components/Sidebar';
import { TopBar } from './components/TopBar';
import { Dashboard } from './components/Dashboard';
import { SectionView } from './components/SectionView';
import { TopicView } from './components/TopicView';
import { SearchModal } from './components/SearchModal';

function parseHashRoute(): ActiveRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { view: 'dashboard' };
  const parts = raw.split('/').map((p) => decodeURIComponent(p));
  const [kind, sectionId, topicId, subTopicId, conceptId] = parts;
  if (kind === 'section' && sectionId && sectionId in SECTION_MAP) {
    const typedSectionId = sectionId as keyof typeof SECTION_MAP;
    if (topicId) {
      return {
        view: 'topic',
        sectionId: typedSectionId,
        topicId,
        subTopicId: subTopicId && subTopicId !== '_' ? subTopicId : undefined,
        conceptId: conceptId || undefined,
      };
    }
    return { view: 'section', sectionId: typedSectionId };
  }
  return { view: 'dashboard' };
}

function formatHashRoute(route: ActiveRoute): string {
  if (route.view === 'dashboard') return '#/';
  if (route.view === 'section') {
    return `#/section/${encodeURIComponent(route.sectionId)}`;
  }
  const base = `#/section/${encodeURIComponent(route.sectionId)}/${encodeURIComponent(route.topicId)}`;
  if (!route.conceptId) {
    return route.subTopicId
      ? `${base}/${encodeURIComponent(route.subTopicId)}`
      : base;
  }
  const st = route.subTopicId ? encodeURIComponent(route.subTopicId) : '_';
  return `${base}/${st}/${encodeURIComponent(route.conceptId)}`;
}

export function App() {
  const [theme, setTheme] = useLocalStorage<'dark' | 'light'>(
    'studyhub-theme',
    'dark'
  );
  const [masteredIds, setMasteredIds] = useLocalStorage<string[]>(
    'studyhub-mastered',
    []
  );
  const [route, setRoute] = useState<ActiveRoute>(() => parseHashRoute());
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage<boolean>(
    'studyhub-sidebar-collapsed',
    false
  );

  const navigate = (nextRoute: ActiveRoute) => {
    setRoute(nextRoute);
    const nextHash = formatHashRoute(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const renderView = () => {
    if (route.view === 'dashboard') {
      return (
        <Dashboard
          sections={SECTIONS}
          masteredIds={masteredIds}
          onNavigate={navigate}
        />
      );
    }

    const section = SECTION_MAP[route.sectionId];
    if (route.view === 'section') {
      return (
        <SectionView
          section={section}
          masteredIds={masteredIds}
          onNavigate={navigate}
        />
      );
    }

    const topic = section.topics.find((t) => t.id === route.topicId);
    if (!topic) {
      return (
        <SectionView
          section={section}
          masteredIds={masteredIds}
          onNavigate={navigate}
        />
      );
    }

    return (
      <TopicView
        section={section}
        topic={topic}
        activeSubTopicId={route.subTopicId}
        activeConceptId={route.conceptId}
        masteredIds={masteredIds}
        onToggleMastered={toggleMastered}
        onNavigate={navigate}
      />
    );
  };

  return (
    <div className="app-shell">
      <Sidebar
        sections={SECTIONS}
        route={route}
        onNavigate={navigate}
        masteredIds={masteredIds}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        desktopCollapsed={sidebarCollapsed}
        onToggleDesktopCollapse={() =>
          setSidebarCollapsed((prev) => !prev)
        }
      />

      <div className="main-column">
        <TopBar
          sections={SECTIONS}
          route={route}
          onNavigate={navigate}
          theme={theme}
          onToggleTheme={() =>
            setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
          }
          onOpenSearch={() => setSearchOpen(true)}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          sidebarCollapsed={sidebarCollapsed}
          onOpenSidebar={() => setSidebarCollapsed(false)}
          masteredIds={masteredIds}
        />

        <main className="main-content">{renderView()}</main>
      </div>

      <SearchModal
        open={searchOpen}
        sections={SECTIONS}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}

export default App;
