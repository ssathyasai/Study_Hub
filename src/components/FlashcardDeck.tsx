import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';
import { renderRichText } from '../utils/studyHelpers';

export interface FlashcardItem {
  conceptTitle: string;
  question: string;
  answer: string;
}

interface FlashcardDeckProps {
  cards: FlashcardItem[];
  accentColor: string;
}

export const FlashcardDeck: React.FC<FlashcardDeckProps> = ({
  cards,
  accentColor,
}) => {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  if (cards.length === 0) {
    return (
      <div className="empty-mini-card">
        No flashcards in this topic yet. As you add Q&amp;A blocks to your notes,
        they appear here automatically for active recall!
      </div>
    );
  }

  const card = cards[index];

  const goTo = (nextIdx: number) => {
    setFlipped(false);
    setIndex((nextIdx + cards.length) % cards.length);
  };

  return (
    <div className="deck-wrapper">
      <div className="deck-meta">
        <span>
          Card {index + 1} of {cards.length}
        </span>
        <span className="deck-source">{card.conceptTitle}</span>
      </div>

      <button
        type="button"
        className={`deck-card ${flipped ? 'flipped' : ''}`}
        style={{ '--section-accent': accentColor } as React.CSSProperties}
        onClick={() => setFlipped((prev) => !prev)}
      >
        <div className="deck-card-side-label">
          <RotateCw size={14} />
          <span>{flipped ? 'Answer (click to flip)' : 'Question (click to reveal)'}</span>
        </div>
        <div className="deck-card-content">
          {renderRichText(flipped ? card.answer : card.question)}
        </div>
      </button>

      <div className="deck-controls">
        <button
          type="button"
          className="btn-secondary"
          onClick={() => goTo(index - 1)}
          disabled={cards.length <= 1}
        >
          <ChevronLeft size={16} /> Previous
        </button>
        <button
          type="button"
          className="btn-primary"
          onClick={() => setFlipped((prev) => !prev)}
        >
          {flipped ? 'Show Question' : 'Flip Card'}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => goTo(index + 1)}
          disabled={cards.length <= 1}
        >
          Next <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};
