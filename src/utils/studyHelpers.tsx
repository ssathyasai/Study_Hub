import React from 'react';
import { Concept, Section, Topic } from '../types/study';

export interface SearchHit {
  section: Section;
  topicId: string;
  topicTitle: string;
  subTopicId?: string;
  concept: Concept;
}

export function flattenConceptTree(concept: Concept): Concept[] {
  if (!concept.subConcepts || concept.subConcepts.length === 0) {
    return [concept];
  }
  return [concept, ...concept.subConcepts.flatMap(flattenConceptTree)];
}

export function getTopicConcepts(topic: Topic): Concept[] {
  const roots =
    topic.subTopics && topic.subTopics.length > 0
      ? topic.subTopics.flatMap((st) => st.concepts)
      : topic.concepts;
  return roots.flatMap(flattenConceptTree);
}

export function getSectionStats(section: Section, masteredIds: string[]) {
  const topicCount = section.topics.length;
  const concepts = section.topics
    .flatMap(getTopicConcepts)
    .filter((c) => c.blocks.length > 0);
  const conceptCount = concepts.length;
  const masteredCount = concepts.filter((c) => masteredIds.includes(c.id)).length;
  const progressPct =
    conceptCount === 0 ? 0 : Math.round((masteredCount / conceptCount) * 100);

  return { topicCount, conceptCount, masteredCount, progressPct };
}

export function getGlobalStats(sections: Section[], masteredIds: string[]) {
  const allConcepts = sections
    .flatMap((s) => s.topics.flatMap(getTopicConcepts))
    .filter((c) => c.blocks.length > 0);
  const totalTopics = sections.reduce((sum, s) => sum + s.topics.length, 0);
  const totalConcepts = allConcepts.length;
  const masteredCount = allConcepts.filter((c) => masteredIds.includes(c.id)).length;
  const progressPct =
    totalConcepts === 0 ? 0 : Math.round((masteredCount / totalConcepts) * 100);

  return { totalTopics, totalConcepts, masteredCount, progressPct };
}

export function searchConcepts(sections: Section[], query: string): SearchHit[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const hits: SearchHit[] = [];
  for (const section of sections) {
    for (const topic of section.topics) {
      const groups =
        topic.subTopics && topic.subTopics.length > 0
          ? topic.subTopics.map((st) => ({
              subTopicId: st.id,
              label: `${topic.title} · ${st.title}`,
              concepts: st.concepts,
            }))
          : [
              {
                subTopicId: undefined,
                label: topic.title,
                concepts: topic.concepts,
              },
            ];

      for (const group of groups) {
        for (const concept of group.concepts.flatMap(flattenConceptTree)) {
          const haystack = [
            section.title,
            topic.title,
            group.label,
            concept.title,
            concept.summary,
            ...(concept.tags ?? []),
          ]
            .join(' ')
            .toLowerCase();

          if (haystack.includes(q)) {
            hits.push({
              section,
              topicId: topic.id,
              topicTitle: group.label,
              subTopicId: group.subTopicId,
              concept,
            });
          }
        }
      }
    }
  }
  return hits;
}

/**
 * Lightweight inline formatter supporting **bold**, `inline code`, and $math$.
 */
export function renderRichText(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\$[^$\n]+\$)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return <strong key={idx}>{renderRichText(token.slice(2, -2))}</strong>;
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code key={idx} className="inline-code">
          {token.slice(1, -1)}
        </code>
      );
    }
    if (token.startsWith('$') && token.endsWith('$') && token.length > 2) {
      return (
        <span key={idx} className="inline-math">
          {renderMathExpression(token.slice(1, -1))}
        </span>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function readBracedGroup(
  str: string,
  openIndex: number
): { content: string; nextIndex: number } | null {
  if (str[openIndex] !== '{') return null;
  let depth = 0;
  for (let i = openIndex; i < str.length; i++) {
    if (str[i] === '{') depth++;
    else if (str[i] === '}') {
      depth--;
      if (depth === 0) {
        return {
          content: str.slice(openIndex + 1, i),
          nextIndex: i + 1,
        };
      }
    }
  }
  return null;
}

/**
 * Formats mathematical expressions by converting:
 * - \frac{num}{den} to stacked fractions
 * - \sqrt{expr} to a radical with an overline vinculum
 * - \matrix{r1c1 & r1c2 ; r2c1 & r2c2} to a bracketed matrix grid
 * - ^exp / ^{exp} to <sup>
 * - _sub / _{sub} to <sub>
 */
export function renderMathExpression(expression: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let textBuffer = '';
  let keyCounter = 0;

  const flushText = () => {
    if (textBuffer) {
      nodes.push(
        <React.Fragment key={`t-${keyCounter++}`}>{textBuffer}</React.Fragment>
      );
      textBuffer = '';
    }
  };

  let i = 0;
  while (i < expression.length) {
    if (expression.startsWith('\\frac{', i)) {
      const numGroup = readBracedGroup(expression, i + 5);
      if (numGroup) {
        const denGroup = readBracedGroup(expression, numGroup.nextIndex);
        if (denGroup) {
          flushText();
          nodes.push(
            <span key={`f-${keyCounter++}`} className="math-frac">
              <span className="math-frac-num">
                {renderMathExpression(numGroup.content)}
              </span>
              <span className="math-frac-den">
                {renderMathExpression(denGroup.content)}
              </span>
            </span>
          );
          i = denGroup.nextIndex;
          continue;
        }
      }
    }

    if (expression.startsWith('\\sqrt{', i)) {
      const bodyGroup = readBracedGroup(expression, i + 5);
      if (bodyGroup) {
        flushText();
        nodes.push(
          <span key={`sq-${keyCounter++}`} className="math-sqrt">
            <span className="math-sqrt-sign">√</span>
            <span className="math-sqrt-body">
              {renderMathExpression(bodyGroup.content)}
            </span>
          </span>
        );
        i = bodyGroup.nextIndex;
        continue;
      }
    }

    if (expression.startsWith('\\matrix{', i)) {
      const matGroup = readBracedGroup(expression, i + 7);
      if (matGroup) {
        flushText();
        const rawRows = matGroup.content
          .split(';')
          .map((r) => r.trim())
          .filter(Boolean);
        const parsedRows = rawRows.map((row) =>
          row.split('&').map((cell) => cell.trim())
        );
        const colCount = Math.max(1, ...parsedRows.map((r) => r.length));
        nodes.push(
          <span
            key={`m-${keyCounter++}`}
            className="math-matrix"
            style={{ gridTemplateColumns: `repeat(${colCount}, auto)` }}
          >
            {parsedRows.flatMap((row, rIdx) =>
              row.map((cell, cIdx) => (
                <span key={`${rIdx}-${cIdx}`} className="math-matrix-cell">
                  {renderMathExpression(cell)}
                </span>
              ))
            )}
          </span>
        );
        i = matGroup.nextIndex;
        continue;
      }
    }

    if (expression[i] === '^' || expression[i] === '_') {
      const isSup = expression[i] === '^';
      const Tag = isSup ? 'sup' : 'sub';

      if (expression[i + 1] === '{') {
        const group = readBracedGroup(expression, i + 1);
        if (group) {
          flushText();
          nodes.push(
            <Tag key={`s-${keyCounter++}`}>
              {renderMathExpression(group.content)}
            </Tag>
          );
          i = group.nextIndex;
          continue;
        }
      } else {
        const match = /^[A-Za-z0-9]+/.exec(expression.slice(i + 1));
        if (match) {
          flushText();
          nodes.push(<Tag key={`s-${keyCounter++}`}>{match[0]}</Tag>);
          i += 1 + match[0].length;
          continue;
        }
      }
    }

    textBuffer += expression[i];
    i++;
  }

  flushText();
  return nodes;
}
