import React, { useEffect, useState } from 'react';
import type { Translations } from '../i18n/translations';
import { AnticaEmblem } from './AnticaEmblem';
import { ANTICA_BG_VIDEO_SRC } from './VideoBackground';

interface PreloaderProps {
  t: Translations;
  videoReady: boolean;
  onComplete: () => void;
}

const CACHE_WARM_KEY = 'antica_idle_assets_warmed_v4';

export const Preloader: React.FC<PreloaderProps> = ({
  t,
  videoReady,
  onComplete,
}) => {
  const [progress, setProgress] = useState(0);
  const [isCachedRun, setIsCachedRun] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const [timerDone, setTimerDone] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const runPreload = async () => {
      let cached = false;

      try {
        const hasSessionWarm =
          localStorage.getItem(CACHE_WARM_KEY) === '1';

        const hasSwCache =
          typeof caches !== 'undefined' &&
          (await caches.keys()).length > 0;

        cached = hasSessionWarm || hasSwCache;
      } catch {
        cached = false;
      }

      if (cancelled) return;

      setIsCachedRun(cached);

      Promise.allSettled([
        fetch('/icon.svg', { cache: 'force-cache' }),
        fetch('/manifest.json', { cache: 'force-cache' }),
        fetch(ANTICA_BG_VIDEO_SRC, { cache: 'force-cache' }),
      ]).catch(() => {});

      const minDuration = cached ? 360 : 1250;
      const startTime = performance.now();

      const step = (now: number) => {
        if (cancelled) return;

        const elapsed = now - startTime;
        const ratio = Math.min(1, elapsed / minDuration);

        const eased = 1 - Math.pow(1 - ratio, 2.5);

        const targetPct = videoReady
          ? Math.round(eased * 100)
          : Math.min(94, Math.round(eased * 94));

        setProgress((prev) => Math.max(prev, targetPct));

        if (ratio < 1) {
          requestAnimationFrame(step);
        } else {
          setTimerDone(true);
        }
      };

      requestAnimationFrame(step);
    };

    runPreload();

    return () => {
      cancelled = true;
    };
  }, [videoReady]);

  useEffect(() => {
    if (!timerDone) return;

    if (videoReady) {
      setProgress(100);

      try {
        localStorage.setItem(CACHE_WARM_KEY, '1');
      } catch {
        // ignore
      }

      setFadingOut(true);

      const id = setTimeout(onComplete, 420);

      return () => clearTimeout(id);
    }

    const fallbackId = setTimeout(() => {
      setProgress(100);
      setFadingOut(true);

      setTimeout(onComplete, 420);
    }, 1400);

    return () => clearTimeout(fallbackId);
  }, [timerDone, videoReady, onComplete]);

  const phraseIndex = Math.min(
    3,
    Math.floor((progress / 100) * 4)
  );

  const currentPhrase = isCachedRun
    ? t.preloader.cachedPhrase
    : t.preloader.phrases[phraseIndex];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-5 transition-all duration-500 ${
        fadingOut
          ? 'pointer-events-none opacity-0 scale-[1.015]'
          : 'opacity-100 scale-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label={t.preloader.loadingLabel}
    >
      {/* Fundo */}
      <div className="absolute inset-0 bg-[#080C13]" />

      {/* Atmosfera azul */}
      <div
        className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0AA7D8]/10 blur-[110px] animate-[anticaPulse_5s_ease-in-out_infinite]"
      />

      {/* Segundo halo */}
      <div
        className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#45D8FF]/10 shadow-[0_0_100px_rgba(40,190,255,0.08)]"
      />

      {/* Partículas */}
      <div className="absolute inset-0 pointer-events-none">
        <span className="absolute left-[12%] top-[22%] h-1 w-1 rounded-full bg-[#62DFFF] opacity-60 shadow-[0_0_10px_#62DFFF] animate-[anticaFloat_5s_ease-in-out_infinite]" />
        <span className="absolute left-[23%] top-[68%] h-1.5 w-1.5 rounded-full bg-[#B4F5FF] opacity-40 shadow-[0_0_12px_#62DFFF] animate-[anticaFloat_6s_ease-in-out_infinite_1s]" />
        <span className="absolute right-[18%] top-[26%] h-1 w-1 rounded-full bg-[#62DFFF] opacity-60 shadow-[0_0_10px_#62DFFF] animate-[anticaFloat_4s_ease-in-out_infinite_0.5s]" />
        <span className="absolute right-[25%] bottom-[23%] h-1.5 w-1.5 rounded-full bg-[#B4F5FF] opacity-40 shadow-[0_0_12px_#62DFFF] animate-[anticaFloat_5s_ease-in-out_infinite_1.5s]" />
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 flex w-full max-w-[430px] flex-col items-center [@media(max-height:520px)]:scale-[0.72] [@media(max-height:400px)]:scale-[0.62]">
        {/* Brasão */}
        <div className="mb-7 [@media(max-height:480px)]:mb-3">
          <AnticaEmblem
            size="preloader"
            showWordmark
          />
        </div>

        {/* Painel */}
        <div
          className="
            relative
            w-full
            overflow-hidden
            rounded-sm
            border border-[#8A743F]/60
            bg-[linear-gradient(180deg,rgba(25,30,39,0.96),rgba(10,14,21,0.97))]
            shadow-[0_18px_60px_rgba(0,0,0,0.65),0_0_50px_rgba(24,167,220,0.08)]
          "
        >
          {/* Linha superior */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4B45B] to-transparent opacity-70" />

          <div className="px-6 pb-6 pt-5 sm:px-8">
            {/* Título */}
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#A68A49]/60" />

              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#E7D18D]">
                {t.preloader.loadingLabel}
              </span>

              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#A68A49]/60" />
            </div>

            {/* Pequeno cristal */}
            <div className="my-5 flex justify-center">
              <div
                className="
                  relative flex h-9 w-9 items-center justify-center
                  rounded-full
                  border border-[#53D7FF]/50
                  bg-[#07151F]
                  shadow-[0_0_25px_rgba(83,215,255,0.18)]
                  animate-[anticaPulse_2.4s_ease-in-out_infinite]
                "
              >
                <div
                  className="
                    h-4 w-4 rotate-45
                    border border-[#B9F4FF]
                    bg-gradient-to-br from-[#DDFBFF] via-[#49CFFF] to-[#1469A9]
                    shadow-[0_0_14px_rgba(73,207,255,0.8)]
                  "
                />
              </div>
            </div>

            {/* Barra */}
            <div className="relative">
              <div
                className="
                  h-[15px]
                  w-full
                  overflow-hidden
                  rounded-[2px]
                  border border-[#11151B]
                  bg-[#090C10]
                  p-[2px]
                  shadow-[inset_0_2px_5px_rgba(0,0,0,0.9)]
                "
              >
                <div
                  className="
                    relative
                    h-full
                    overflow-hidden
                    rounded-[1px]
                    transition-[width]
                    duration-100
                    ease-out
                  "
                  style={{
                    width: `${progress}%`,
                    background:
                      'linear-gradient(90deg, #8D6C22 0%, #D0AE4D 35%, #F1D477 70%, #B78C2E 100%)',
                    boxShadow:
                      'inset 0 1px 0 rgba(255,255,255,0.45), 0 0 12px rgba(220,180,70,0.25)',
                  }}
                >
                  {/* Brilho correndo */}
                  <div
                    className="
                      absolute inset-y-0 w-20
                      bg-gradient-to-r from-transparent via-white/40 to-transparent
                      blur-[1px]
                      animate-[anticaShimmer_1.8s_linear_infinite]
                    "
                  />
                </div>
              </div>
            </div>

            {/* Status */}
            <div className="mt-3 flex items-center justify-between gap-4">
              <span
                key={currentPhrase}
                className="
                  min-w-0 truncate
                  text-[11px]
                  text-[#B9B6AE]
                  animate-[anticaPhrase_400ms_ease-out]
                "
              >
                {currentPhrase}
              </span>

              <span className="shrink-0 font-mono text-sm font-bold tabular-nums text-[#F2DA91] drop-shadow-[0_0_8px_rgba(242,218,145,0.18)]">
                {progress}%
              </span>
            </div>

            {/* Rodapé */}
            <div className="mt-5 flex items-center justify-center gap-2">
              <span className="h-1 w-1 rotate-45 bg-[#4BCFFF] shadow-[0_0_8px_#4BCFFF]" />
              <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-[#66717D]">
                Antica Idle
              </span>
              <span className="h-1 w-1 rotate-45 bg-[#4BCFFF] shadow-[0_0_8px_#4BCFFF]" />
            </div>
          </div>

          {/* Linha inferior */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4B45B]/70 to-transparent" />
        </div>
      </div>

      {/* CSS das animações */}
      <style>{`
        @keyframes anticaPulse {
          0%, 100% {
            opacity: 0.55;
            transform: scale(0.96);
          }
          50% {
            opacity: 1;
            transform: scale(1.04);
          }
        }

        @keyframes anticaBreath {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.025);
          }
        }

        @keyframes anticaRing {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes anticaRingReverse {
          from {
            transform: rotate(360deg);
          }
          to {
            transform: rotate(0deg);
          }
        }

        @keyframes anticaFloat {
          0%, 100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.25;
          }
          50% {
            transform: translate3d(0, -12px, 0);
            opacity: 1;
          }
        }

        @keyframes anticaRune {
          0% {
            transform: rotate(0deg) translateX(0);
          }
          50% {
            transform: rotate(180deg) translateX(5px);
          }
          100% {
            transform: rotate(360deg) translateX(0);
          }
        }

        @keyframes anticaRuneReverse {
          0% {
            transform: rotate(360deg) translateX(0);
          }
          50% {
            transform: rotate(180deg) translateX(-5px);
          }
          100% {
            transform: rotate(0deg) translateX(0);
          }
        }

        @keyframes anticaSparkle {
          0%, 100% {
            opacity: 0.15;
          }
          50% {
            opacity: 0.9;
          }
        }

        @keyframes anticaTextGlow {
          0%, 100% {
            filter: brightness(1);
            text-shadow: 0 2px 0 #1A1C20;
          }
          50% {
            filter: brightness(1.12);
            text-shadow:
              0 2px 0 #1A1C20,
              0 0 16px rgba(242,218,145,0.18);
          }
        }

        @keyframes anticaShimmer {
          0% {
            transform: translateX(-120%);
          }
          100% {
            transform: translateX(500%);
          }
        }

        @keyframes anticaPhrase {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .antica-preloader-emblem *,
          .antica-preloader-emblem {
            animation: none !important;
          }
        }
      `}</style>
    </div>
  );
};