import React, { useEffect, useState } from 'react';
import { ChevronDown, HelpCircle, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface FaqModalProps {
  open: boolean;
  onClose: () => void;
  t: Translations;
}

export const FaqModal: React.FC<FaqModalProps> = ({ open, onClose, t }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/72 p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="antica-faq-title"
    >
      <div
        className="tibia-window w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tibia-titlebar flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-2">
            <HelpCircle
              className="h-4 w-4 text-[#F2DA91] shrink-0"
              aria-hidden="true"
            />
            <h2
              id="antica-faq-title"
              className="font-display text-sm sm:text-base font-bold tracking-wide text-[#F2DA91]"
            >
              {t.faq.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="tibia-btn flex h-8 w-8 items-center justify-center text-[#EAE6DF] focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
            aria-label={t.faq.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5">
          <p className="text-xs text-[#DEDAD0] mb-3">{t.faq.subtitle}</p>

          <div className="tibia-recessed divide-y divide-[#1A1C20]">
            {t.faq.items.map((item, idx) => {
              const expanded = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(expanded ? null : idx)}
                    aria-expanded={expanded}
                    className="flex min-h-[44px] w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold text-[#F2DA91] transition-colors hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#D5D1C8] transition-transform duration-150 ${
                        expanded ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </button>
                  {expanded && (
                    <p className="px-3.5 pb-3 text-xs sm:text-sm leading-relaxed text-[#DEDAD0]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="tibia-btn min-h-[42px] px-5 py-2 text-xs sm:text-sm font-semibold focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
            >
              {t.faq.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
