import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ActiveRoute, Section } from '../types/study';
import { getSectionStats } from '../utils/studyHelpers';
import { SectionIcon } from './SectionIcon';

interface DashboardProps {
  sections: Section[];
  masteredIds: string[];
  onNavigate: (route: ActiveRoute) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  sections,
  masteredIds,
  onNavigate,
}) => {
  return (
    <div className="page-container">
      <section className="sections-header-row">
        <div>
          <h1 className="section-heading">
            All {sections.length} Study Sections
          </h1>
          <p className="section-subheading">
            Select a track to view its topics, flashcards, and study notes.
          </p>
        </div>
      </section>

      <div className="sections-grid">
        {sections.map((section) => {
          const stats = getSectionStats(section, masteredIds);
          return (
            <button
              key={section.id}
              type="button"
              className="section-card"
              style={
                {
                  '--section-accent': section.accentColor,
                  '--section-soft': section.accentSoft,
                } as React.CSSProperties
              }
              onClick={() =>
                onNavigate({ view: 'section', sectionId: section.id })
              }
            >
              <div className="section-card-top">
                <div className="section-card-icon">
                  <SectionIcon name={section.iconName} size={22} />
                </div>
                <span className="section-number-badge">0{section.order}</span>
              </div>

              <h3 className="section-card-title">{section.title}</h3>

              <div className="section-tags-preview">
                {(section.topics.length > 0
                  ? section.topics.slice(0, 3).map((t) => t.title)
                  : section.suggestedTopics.slice(0, 3)
                ).map((tag) => (
                  <span key={tag} className="preview-chip">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="section-card-footer">
                <div className="section-card-counts">
                  {stats.conceptCount > 0 ? (
                    <span>
                      {stats.topicCount} {stats.topicCount === 1 ? 'topic' : 'topics'}
                    </span>
                  ) : (
                    <span className="awaiting-label">Ready for notes</span>
                  )}
                </div>
                <span className="open-arrow">
                  Open <ArrowRight size={15} />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
