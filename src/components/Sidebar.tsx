import React, { useEffect, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  LayoutDashboard,
  X,
} from 'lucide-react';
import { ActiveRoute, Section, SectionId } from '../types/study';
import { SectionIcon } from './SectionIcon';

interface SidebarProps {
  sections: Section[];
  route: ActiveRoute;
  onNavigate: (route: ActiveRoute) => void;
  masteredIds: string[];
  mobileOpen: boolean;
  onCloseMobile: () => void;
  desktopCollapsed: boolean;
  onToggleDesktopCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  sections,
  route,
  onNavigate,
  masteredIds: _masteredIds,
  mobileOpen,
  onCloseMobile,
  desktopCollapsed,
  onToggleDesktopCollapse,
}) => {
  const activeRouteSectionId =
    route.view === 'section' || route.view === 'topic' ? route.sectionId : null;

  // Start closed by default; open only the active route section (if any)
  const [expanded, setExpanded] = useState<Record<SectionId, boolean>>(() => {
    const initial = {} as Record<SectionId, boolean>;
    for (const s of sections) {
      initial[s.id] = s.id === activeRouteSectionId && s.topics.length > 0;
    }
    return initial;
  });

  // Auto-open a section when navigating into one of its topics (e.g. via Dashboard or Search)
  useEffect(() => {
    if (route.view === 'topic') {
      setExpanded((prev) =>
        prev[route.sectionId] ? prev : { ...prev, [route.sectionId]: true }
      );
    }
  }, [route]);

  const toggleExpand = (id: SectionId) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const navigateAndClose = (nextRoute: ActiveRoute) => {
    onNavigate(nextRoute);
    onCloseMobile();
  };

  const handleSectionClick = (section: Section) => {
    const isCurrentSection =
      (route.view === 'section' || route.view === 'topic') &&
      route.sectionId === section.id;

    if (section.topics.length > 0) {
      if (isCurrentSection) {
        toggleExpand(section.id);
        return;
      }
      setExpanded((prev) => ({ ...prev, [section.id]: true }));
    }

    navigateAndClose({
      view: 'section',
      sectionId: section.id,
    });
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}
      <aside
        className={`sidebar ${mobileOpen ? 'open' : ''} ${desktopCollapsed ? 'desktop-collapsed' : ''}`}
      >
        <div className="sidebar-brand">
          <div className="brand-logo">
            <GraduationCap size={20} />
          </div>
          <div className="brand-text">
            <span className="brand-name">StudyHub</span>
            <span className="brand-sub">Notes &amp; Revision</span>
          </div>
          <button
            type="button"
            className="icon-btn desktop-only sidebar-collapse-btn"
            onClick={onToggleDesktopCollapse}
            aria-label="Close main sections sidebar"
            title="Close main sections"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            type="button"
            className="icon-btn mobile-only"
            onClick={onCloseMobile}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          <div className="nav-group">
            <button
              type="button"
              className={`nav-item ${route.view === 'dashboard' ? 'active' : ''}`}
              onClick={() => navigateAndClose({ view: 'dashboard' })}
            >
              <LayoutDashboard size={17} />
              <span>Overview</span>
            </button>
          </div>

          <div className="nav-section-label">Study Sections</div>

          <div className="nav-sections-list">
            {sections.map((section) => {
              const isSectionActive =
                (route.view === 'section' || route.view === 'topic') &&
                route.sectionId === section.id;
              const isExpanded = Boolean(expanded[section.id]);
              const hasTopics = section.topics.length > 0;

              return (
                <div key={section.id} className="nav-section-group">
                  <div
                    className={`nav-section-row ${isSectionActive ? 'active' : ''}`}
                    style={
                      { '--section-accent': section.accentColor } as React.CSSProperties
                    }
                  >
                    {hasTopics ? (
                      <button
                        type="button"
                        className="nav-chevron-btn"
                        onClick={() => toggleExpand(section.id)}
                        aria-expanded={isExpanded}
                        aria-label={
                          isExpanded
                            ? `Close ${section.title} topics`
                            : `Open ${section.title} topics`
                        }
                      >
                        {isExpanded ? (
                          <ChevronDown size={14} />
                        ) : (
                          <ChevronRight size={14} />
                        )}
                      </button>
                    ) : (
                      <span className="nav-chevron-spacer" aria-hidden="true" />
                    )}

                    <button
                      type="button"
                      className="nav-section-btn"
                      onClick={() => handleSectionClick(section)}
                    >
                      <span
                        className="nav-section-icon"
                        style={{
                          color: section.accentColor,
                          backgroundColor: section.accentSoft,
                        }}
                      >
                        <SectionIcon name={section.iconName} size={15} />
                      </span>
                      <span className="nav-section-title">
                        <span className="nav-order">{section.order}.</span>{' '}
                        {section.shortTitle}
                      </span>
                    </button>
                  </div>

                  {isExpanded && hasTopics && (
                    <div className="nav-topics-tree">
                      {section.topics.map((topic) => {
                        const isTopicActive =
                          route.view === 'topic' &&
                          route.sectionId === section.id &&
                          route.topicId === topic.id;
                        return (
                          <button
                            key={topic.id}
                            type="button"
                            className={`nav-topic-item ${isTopicActive ? 'active' : ''}`}
                            onClick={() =>
                              navigateAndClose({
                                view: 'topic',
                                sectionId: section.id,
                                topicId: topic.id,
                              })
                            }
                          >
                            <span className="topic-dot" />
                            <span className="topic-label">{topic.title}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-tip">
            Send notes topic by topic in chat to populate any section.
          </div>
        </div>
      </aside>
    </>
  );
};
