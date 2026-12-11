import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronRight,
  FolderOpen,
  LayoutGrid,
  Layers,
  List,
} from 'lucide-react';
import { ActiveRoute, Concept, Section, SubTopic, Topic } from '../types/study';
import { flattenConceptTree } from '../utils/studyHelpers';
import { ConceptBlocks } from './ConceptBlocks';
import { FlashcardDeck, FlashcardItem } from './FlashcardDeck';

interface TopicViewProps {
  section: Section;
  topic: Topic;
  activeSubTopicId?: string;
  activeConceptId?: string;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onNavigate: (route: ActiveRoute) => void;
}

interface FlatConceptEntry {
  subTopic?: SubTopic;
  concept: Concept;
}

export const TopicView: React.FC<TopicViewProps> = ({
  section,
  topic,
  activeSubTopicId,
  activeConceptId,
  masteredIds: _masteredIds,
  onToggleMastered: _onToggleMastered,
  onNavigate,
}) => {
  const [studyMode, setStudyMode] = useState<'read' | 'flashcards'>('read');

  const subTopics = topic.subTopics;
  const hasSubTopics = Boolean(subTopics && subTopics.length > 0);
  const supportsSubTopicOverview = topic.id === 'machine-learning';
  const showSubTopicOverview =
    supportsSubTopicOverview &&
    hasSubTopics &&
    !activeSubTopicId &&
    !activeConceptId;

  // Resolve active sub-topic: match explicit id, or find the sub-topic owning activeConceptId,
  // or auto-select the first non-empty sub-topic (skipping the card grid landing screen).
  const activeSubTopic = useMemo(() => {
    if (!subTopics || subTopics.length === 0) {
      return undefined;
    }
    if (activeSubTopicId) {
      const found = subTopics.find((st) => st.id === activeSubTopicId);
      if (found) return found;
    }
    if (activeConceptId) {
      const owner = subTopics.find((st) =>
        st.concepts.some((c) =>
          flattenConceptTree(c).some((fc) => fc.id === activeConceptId)
        )
      );
      if (owner) return owner;
    }
    return subTopics.find((st) => st.concepts.length > 0) ?? subTopics[0];
  }, [subTopics, activeSubTopicId, activeConceptId]);

  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>(
    () => {
      const init: Record<string, boolean> = {};
      if (activeSubTopic) {
        init[activeSubTopic.id] = true;
      }
      return init;
    }
  );

  // Auto-expand the active sub-topic whenever navigation changes (e.g. search, pager, topic switch)
  useEffect(() => {
    if (activeSubTopic) {
      setExpandedGroups((prev) =>
        prev[activeSubTopic.id] ? prev : { ...prev, [activeSubTopic.id]: true }
      );
    }
  }, [activeSubTopic?.id]);

  // Reset to reading view when switching topics
  useEffect(() => {
    setStudyMode('read');
  }, [topic.id]);

  const concepts = useMemo(
    () =>
      (activeSubTopic ? activeSubTopic.concepts : topic.concepts).flatMap(
        flattenConceptTree
      ),
    [activeSubTopic, topic.concepts]
  );

  const [expandedSubConcepts, setExpandedSubConcepts] = useState<
    Record<string, boolean>
  >(() => {
    const init: Record<string, boolean> = {};
    if (activeConceptId && activeSubTopic) {
      for (const c of activeSubTopic.concepts) {
        if (c.subConcepts?.some((sc) => sc.id === activeConceptId)) {
          init[c.id] = true;
        }
      }
    }
    return init;
  });

  useEffect(() => {
    if (!activeConceptId || !activeSubTopic) return;
    for (const c of activeSubTopic.concepts) {
      if (c.subConcepts?.some((sc) => sc.id === activeConceptId)) {
        setExpandedSubConcepts((prev) =>
          prev[c.id] ? prev : { ...prev, [c.id]: true }
        );
      }
    }
  }, [activeConceptId, activeSubTopic]);

  const activeIndex = useMemo(() => {
    if (!activeConceptId) return 0;
    const idx = concepts.findIndex((c) => c.id === activeConceptId);
    return idx >= 0 ? idx : 0;
  }, [concepts, activeConceptId]);

  const activeConcept = concepts[activeIndex];

  // Ordered sequence across all sub-topics for flashcard collection
  const flatEntries = useMemo<FlatConceptEntry[]>(() => {
    if (hasSubTopics && subTopics) {
      return subTopics.flatMap((st) =>
        st.concepts.flatMap(flattenConceptTree).map((concept) => ({
          subTopic: st,
          concept,
        }))
      );
    }
    return topic.concepts
      .flatMap(flattenConceptTree)
      .map((concept) => ({ concept }));
  }, [hasSubTopics, subTopics, topic.concepts]);

  const flashcards = useMemo<FlashcardItem[]>(() => {
    return flatEntries.flatMap(({ concept }) =>
      concept.blocks
        .filter((b) => b.type === 'flashcard')
        .map((b) => ({
          conceptTitle: concept.title,
          question: b.question,
          answer: b.answer,
        }))
    );
  }, [flatEntries]);

  const totalConcepts = flatEntries.length;

  const allGroupsExpanded =
    hasSubTopics &&
    subTopics!.every((st) => Boolean(expandedGroups[st.id]));

  const toggleAllGroups = () => {
    if (!subTopics) return;
    const nextState = !allGroupsExpanded;
    const next: Record<string, boolean> = {};
    for (const st of subTopics) {
      next[st.id] = nextState;
    }
    if (!nextState && activeSubTopic) {
      next[activeSubTopic.id] = true;
    }
    setExpandedGroups(next);
  };

  const toggleGroupOnly = (subTopicId: string) => {
    setExpandedGroups((prev) => ({ ...prev, [subTopicId]: !prev[subTopicId] }));
  };

  const handleGroupClick = (st: SubTopic) => {
    const isNarrowViewport =
      typeof window !== 'undefined' && window.innerWidth <= 1024;
    if (isNarrowViewport || activeSubTopic?.id === st.id) {
      toggleGroupOnly(st.id);
      return;
    }
    setExpandedGroups((prev) => ({ ...prev, [st.id]: true }));
    onNavigate({
      view: 'topic',
      sectionId: section.id,
      topicId: topic.id,
      subTopicId: st.id,
      conceptId: st.concepts[0]?.id,
    });
  };

  const isMobileReadPage = Boolean(activeConceptId && activeConcept);

  return (
    <div
      className="page-container topic-layout"
      style={
        {
          '--section-accent': section.accentColor,
          '--section-soft': section.accentSoft,
        } as React.CSSProperties
      }
    >
      <div className="topic-header-bar">
        <div>
          <button
            type="button"
            className="back-link"
            onClick={() =>
              onNavigate({ view: 'section', sectionId: section.id })
            }
          >
            <ArrowLeft size={15} />
            <span>Back to {section.title}</span>
          </button>
          <h1 className="topic-page-title">{topic.title}</h1>
        </div>

        <div className="topic-header-controls">
          {supportsSubTopicOverview && hasSubTopics && !showSubTopicOverview && (
            <button
              type="button"
              className="mode-tab"
              style={{
                border: '1px solid var(--border-subtle)',
                background: 'var(--bg-card)',
              }}
              onClick={() =>
                onNavigate({
                  view: 'topic',
                  sectionId: section.id,
                  topicId: topic.id,
                })
              }
            >
              <LayoutGrid size={15} />
              <span>Overview</span>
            </button>
          )}
          {flashcards.length > 0 && (
            <div className="mode-switcher" role="tablist" aria-label="Study mode">
              <button
                type="button"
                role="tab"
                aria-selected={studyMode === 'read'}
                className={`mode-tab ${studyMode === 'read' ? 'active' : ''}`}
                onClick={() => setStudyMode('read')}
              >
                <BookOpen size={15} />
                <span>Notes</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={studyMode === 'flashcards'}
                className={`mode-tab ${studyMode === 'flashcards' ? 'active' : ''}`}
                onClick={() => setStudyMode('flashcards')}
              >
                <Layers size={15} />
                <span>Flashcards ({flashcards.length})</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {studyMode === 'flashcards' ? (
        <FlashcardDeck
          cards={flashcards}
          accentColor={section.accentColor}
        />
      ) : showSubTopicOverview && subTopics ? (
        <div className="topics-grid">
          {subTopics.map((st) => {
            const populatedCount = st.concepts.filter(
              (c) => c.blocks.length > 0
            ).length;
            const hasNotes = populatedCount > 0;
            return (
              <button
                key={st.id}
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
                    subTopicId: st.id,
                    conceptId: st.concepts[0]?.id,
                  })
                }
              >
                <div className="topic-card-top">
                  <div className="topic-card-icon">
                    <FolderOpen size={18} />
                  </div>
                  <span className="topic-progress-badge">
                    {hasNotes
                      ? `${populatedCount} ${populatedCount === 1 ? 'note' : 'notes'}`
                      : st.concepts.length > 0
                        ? `${st.concepts.length} subsections`
                        : 'Ready for notes'}
                  </span>
                </div>

                <h3 className="topic-card-title">{st.title}</h3>

                <div className="topic-card-footer">
                  <span className="open-arrow">
                    {hasNotes ? 'Study' : 'Open'} <ArrowRight size={14} />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      ) : totalConcepts === 0 && !hasSubTopics ? (
        <div className="empty-mini-card">
          Ready for your <strong>{topic.title}</strong> notes — share them in
          chat anytime and they will be added here.
        </div>
      ) : (
        <div
          className={`topic-workspace ${isMobileReadPage ? 'mobile-mode-read' : 'mobile-mode-index'}`}
        >
          <aside className="concept-outline" aria-label="Topic curriculum">
            <div className="outline-header-row">
              <div className="outline-heading">
                {hasSubTopics
                  ? `Sub-sections (${subTopics!.length})`
                  : `Concepts (${concepts.length})`}
              </div>
              <div className="outline-header-actions">
                {hasSubTopics && subTopics!.length > 1 && (
                  <button
                    type="button"
                    className="outline-toggle-all"
                    onClick={toggleAllGroups}
                    title={
                      allGroupsExpanded
                        ? 'Collapse extra sub-sections'
                        : 'Expand all sub-sections'
                    }
                  >
                    {allGroupsExpanded ? 'Collapse' : 'Expand all'}
                  </button>
                )}
              </div>
            </div>

            {hasSubTopics && subTopics ? (
              <div className="outline-groups">
                {subTopics.map((st) => {
                  const isGroupOpen = Boolean(expandedGroups[st.id]);
                  const isCurrentGroup = activeSubTopic?.id === st.id;

                  return (
                    <div
                      key={st.id}
                      className={`outline-group ${isCurrentGroup ? 'current' : ''}`}
                    >
                      <div className="outline-group-header-wrap">
                        <button
                          type="button"
                          className="outline-group-chevron"
                          aria-label={
                            isGroupOpen
                              ? `Collapse ${st.title}`
                              : `Expand ${st.title}`
                          }
                          aria-expanded={isGroupOpen}
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleGroupOnly(st.id);
                          }}
                        >
                          {isGroupOpen ? (
                            <ChevronDown size={14} />
                          ) : (
                            <ChevronRight size={14} />
                          )}
                        </button>

                        <button
                          type="button"
                          className={`outline-group-btn ${isCurrentGroup ? 'active' : ''}`}
                          title={st.title}
                          onClick={() => handleGroupClick(st)}
                        >
                          <span className="outline-group-title">
                            {st.title}
                          </span>
                        </button>
                      </div>

                      {isGroupOpen && (
                        <div className="outline-group-items">
                          {st.concepts.length === 0 ? (
                            <div className="outline-empty-note">
                              No notes added yet
                            </div>
                          ) : (
                            st.concepts.map((concept, idx) => {
                              const hasChildren = Boolean(
                                concept.subConcepts &&
                                  concept.subConcepts.length > 0
                              );
                              const isChildActive = Boolean(
                                concept.subConcepts?.some(
                                  (sc) => sc.id === activeConcept?.id
                                )
                              );
                              const active =
                                activeConcept?.id === concept.id || isChildActive;
                              const isSubOpen = Boolean(
                                expandedSubConcepts[concept.id]
                              );

                              if (hasChildren && concept.subConcepts) {
                                return (
                                  <div
                                    key={concept.id}
                                    className="outline-subconcept-branch"
                                  >
                                    <div className="outline-group-header-wrap">
                                      <button
                                        type="button"
                                        className="outline-group-chevron"
                                        aria-label={
                                          isSubOpen
                                            ? `Collapse ${concept.title}`
                                            : `Expand ${concept.title}`
                                        }
                                        aria-expanded={isSubOpen}
                                        onClick={(e) => {
                                          e.stopPropagation();
                                          setExpandedSubConcepts((prev) => ({
                                            ...prev,
                                            [concept.id]: !prev[concept.id],
                                          }));
                                        }}
                                      >
                                        {isSubOpen ? (
                                          <ChevronDown size={13} />
                                        ) : (
                                          <ChevronRight size={13} />
                                        )}
                                      </button>
                                      <button
                                        type="button"
                                        className={`outline-item nested ${active ? 'active' : ''}`}
                                        title={concept.title}
                                        onClick={() => {
                                          setExpandedSubConcepts((prev) => ({
                                            ...prev,
                                            [concept.id]: !prev[concept.id],
                                          }));
                                          if (!active) {
                                            onNavigate({
                                              view: 'topic',
                                              sectionId: section.id,
                                              topicId: topic.id,
                                              subTopicId: st.id,
                                              conceptId:
                                                concept.subConcepts?.[0]?.id ??
                                                concept.id,
                                            });
                                          }
                                        }}
                                      >
                                        <span className="outline-index">
                                          {idx + 1}.
                                        </span>
                                        <span className="outline-title">
                                          {concept.title}
                                        </span>
                                      </button>
                                    </div>

                                    {isSubOpen && (
                                      <div className="outline-subconcept-children">
                                        {concept.subConcepts.map(
                                          (subConcept, scIdx) => {
                                            const subActive =
                                              activeConcept?.id ===
                                              subConcept.id;
                                            return (
                                              <button
                                                key={subConcept.id}
                                                type="button"
                                                className={`outline-item nested sub-leaf ${subActive ? 'active' : ''}`}
                                                title={subConcept.title}
                                                onClick={() =>
                                                  onNavigate({
                                                    view: 'topic',
                                                    sectionId: section.id,
                                                    topicId: topic.id,
                                                    subTopicId: st.id,
                                                    conceptId: subConcept.id,
                                                  })
                                                }
                                              >
                                                <span className="outline-index">
                                                  {scIdx + 1}.
                                                </span>
                                                <span className="outline-title">
                                                  {subConcept.title}
                                                </span>
                                              </button>
                                            );
                                          }
                                        )}
                                      </div>
                                    )}
                                  </div>
                                );
                              }

                              return (
                                <button
                                  key={concept.id}
                                  type="button"
                                  className={`outline-item nested ${active ? 'active' : ''}`}
                                  title={concept.title}
                                  onClick={() =>
                                    onNavigate({
                                      view: 'topic',
                                      sectionId: section.id,
                                      topicId: topic.id,
                                      subTopicId: st.id,
                                      conceptId: concept.id,
                                    })
                                  }
                                >
                                  <span className="outline-index">
                                    {idx + 1}.
                                  </span>
                                  <span className="outline-title">
                                    {concept.title}
                                  </span>
                                </button>
                              );
                            })
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="outline-list">
                {concepts.map((concept, idx) => {
                  const active = activeConcept?.id === concept.id;
                  return (
                    <button
                      key={concept.id}
                      type="button"
                      className={`outline-item ${active ? 'active' : ''}`}
                      title={concept.title}
                      onClick={() =>
                        onNavigate({
                          view: 'topic',
                          sectionId: section.id,
                          topicId: topic.id,
                          conceptId: concept.id,
                        })
                      }
                    >
                      <span className="outline-index">{idx + 1}.</span>
                      <span className="outline-title">{concept.title}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </aside>

          {!activeConcept ? (
            <div className="empty-mini-card">
              Ready for your{' '}
              <strong>
                {activeSubTopic ? activeSubTopic.title : topic.title}
              </strong>{' '}
              notes — share them in chat anytime and they will be added here.
            </div>
          ) : (
            <article className="concept-article">
              <button
                type="button"
                className="mobile-contents-btn"
                onClick={() =>
                  onNavigate({
                    view: 'topic',
                    sectionId: section.id,
                    topicId: topic.id,
                    subTopicId: activeSubTopic?.id,
                  })
                }
              >
                <List size={15} />
                <span>
                  {hasSubTopics ? 'All Sub-sections' : 'All Concepts'}
                </span>
              </button>

              <div className="concept-header">
                {activeSubTopic && (
                  <div className="concept-subtopic-eyebrow">
                    <FolderOpen size={13} />
                    <span>{activeSubTopic.title}</span>
                  </div>
                )}

                <h2 className="concept-title">{activeConcept.title}</h2>
              </div>

              {activeConcept.blocks.length === 0 ? (
                <div className="empty-mini-card">
                  Ready for your <strong>{activeConcept.title}</strong> notes —
                  share them in chat anytime and they will be added here.
                </div>
              ) : (
                <ConceptBlocks blocks={activeConcept.blocks} />
              )}
            </article>
          )}
        </div>
      )}
    </div>
  );
};
