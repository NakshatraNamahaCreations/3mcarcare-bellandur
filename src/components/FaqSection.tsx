'use client';

import { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import type { Faq } from '@/data/services';
import { SectionHeading } from './ui';

export default function FaqSection({
  faqs,
  eyebrow = 'Questions before you book?',
  title = 'Frequently Asked Questions',
  className = 'bg-white',
}: {
  faqs: Faq[];
  eyebrow?: string;
  title?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(0);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <section className={`py-20 lg:py-24 ${className}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-x">
        <SectionHeading eyebrow={eyebrow} title={title} />
        <ul className="mx-auto max-w-3xl space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q} className={`border bg-white transition ${isOpen ? 'border-brand' : 'border-line'}`}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-[15px] font-bold"
                >
                  <span>{f.q}</span>
                  <span className={`shrink-0 ${isOpen ? 'text-brand' : 'text-ink'}`}>{isOpen ? <FiMinus /> : <FiPlus />}</span>
                </button>
                <div className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
