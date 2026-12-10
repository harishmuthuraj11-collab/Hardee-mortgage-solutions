import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

interface FaqEntry {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqEntry[];
  theme?: 'dark' | 'light';
}

export function FaqAccordion({ items, theme = 'dark' }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isDark = theme === 'dark';

  return (
    <div
      className={`divide-y ${
        isDark ? 'divide-white/10 border-y border-white/10' : 'divide-neutral-900/10 border-y border-neutral-900/10'
      }`}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${idx}`;
        const buttonId = `faq-button-${idx}`;

        return (
          <div key={item.question} className="transition-colors">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={`w-full py-5 px-1 flex items-start justify-between gap-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded-sm ${
                  isDark ? 'text-[#F4F6FA] hover:text-sky-300' : 'text-obsidian hover:text-neutral-700'
                } transition-colors`}
              >
                <span className="flex items-start gap-4">
                  <span className={`text-xs font-mono pt-1 ${isDark ? 'text-sky-300/80' : 'text-gold-muted'}`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base sm:text-lg font-medium leading-snug">{item.question}</span>
                </span>
                <span
                  className={`mt-0.5 shrink-0 inline-flex items-center justify-center w-7 h-7 rounded-full border transition-all duration-200 ${
                    isOpen
                      ? 'border-sky-400/70 bg-white text-[#05070B]'
                      : isDark
                        ? 'border-white/15 text-slate-300'
                        : 'border-neutral-900/15 text-obsidian'
                  }`}
                  aria-hidden="true"
                >
                  {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} hidden={!isOpen} className="pb-6 pl-9 pr-4">
              <p className={`text-sm sm:text-base leading-relaxed ${isDark ? 'text-slate-300' : 'text-neutral-700'}`}>
                {item.answer}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
