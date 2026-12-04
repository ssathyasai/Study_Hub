import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Copy,
  ExternalLink,
  Eye,
  EyeOff,
  Info,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Terminal,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { ContentBlock } from '../types/study';
import { renderMathExpression, renderRichText } from '../utils/studyHelpers';

interface ConceptBlocksProps {
  blocks: ContentBlock[];
}

const CodeBlockView: React.FC<{
  language: string;
  filename?: string;
  code: string;
  caption?: string;
}> = ({ language, filename, code, caption }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div className="code-card">
      <div className="code-card-header">
        <div className="code-card-meta">
          <Terminal size={14} />
          <span className="code-lang">{language}</span>
          {filename && <span className="code-filename">{filename}</span>}
        </div>
        <button
          type="button"
          className="copy-btn"
          onClick={handleCopy}
          aria-label="Copy code snippet"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="code-pre">
        <code>{code}</code>
      </pre>
      {caption && <div className="code-caption">{renderRichText(caption)}</div>}
    </div>
  );
};

const FlashcardInline: React.FC<{ question: string; answer: string }> = ({
  question,
  answer,
}) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className={`inline-flashcard ${revealed ? 'revealed' : ''}`}>
      <div className="inline-flashcard-top">
        <span className="flashcard-badge">Quick Check</span>
        <button
          type="button"
          className="btn-ghost-sm"
          onClick={() => setRevealed((prev) => !prev)}
        >
          {revealed ? <EyeOff size={14} /> : <Eye size={14} />}
          <span>{revealed ? 'Hide Answer' : 'Reveal Answer'}</span>
        </button>
      </div>
      <p className="inline-flashcard-q">{renderRichText(question)}</p>
      {revealed && (
        <div className="inline-flashcard-a">{renderRichText(answer)}</div>
      )}
    </div>
  );
};

const ProblemCard: React.FC<{
  number: string;
  question: string;
  steps: string[];
  answer: string;
}> = ({ number, question, steps, answer }) => {
  const [showSolution, setShowSolution] = useState(true);

  return (
    <div className="problem-card">
      <div className="problem-header">
        <span className="problem-badge">{number}</span>
        <button
          type="button"
          className="btn-ghost-sm"
          onClick={() => setShowSolution((prev) => !prev)}
        >
          {showSolution ? <EyeOff size={14} /> : <Eye size={14} />}
          <span>{showSolution ? 'Hide Solution' : 'Show Solution'}</span>
        </button>
      </div>

      <p className="problem-question">{renderRichText(question)}</p>

      {showSolution && (
        <div className="problem-solution">
          <div className="problem-solution-label">Solution</div>
          <div className="problem-steps">
            {steps.map((step, i) => (
              <div key={i} className="problem-step">
                {renderMathExpression(step)}
              </div>
            ))}
          </div>
          <div className="problem-answer">
            <span>Answer:</span>
            <strong>{renderMathExpression(answer)}</strong>
          </div>
        </div>
      )}
    </div>
  );
};

interface LightboxImage {
  src: string;
  alt: string;
  title?: string;
}

export const ConceptBlocks: React.FC<ConceptBlocksProps> = ({ blocks }) => {
  const [lightbox, setLightbox] = useState<LightboxImage | null>(null);
  const [zoom, setZoom] = useState<number>(1);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightbox(null);
      } else if (e.key === '+' || e.key === '=') {
        setZoom((z) => Math.min(3, +(z + 0.5).toFixed(1)));
      } else if (e.key === '-') {
        setZoom((z) => Math.max(0.5, +(z - 0.5).toFixed(1)));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [lightbox]);

  const openLightbox = (img: LightboxImage) => {
    setZoom(1);
    setLightbox(img);
  };

  return (
    <div className="concept-blocks">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return (
              <h3 key={index} className="block-heading">
                {block.text}
              </h3>
            );

          case 'paragraph':
            return (
              <p key={index} className="block-paragraph">
                {renderRichText(block.text)}
              </p>
            );

          case 'list': {
            const ListTag = block.ordered ? 'ol' : 'ul';
            return (
              <div key={index} className="block-list-wrap">
                {block.title && (
                  <h4 className="block-list-title">{block.title}</h4>
                )}
                <ListTag className="block-list">
                  {block.items.map((item, i) => (
                    <li key={i}>{renderRichText(item)}</li>
                  ))}
                </ListTag>
              </div>
            );
          }

          case 'callout': {
            const icons = {
              note: <Info size={18} />,
              tip: <Lightbulb size={18} />,
              important: <Sparkles size={18} />,
              warning: <AlertTriangle size={18} />,
            };
            const defaultTitles = {
              note: 'Note',
              tip: 'Pro Tip',
              important: 'Key Insight',
              warning: 'Watch Out',
            };
            return (
              <div key={index} className={`callout callout-${block.variant}`}>
                <div className="callout-header">
                  {icons[block.variant]}
                  <span>{block.title ?? defaultTitles[block.variant]}</span>
                </div>
                <p className="callout-body">{renderRichText(block.text)}</p>
              </div>
            );
          }

          case 'code':
            return (
              <CodeBlockView
                key={index}
                language={block.language}
                filename={block.filename}
                code={block.code}
                caption={block.caption}
              />
            );

          case 'table':
            return (
              <div key={index} className="table-card">
                {block.title && <div className="table-title">{block.title}</div>}
                <div className="table-scroll">
                  <table className="study-table">
                    <thead>
                      <tr>
                        {block.headers.map((h, i) => (
                          <th key={i}>{renderRichText(h)}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>{renderRichText(cell)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );

          case 'formula':
            return (
              <div key={index} className="formula-card">
                <div className="formula-label">{block.label}</div>
                <div className="formula-expr">
                  {renderMathExpression(block.expression)}
                </div>
                {block.explanation && (
                  <p className="formula-expl">
                    {renderRichText(block.explanation)}
                  </p>
                )}
              </div>
            );

          case 'complexity':
            return (
              <div key={index} className="complexity-card">
                <div className="complexity-grid">
                  {block.timeBest && (
                    <div className="complexity-item">
                      <span className="complexity-lbl">Best Time</span>
                      <code className="complexity-val">{block.timeBest}</code>
                    </div>
                  )}
                  {block.timeAvg && (
                    <div className="complexity-item">
                      <span className="complexity-lbl">Avg Time</span>
                      <code className="complexity-val">{block.timeAvg}</code>
                    </div>
                  )}
                  <div className="complexity-item">
                    <span className="complexity-lbl">Worst Time</span>
                    <code className="complexity-val">{block.timeWorst}</code>
                  </div>
                  <div className="complexity-item">
                    <span className="complexity-lbl">Space</span>
                    <code className="complexity-val">{block.space}</code>
                  </div>
                </div>
                {block.note && (
                  <p className="complexity-note">{renderRichText(block.note)}</p>
                )}
              </div>
            );

          case 'flashcard':
            return (
              <FlashcardInline
                key={index}
                question={block.question}
                answer={block.answer}
              />
            );

          case 'problem':
            return (
              <ProblemCard
                key={index}
                number={block.number}
                question={block.question}
                steps={block.steps}
                answer={block.answer}
              />
            );

          case 'keyTakeaways':
            return (
              <div key={index} className="takeaways-card">
                <div className="takeaways-title">
                  <Sparkles size={16} />
                  <span>{block.title ?? 'Key Takeaways'}</span>
                </div>
                <ul className="takeaways-list">
                  {block.points.map((pt, i) => (
                    <li key={i}>{renderRichText(pt)}</li>
                  ))}
                </ul>
              </div>
            );

          case 'projectMeta':
            return (
              <div key={index} className="project-meta-card">
                <div className="project-meta-top">
                  {block.role && (
                    <span className="meta-pill">Role: {block.role}</span>
                  )}
                  {block.status && (
                    <span className="meta-pill meta-pill-status">
                      {block.status}
                    </span>
                  )}
                  <div className="project-links">
                    {block.repoUrl && (
                      <a
                        href={block.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        Repo <ExternalLink size={13} />
                      </a>
                    )}
                    {block.liveUrl && (
                      <a
                        href={block.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="project-link"
                      >
                        Live Demo <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                </div>
                <div className="stack-list">
                  {block.stack.map((tech, i) => (
                    <span key={i} className="stack-chip">
                      {tech}
                    </span>
                  ))}
                </div>
                {block.highlights && block.highlights.length > 0 && (
                  <ul className="project-highlights">
                    {block.highlights.map((h, i) => (
                      <li key={i}>{renderRichText(h)}</li>
                    ))}
                  </ul>
                )}
              </div>
            );

          case 'image': {
            const isSvg = block.src.toLowerCase().endsWith('.svg');
            return (
              <figure key={index} className="figure-card">
                <div className="figure-header">
                  {block.title ? (
                    <div className="figure-title">{block.title}</div>
                  ) : (
                    <div className="figure-title">Diagram</div>
                  )}
                  <button
                    type="button"
                    className="figure-zoom-btn"
                    onClick={() =>
                      openLightbox({
                        src: block.src,
                        alt: block.alt,
                        title: block.title,
                      })
                    }
                    aria-label="Zoom image"
                    title="Zoom / Full View"
                  >
                    <ZoomIn size={14} />
                    <span>Zoom</span>
                  </button>
                </div>
                <button
                  type="button"
                  className="figure-stage figure-stage-btn"
                  onClick={() =>
                    openLightbox({
                      src: block.src,
                      alt: block.alt,
                      title: block.title,
                    })
                  }
                  aria-label={`Open full size view of ${block.title ?? block.alt}`}
                >
                  <img
                    src={block.src}
                    alt={block.alt}
                    className={`figure-img ${isSvg ? 'figure-img-svg' : 'figure-img-raster'}`}
                    loading="lazy"
                  />
                </button>
                {block.caption && (
                  <figcaption className="figure-caption">
                    {renderRichText(block.caption)}
                  </figcaption>
                )}
              </figure>
            );
          }
        }
      })}

      {lightbox && (
        <div
          className="image-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title ?? lightbox.alt}
          onClick={() => setLightbox(null)}
        >
          <div
            className="image-lightbox-shell"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="image-lightbox-bar">
              <div className="image-lightbox-title">
                {lightbox.title ?? 'Diagram View'}
              </div>
              <div className="image-lightbox-controls">
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() =>
                    setZoom((z) => Math.max(0.5, +(z - 0.5).toFixed(1)))
                  }
                  title="Zoom out"
                  aria-label="Zoom out"
                >
                  <ZoomOut size={16} />
                </button>
                <span className="lightbox-zoom-label">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() =>
                    setZoom((z) => Math.min(3, +(z + 0.5).toFixed(1)))
                  }
                  title="Zoom in"
                  aria-label="Zoom in"
                >
                  <ZoomIn size={16} />
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setZoom(1)}
                  title="Reset zoom"
                  aria-label="Reset zoom"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  className="lightbox-btn lightbox-close-btn"
                  onClick={() => setLightbox(null)}
                  title="Close (Esc)"
                  aria-label="Close image viewer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="image-lightbox-viewport">
              <img
                src={lightbox.src}
                alt={lightbox.alt}
                className="image-lightbox-img"
                style={{
                  width: zoom === 1 ? 'auto' : `${zoom * 100}%`,
                  maxWidth: zoom === 1 ? '100%' : 'none',
                  maxHeight: zoom === 1 ? 'calc(92vh - 104px)' : 'none',
                  objectFit: zoom === 1 ? 'contain' : undefined,
                }}
                onClick={() =>
                  setZoom((z) => (z >= 2 ? 1 : +(z + 0.5).toFixed(1)))
                }
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
