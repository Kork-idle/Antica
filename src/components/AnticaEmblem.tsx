import React from 'react';

interface AnticaEmblemProps {
  size?: 'preloader' | 'hero';
  showWordmark?: boolean;
}

export const AnticaEmblem: React.FC<AnticaEmblemProps> = ({
  size = 'hero',
  showWordmark = true,
}) => {
  const crestSize =
    size === 'preloader'
      ? 'w-28 h-28 sm:w-32 sm:h-32'
      : 'w-16 h-16 sm:w-20 sm:h-20';

  const isPreloader = size === 'preloader';

  return (
    <div
      className={`inline-flex flex-col items-center select-none ${
        isPreloader ? 'antica-preloader-emblem' : ''
      }`}
    >
      {isPreloader && (
        <div className="relative mb-[-5.5rem] h-48 w-48 sm:h-56 sm:w-56 pointer-events-none">
          {/* Halo externo */}
          <div className="absolute inset-4 rounded-full border border-[#56D8FF]/20 animate-[anticaRing_5s_linear_infinite]" />

          {/* Segundo anel */}
          <div className="absolute inset-9 rounded-full border border-dashed border-[#56D8FF]/20 animate-[anticaRingReverse_8s_linear_infinite]" />

          {/* Glow central */}
          <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22CFFF]/15 blur-2xl animate-[anticaPulse_2.8s_ease-in-out_infinite]" />

          {/* Partículas orbitais */}
          <span className="absolute left-[15%] top-[45%] h-1 w-1 rounded-full bg-[#8DEAFF] shadow-[0_0_10px_#56D8FF] animate-[anticaFloat_3s_ease-in-out_infinite]" />
          <span className="absolute right-[18%] top-[30%] h-1.5 w-1.5 rounded-full bg-[#C8F7FF] shadow-[0_0_12px_#56D8FF] animate-[anticaFloat_4s_ease-in-out_infinite_0.5s]" />
          <span className="absolute left-[25%] top-[20%] h-1 w-1 rounded-full bg-[#56D8FF] shadow-[0_0_10px_#56D8FF] animate-[anticaFloat_3.5s_ease-in-out_infinite_1s]" />
          <span className="absolute right-[25%] bottom-[27%] h-1 w-1 rounded-full bg-[#8DEAFF] shadow-[0_0_10px_#56D8FF] animate-[anticaFloat_4.5s_ease-in-out_infinite_1.2s]" />

          {/* Runas */}
          <span className="absolute left-[9%] top-1/2 text-[10px] text-[#56D8FF]/45 animate-[anticaRune_7s_linear_infinite]">
            ✦
          </span>
          <span className="absolute right-[9%] top-1/2 text-[10px] text-[#56D8FF]/45 animate-[anticaRuneReverse_9s_linear_infinite]">
            ◇
          </span>
        </div>
      )}

      <div className="relative">
        {isPreloader && (
          <div className="absolute -inset-5 rounded-full bg-[#25CFFF]/10 blur-xl animate-[anticaPulse_2.5s_ease-in-out_infinite]" />
        )}

        <svg
          viewBox="0 0 96 96"
          className={`${crestSize} relative z-10 drop-shadow-[0_4px_10px_rgba(0,0,0,0.9)] ${
            isPreloader
              ? 'animate-[anticaBreath_3s_ease-in-out_infinite]'
              : ''
          }`}
          role="img"
          aria-label="Brasão Antica Idle"
        >
          <defs>
            <linearGradient id="classicGold" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F4DC94" />
              <stop offset="50%" stopColor="#C9A243" />
              <stop offset="100%" stopColor="#8B6A21" />
            </linearGradient>

            <linearGradient id="classicSteel" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6D727A" />
              <stop offset="100%" stopColor="#35383E" />
            </linearGradient>

            <linearGradient id="gemBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#D9F7FF" />
              <stop offset="35%" stopColor="#5CCBFF" />
              <stop offset="100%" stopColor="#1878D1" />
            </linearGradient>

            <filter id="blueGlow">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Glow do cristal */}
          {isPreloader && (
            <circle
              cx="48"
              cy="45"
              r="15"
              fill="#39CFFF"
              opacity="0.13"
              filter="url(#blueGlow)"
            />
          )}

          {/* Dark Pixel Outline */}
          <path
            d="M48 8 L82 20 V46 C82 68 67 82 48 90 C29 82 14 68 14 46 V20 Z"
            fill="#1A1C20"
          />

          {/* Outer Gold Frame */}
          <path
            d="M48 11 L79 22 V46 C79 66 65 79 48 87 C31 79 17 66 17 46 V22 Z"
            fill="url(#classicGold)"
          />

          {/* Inner Steel Shield */}
          <path
            d="M48 16 L73 25 V46 C73 63 62 74 48 81 C34 74 23 63 23 46 V25 Z"
            fill="url(#classicSteel)"
            stroke="#1A1C20"
            strokeWidth="1.5"
          />

          {/* Sword */}
          <path
            d="M48 21 L51.5 27 L50.5 60 H45.5 L44.5 27 Z"
            fill="#DCD9D0"
            stroke="#1A1C20"
            strokeWidth="1"
          />

          <rect
            x="37"
            y="59"
            width="22"
            height="4"
            fill="url(#classicGold)"
            stroke="#1A1C20"
            strokeWidth="1"
          />

          <rect
            x="46"
            y="63"
            width="4"
            height="8"
            fill="#7D5D23"
            stroke="#1A1C20"
            strokeWidth="1"
          />

          <rect
            x="45"
            y="71"
            width="6"
            height="4"
            fill="url(#classicGold)"
            stroke="#1A1C20"
            strokeWidth="1"
          />

          {/* Crystal */}
          <polygon
            points="48,35 57,45 48,55 39,45"
            fill="url(#gemBlue)"
            stroke="#102235"
            strokeWidth="1.5"
            filter={isPreloader ? 'url(#blueGlow)' : undefined}
          />

          <polygon
            points="48,37 52,45 48,53 44,45"
            fill="#E7FAFF"
            fillOpacity="0.65"
          />

          {/* Reflexo do cristal */}
          {isPreloader && (
            <path
              d="M43 45 L48 39 L48 43 L45 46 Z"
              fill="#FFFFFF"
              opacity="0.7"
              className="animate-[anticaSparkle_2.2s_ease-in-out_infinite]"
            />
          )}
        </svg>
      </div>

      {showWordmark && (
        <div
          className={`relative z-10 mt-2.5 font-display font-bold tracking-[0.14em] uppercase ${
            size === 'preloader'
              ? 'text-2xl sm:text-3xl'
              : 'text-2xl sm:text-3xl lg:text-4xl'
          }`}
        >
          <span
            className={
              isPreloader
                ? 'animate-[anticaTextGlow_3s_ease-in-out_infinite] text-[#F2DA91] drop-shadow-[0_2px_0_#1A1C20]'
                : 'text-[#F2DA91] drop-shadow-[0_2px_0_#1A1C20]'
            }
          >
            ANTICA
          </span>

          <span className="ml-2 text-[#53D7FF] drop-shadow-[0_0_8px_rgba(83,215,255,0.35)]">
            IDLE
          </span>
        </div>
      )}
    </div>
  );
};