import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { ActiveRoute, Section } from '../types/study';
import { searchConcepts } from '../utils/studyHelpers';
import { SectionIcon } from './SectionIcon';

interface SearchModalProps {
  open: boolean;
  sections: Section[];
  onClose: () => void;
  onNavigate: (route: ActiveRoute) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  sections,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const hits = useMemo(() => searchConcepts(sections, query), [sections, query]);

  if (!open) return null;

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search study notes"
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-input-row">
          <Search size={18} className="search-input-icon" />
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search concepts, tags, or jump to a section..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close search"
          >
            <X size={18} />
          </button>
        </div>

        <div className="search-results">
          {query.trim() === '' ? (
            <div className="search-quick-sections">
              <div className="search-group-label">Jump to Section</div>
              {sections.map((section) => (
                <button
                  key={section.id}
                  type="button"
                  className="search-result-row"
                  onClick={() => {
                    onNavigate({ view: 'section', sectionId: section.id });
                    onClose();
                  }}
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
                  <div className="search-result-text">
                    <div className="search-result-title">{section.title}</div>
                    <div className="search-result-sub">{section.tagline}</div>
                  </div>
                  <ArrowRight size={15} className="search-arrow" />
                </button>
              ))}
            </div>
          ) : hits.length === 0 ? (
            <div className="search-empty">
              No matching concepts found for "{query}". Once you add notes to
              your sections, they become instantly searchable here.
            </div>
          ) : (
            <div>
              <div className="search-group-label">
                Matching Concepts ({hits.length})
              </div>
              {hits.map((hit) => (
                <button
                  key={hit.concept.id}
                  type="button"
                  className="search-result-row"
                  onClick={() => {
                    onNavigate({
                      view: 'topic',
                      sectionId: hit.section.id,
                      topicId: hit.topicId,
                      subTopicId: hit.subTopicId,
                      conceptId: hit.concept.id,
                    });
                    onClose();
                  }}
                >
                  <span
                    className="nav-section-icon"
                    style={{
                      color: hit.section.accentColor,
                      backgroundColor: hit.section.accentSoft,
                    }}
                  >
                    <SectionIcon name={hit.section.iconName} size={15} />
                  </span>
                  <div className="search-result-text">
                    <div className="search-result-title">
                      {hit.concept.title}
                    </div>
                    <div className="search-result-sub">
                      {hit.section.shortTitle} · {hit.topicTitle}
                    </div>
                  </div>
                  <ArrowRight size={15} className="search-arrow" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
