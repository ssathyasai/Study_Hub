import React from 'react';
import {
  ArrowRight,
  BookOpen,
  FilePlus2,
  Sparkles,
} from 'lucide-react';
import { ActiveRoute, Section } from '../types/study';
import { SectionIcon } from './SectionIcon';

interface SectionViewProps {
  section: Section;
  masteredIds: string[];
  onNavigate: (route: ActiveRoute) => void;
}

export const SectionView: React.FC<SectionViewProps> = ({
  section,
  masteredIds: _masteredIds,
  onNavigate,
}) => {
  return (
    <div className="page-container">
      <div
        className="section-hero"
        style={
          {
            '--section-accent': section.accentColor,
            '--section-soft': section.accentSoft,
          } as React.CSSProperties
        }
      >
        <div className="section-hero-left">
          <div className="section-hero-badge">
            <SectionIcon name={section.iconName} size={22} />
            <span>Section 0{section.order}</span>
          </div>
          <h1 className="section-hero-title">{section.title}</h1>
        </div>
      </div>

      {section.topics.length === 0 ? (
        <div
          className="empty-section-card"
          style={
            {
              '--section-accent': section.accentColor,
              '--section-soft': section.accentSoft,
            } as React.CSSProperties
          }
        >
          <div className="empty-icon-ring">
            <FilePlus2 size={28} />
          </div>
          <h2>Ready for Your {section.title} Notes</h2>
          <p>
            This section is set up and waiting for your content. Send your
            notes, concepts, code snippets, or formulas one by one in chat and
            they will be organized here cleanly.
          </p>

          <div className="suggested-block">
            <div className="suggested-title">
              <Sparkles size={15} />
              <span>Suggested Topics You Can Add Here</span>
            </div>
            <div className="suggested-chips">
              {section.suggestedTopics.map((topicName) => (
                <span key={topicName} className="suggested-chip">
                  {topicName}
                </span>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="topics-grid">
          {section.topics.map((topic) => {
            return (
              <button
                key={topic.id}
                type="button"
                className="topic-card"
                style={
                  { '--section-accent': section.accentColor } as React.CSSProperties
                }
                onClick={() =>
                  onNavigate({
                    view: 'topic',
                    sectionId: section.id,
                    topicId: topic.id,
                  })
                }
              >
                <div className="topic-card-top">
                  <div className="topic-card-icon">
                    <BookOpen size={18} />
                  </div>
                </div>

                <h3 className="topic-card-title">{topic.title}</h3>

                <div className="topic-card-footer">
                  <span className="open-arrow">
                    Study <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
