import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Maximize2,
  Menu,
  Minimize2,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { ActiveRoute, Section } from '../types/study';

interface TopBarProps {
  sections: Section[];
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onOpenMobileNav: () => void;
  sidebarCollapsed: boolean;
  onOpenSidebar: () => void;
  masteredIds: string[];
}

export const TopBar: React.FC<TopBarProps> = ({
  sections,
  route,
  onNavigate,
  theme,
  onToggleTheme,
  onOpenSearch,
  onOpenMobileNav,
  sidebarCollapsed,
  onOpenSidebar,
  masteredIds: _masteredIds,
}) => {
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const syncFullscreen = () => {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
      };
      setIsFullscreen(Boolean(doc.fullscreenElement || doc.webkitFullscreenElement));
    };
    syncFullscreen();
    document.addEventListener('fullscreenchange', syncFullscreen);
    document.addEventListener('webkitfullscreenchange', syncFullscreen);
    return () => {
      document.removeEventListener('fullscreenchange', syncFullscreen);
      document.removeEventListener('webkitfullscreenchange', syncFullscreen);
    };
  }, []);

  const toggleFullscreen = async () => {
    try {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
        webkitExitFullscreen?: () => Promise<void> | void;
      };
      const el = document.documentElement as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
      };

      if (doc.fullscreenElement || doc.webkitFullscreenElement) {
        if (doc.exitFullscreen) {
          await doc.exitFullscreen();
        } else if (doc.webkitExitFullscreen) {
          await doc.webkitExitFullscreen();
        }
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      } else if (el.webkitRequestFullscreen) {
        await el.webkitRequestFullscreen();
      }
    } catch {
      // Fullscreen rejected by browser permissions
    }
  };

  const renderBreadcrumbs = () => {
    if (route.view === 'dashboard') {
      return <span className="crumb-current">Dashboard</span>;
    }

    const section = sections.find((s) => s.id === route.sectionId);
    if (!section) return null;

    if (route.view === 'section') {
      return (
        <>
          <button
            type="button"
            className="crumb-link"
            onClick={() => onNavigate({ view: 'dashboard' })}
          >
            Home
          </button>
          <ChevronRight size={14} className="crumb-sep" />
          <span className="crumb-current">{section.title}</span>
        </>
      );
    }

    const topic = section.topics.find((t) => t.id === route.topicId);
    const subTopic = topic?.subTopics?.find(
      (st) => st.id === route.subTopicId
    );
    return (
      <>
        <button
          type="button"
          className="crumb-link"
          onClick={() => onNavigate({ view: 'dashboard' })}
        >
          Home
        </button>
        <ChevronRight size={14} className="crumb-sep" />
        <button
          type="button"
          className="crumb-link"
          onClick={() =>
            onNavigate({ view: 'section', sectionId: section.id })
          }
        >
          {section.shortTitle}
        </button>
        {topic && (
          <>
            <ChevronRight size={14} className="crumb-sep" />
            {subTopic ? (
              <>
                <button
                  type="button"
                  className="crumb-link"
                  onClick={() =>
                    onNavigate({
                      view: 'topic',
                      sectionId: section.id,
                      topicId: topic.id,
                    })
                  }
                >
                  {topic.title}
                </button>
                <ChevronRight size={14} className="crumb-sep" />
                <span className="crumb-current">{subTopic.title}</span>
              </>
            ) : (
              <span className="crumb-current">{topic.title}</span>
            )}
          </>
        )}
      </>
    );
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="icon-btn mobile-only"
          onClick={onOpenMobileNav}
          aria-label="Open menu"
        >
          <Menu size={19} />
        </button>
        {sidebarCollapsed && (
          <button
            type="button"
            className="icon-btn desktop-only sidebar-open-btn"
            onClick={onOpenSidebar}
            aria-label="Open main sections sidebar"
            title="Open main sections"
          >
            <ChevronRight size={17} />
          </button>
        )}
        <div className="breadcrumbs">{renderBreadcrumbs()}</div>
      </div>

      <div className="topbar-right">
        <button
          type="button"
          className="search-trigger"
          onClick={onOpenSearch}
          title="Search concepts (Ctrl+K)"
        >
          <Search size={15} />
          <span className="search-placeholder">Search topics &amp; concepts...</span>
          <kbd className="kbd-shortcut">Ctrl K</kbd>
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
          title={isFullscreen ? 'Exit full screen' : 'Full screen'}
        >
          {isFullscreen ? <Minimize2 size={17} /> : <Maximize2 size={17} />}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </header>
  );
};
