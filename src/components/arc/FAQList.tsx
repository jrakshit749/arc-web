'use client';

import { useState } from 'react';
import { ARC_ISSUES_URL, faqEntries } from '@/lib/arc-content';

export function FAQList() {
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  function answerFor(answer: string) {
    if (answer === 'issues') {
      return <>Open an issue on <a href={ARC_ISSUES_URL} target="_blank" rel="noopener noreferrer">GitHub Issues</a> and include the macOS version and steps to reproduce.</>;
    }
    return answer;
  }

  return (
    <div className="accordion-list">
      {faqEntries.map((item, index) => {
        const expanded = openItems.has(index);
        const answerId = `faq-answer-${index}`;
        return (
          <section className="accordion-item" key={item.question}>
            <h2>
              <button
                className="accordion-trigger"
                id={`faq-question-${index}`}
                type="button"
                aria-expanded={expanded}
                aria-controls={answerId}
                onClick={() => setOpenItems((previous) => {
                  const next = new Set(previous);
                  if (next.has(index)) next.delete(index);
                  else next.add(index);
                  return next;
                })}
              >
                <span className="accordion-symbol" aria-hidden="true">{expanded ? '−' : '+'}</span>
                <span>{item.question}</span>
              </button>
            </h2>
            <div className="accordion-panel" id={answerId} role="region" aria-labelledby={`faq-question-${index}`} hidden={!expanded}>
              <p>{answerFor(item.answer)}</p>
            </div>
          </section>
        );
      })}
    </div>
  );
}
