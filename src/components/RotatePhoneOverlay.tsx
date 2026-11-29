import React, { useEffect, useState } from 'react';
import type { Translations } from '../i18n/translations';
import { AnticaEmblem } from './AnticaEmblem';

interface RotatePhoneOverlayProps {
  t: Translations;
}

function isMobileOrTouchPortraitNow(): boolean {
  if (typeof window === 'undefined') return false;

  const isCoarsePointer =
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(any-pointer: coarse)').matches;
  const ua = window.navigator.userAgent || '';
  const isMobileUA = /android|iphone|ipad|ipod|mobile|tablet|silk|kindle/i.test(ua);
  // Catch iPadOS Safari (reports Macintosh with multi-touch)
  const isIPadOS = /macintosh/i.test(ua) && (window.navigator.maxTouchPoints ?? 0) > 1;
  const hasTouch = (window.navigator.maxTouchPoints ?? 0) > 0 || 'ontouchstart' in window;

  const isMobileDevice = isCoarsePointer || isMobileUA || isIPadOS || (hasTouch && window.innerWidth <= 1024);
  if (!isMobileDevice) return false;

  return window.innerHeight > window.innerWidth;
}

export const RotatePhoneOverlay: React.FC<RotatePhoneOverlayProps> = ({ t }) => {
  const [mustRotate, setMustRotate] = useState<boolean>(() => isMobileOrTouchPortraitNow());

  useEffect(() => {
    const check = () => {
      setMustRotate(isMobileOrTouchPortraitNow());
    };

    const tryLockLandscape = () => {
      try {
        const orientationApi = screen.orientation as unknown as {
          lock?: (o: string) => Promise<void>;
        };
        if (orientationApi && typeof orientationApi.lock === 'function') {
          orientationApi.lock('landscape').catch(() => {});
        }
      } catch {
        // iOS Safari e navegadores desktop ignoram silenciosamente
      }
    };

    check();
    tryLockLandscape();

    const mq = window.matchMedia('(orientation: portrait)');
    window.addEventListener('resize', check);
    window.addEventListener('orientationchange', check);
    window.addEventListener('pointerdown', tryLockLandscape, { once: true });
    mq.addEventListener?.('change', check);

    return () => {
      window.removeEventListener('resize', check);
      window.removeEventListener('orientationchange', check);
      window.removeEventListener('pointerdown', tryLockLandscape);
      mq.removeEventListener?.('change', check);
    };
  }, []);

  if (!mustRotate) return null;

  return (
    <div
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#181a1f]/98 px-5 text-center backdrop-blur-md pt-safe pb-safe"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="antica-rotate-title"
    >
      <div className="mb-4 scale-75 sm:scale-90">
        <AnticaEmblem size="hero" showWordmark />
      </div>

      <div className="tibia-window w-full max-w-xs overflow-hidden">
        <div className="tibia-titlebar px-4 py-2 text-center justify-center">
          <span className="font-display text-xs font-bold tracking-wider text-[#F2DA91]">
            Modo Horizontal Obrigatório
          </span>
        </div>

        <div className="p-4">
          {/* Ícone animado de celular girando para horizontal */}
          <div className="tibia-recessed mx-auto mb-3.5 flex h-14 w-14 items-center justify-center">
            <svg
              viewBox="0 0 48 48"
              className="h-9 w-9 text-[#53D7FF] animate-[anticaRotatePhone_2.4s_ease-in-out_infinite]"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <rect x="15" y="6" width="18" height="36" rx="3.5" stroke="#F2DA91" />
              <line x1="21" y1="37" x2="27" y2="37" stroke="#53D7FF" strokeLinecap="round" />
              <path
                d="M9 17 C6 21, 6 27, 9 31"
                stroke="#53D7FF"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M39 17 C42 21, 42 27, 39 31"
                stroke="#53D7FF"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <h2
            id="antica-rotate-title"
            className="font-display text-sm font-bold tracking-wide text-[#F2DA91]"
          >
            {t.rotateDevice.title}
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-[#D8D5CC]">
            {t.rotateDevice.subtitle}
          </p>

          <p className="mt-2.5 text-[11px] font-semibold text-[#7DD3FC]">
            {t.rotateDevice.hint}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes anticaRotatePhone {
          0%, 15% {
            transform: rotate(0deg);
          }
          45%, 80% {
            transform: rotate(-90deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[anticaRotatePhone_2\\.4s_ease-in-out_infinite\\] {
            animation: none !important;
            transform: rotate(-90deg);
          }
        }
      `}</style>
    </div>
  );
};
