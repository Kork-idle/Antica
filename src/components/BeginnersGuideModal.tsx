import React, { useEffect } from 'react';
import { Compass, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';

interface BeginnersGuideModalProps {
  open: boolean;
  onClose: () => void;
  t: Translations;
}

export const BeginnersGuideModal: React.FC<BeginnersGuideModalProps> = ({
  open,
  onClose,
  t,
}) => {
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
      aria-labelledby="antica-guide-title"
    >
      <div
        className="tibia-window w-full max-w-lg max-h-[calc(100dvh-2rem)] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="tibia-titlebar flex items-center justify-between px-4 py-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#F2DA91] shrink-0" aria-hidden="true" />
            <h2
              id="antica-guide-title"
              className="font-display text-sm sm:text-base font-bold tracking-wide text-[#F2DA91]"
            >
              {t.guide.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="tibia-btn flex h-8 w-8 items-center justify-center text-[#EAE6DF] focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
            aria-label={t.guide.close}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="tibia-recessed space-y-3.5 p-3.5">
            {t.guide.pillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-sm font-bold text-[#F2DA91]">
                  {pillar.title}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm leading-relaxed text-[#DEDAD0]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs leading-relaxed text-[#D2CEC4]">
            {t.guide.tip}
          </p>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="tibia-btn min-h-[42px] px-5 py-2 text-xs sm:text-sm font-semibold focus-visible:outline-2 focus-visible:outline-[#F2DA91]"
            >
              {t.guide.close}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
