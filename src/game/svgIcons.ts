// Ícones vetoriais SVG em perspectiva 2.5D inclinada (3/4) (viewBox="0 0 64 64")
// Sombreamento volumétrico rico, espessura tridimensional, reflexos especulares e contorno escuro nítido.

function wrapSvg(idPrefix: string, defs: string, body: string, withShadow = true): string {
  const shadow = withShadow
    ? `<ellipse cx="32" cy="57.5" rx="17" ry="3.6" fill="#04060c" opacity="0.52"/>`
    : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <defs>
    <filter id="${idPrefix}_ds" x="-15%" y="-15%" width="130%" height="130%">
      <feDropShadow dx="0" dy="2.2" stdDeviation="1.6" flood-color="#000000" flood-opacity="0.88"/>
    </filter>
    ${defs}
  </defs>
  ${shadow}
  <g filter="url(#${idPrefix}_ds)" stroke-linejoin="round" stroke-linecap="round">
    ${body}
  </g>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

interface MetalTheme {
  hi: string;
  mid: string;
  lo: string;
  deep: string;
  trimHi: string;
  trimMid: string;
  trimLo: string;
  gemHi: string;
  gemMid: string;
  gemLo: string;
}

const THEMES: Record<string, MetalTheme> = {
  leather: {
    hi: '#e29e5e', mid: '#a8612b', lo: '#6b3812', deep: '#3b1c07',
    trimHi: '#fef08a', trimMid: '#eab308', trimLo: '#92400e',
    gemHi: '#e0f2fe', gemMid: '#38bdf8', gemLo: '#0369a1',
  },
  iron: {
    hi: '#f8fafc', mid: '#94a3b8', lo: '#475569', deep: '#1e293b',
    trimHi: '#fef08a', trimMid: '#f59e0b', trimLo: '#92400e',
    gemHi: '#e0f2fe', gemMid: '#38bdf8', gemLo: '#0284c7',
  },
  albino: {
    hi: '#ffffff', mid: '#cbd5e1', lo: '#64748b', deep: '#334155',
    trimHi: '#bae6fd', trimMid: '#0ea5e9', trimLo: '#0369a1',
    gemHi: '#ffffff', gemMid: '#38bdf8', gemLo: '#0284c7',
  },
  gold: {
    hi: '#fef9c3', mid: '#f59e0b', lo: '#b45309', deep: '#78350f',
    trimHi: '#fecaca', trimMid: '#ef4444', trimLo: '#991b1b',
    gemHi: '#fee2e2', gemMid: '#ef4444', gemLo: '#7f1d1d',
  },
  wood: {
    hi: '#d28642', mid: '#925120', lo: '#572b0b', deep: '#2d1403',
    trimHi: '#f1f5f9', trimMid: '#94a3b8', trimLo: '#475569',
    gemHi: '#d1fae5', gemMid: '#10b981', gemLo: '#047857',
  },
  fire: {
    hi: '#fef08a', mid: '#fb923c', lo: '#dc2626', deep: '#7f1d1d',
    trimHi: '#fef9c3', trimMid: '#f59e0b', trimLo: '#92400e',
    gemHi: '#ffffff', gemMid: '#fde047', gemLo: '#ea580c',
  },
  demon: {
    hi: '#fca5a5', mid: '#dc2626', lo: '#7f1d1d', deep: '#450a0a',
    trimHi: '#fef08a', trimMid: '#f59e0b', trimLo: '#78350f',
    gemHi: '#fef9c3', gemMid: '#fbbf24', gemLo: '#b45309',
  },
  haste: {
    hi: '#fef08a', mid: '#eab308', lo: '#a16207', deep: '#713f12',
    trimHi: '#ffffff', trimMid: '#bae6fd', trimLo: '#0284c7',
    gemHi: '#e0f2fe', gemMid: '#38bdf8', gemLo: '#0369a1',
  },
};

function makeMetalDefs(id: string, t: MetalTheme): string {
  return `
    <linearGradient id="${id}_m" x1="10%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="${t.hi}"/>
      <stop offset="40%" stop-color="${t.mid}"/>
      <stop offset="82%" stop-color="${t.lo}"/>
      <stop offset="100%" stop-color="${t.deep}"/>
    </linearGradient>
    <linearGradient id="${id}_side" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.lo}"/>
      <stop offset="100%" stop-color="${t.deep}"/>
    </linearGradient>
    <linearGradient id="${id}_trim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${t.trimHi}"/>
      <stop offset="52%" stop-color="${t.trimMid}"/>
      <stop offset="100%" stop-color="${t.trimLo}"/>
    </linearGradient>
    <radialGradient id="${id}_gem" cx="32%" cy="28%" r="72%">
      <stop offset="0%" stop-color="${t.gemHi}"/>
      <stop offset="48%" stop-color="${t.gemMid}"/>
      <stop offset="100%" stop-color="${t.gemLo}"/>
    </radialGradient>
  `;
}

// 1. ELMO EM PERSPECTIVA 2.5D (3/4 para a esquerda/frente)
function svgHelmet(id: string, matKey: string): string {
  const t = THEMES[matKey] || THEMES.iron;
  return wrapSvg(
    id,
    makeMetalDefs(id, t),
    `
    <!-- Crista / Penacho 3/4 -->
    <path d="M29 6 C35 3, 42 5, 44 10 L40 19 L27 16 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="2.1"/>
    <path d="M30 8 Q37 6 41 10" stroke="#fff" stroke-width="1.3" fill="none" opacity="0.75"/>
    <!-- Lateral direita sombreada (espessura 3/4) -->
    <path d="M35 12 C46 13, 53 21, 52 34 L50 50 L40 54 L39 36 Z" fill="url(#${id}_side)" stroke="#070a10" stroke-width="2.2"/>
    <!-- Cúpula e face frontal angulada -->
    <path d="M12 31 C12 16, 22 10, 34 11 C43 12, 47 20, 46 34 L43 52 L34 54 L31 38 L24 38 L22 52 L13 48 Z" fill="url(#${id}_m)" stroke="#070a10" stroke-width="2.3"/>
    <!-- Reflexo especular curvo -->
    <path d="M16 25 C17 16, 25 12, 33 13" stroke="#fff" stroke-width="1.8" fill="none" opacity="0.75"/>
    <!-- Aba de viseira inclinada 3/4 -->
    <path d="M12 29 Q28 24 47 30 L45 35 Q28 30 13 34 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="1.8"/>
    <!-- Fenda escura do visor -->
    <path d="M15 34 L24 35 L23 49 L16 48 Z" fill="#05070c" stroke="#070a10" stroke-width="1.4"/>
    <path d="M31 35 L42 35 L41 49 L33 50 Z" fill="#05070c" stroke="#070a10" stroke-width="1.4"/>
    <!-- Nasal vertical -->
    <path d="M24 28 L31 28 L30 48 L27 51 L25 48 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="1.8"/>
    <!-- Gema frontal -->
    <polygon points="28,15 32,20 28,25 24,20" fill="url(#${id}_gem)" stroke="#070a10" stroke-width="1.4"/>
    <circle cx="27" cy="18.5" r="1.1" fill="#fff" opacity="0.85"/>
    `,
  );
}

// 2. PEITORAL DE ARMADURA EM PERSPECTIVA 2.5D (3/4)
function svgArmor(id: string, matKey: string): string {
  const t = THEMES[matKey] || THEMES.iron;
  return wrapSvg(
    id,
    makeMetalDefs(id, t),
    `
    <!-- Sombra interna da gola / cavidade -->
    <ellipse cx="33" cy="14" rx="10" ry="4.5" fill="#070a10" stroke="url(#${id}_trim)" stroke-width="1.6"/>
    <!-- Ombreira traseira (direita) -->
    <path d="M40 14 C48 11, 56 15, 57 25 L50 32 L41 28 Z" fill="url(#${id}_side)" stroke="#070a10" stroke-width="2.2"/>
    <!-- Corpo do peitoral com flanco direito sombreado 3/4 -->
    <path d="M17 15 L25 12 L33 17 L41 12 L47 16 L50 28 L47 43 L49 52 L34 57 L16 52 L18 42 L14 27 Z" fill="url(#${id}_m)" stroke="#070a10" stroke-width="2.3"/>
    <path d="M37 15 L47 16 L49 28 L46 43 L48 51 L37 55 Z" fill="#000" opacity="0.24"/>
    <!-- Ombreira frontal esculpida (esquerda) -->
    <path d="M7 24 C8 14, 17 10, 25 13 L26 28 L16 33 L7 29 Z" fill="url(#${id}_m)" stroke="#070a10" stroke-width="2.2"/>
    <path d="M10 21 C12 15, 17 13, 22 15" stroke="#fff" stroke-width="1.7" fill="none" opacity="0.8"/>
    <!-- Escultura peitoral e reflexo -->
    <path d="M21 26 Q28 32 34 30 Q40 32 45 25" stroke="#070a10" stroke-width="1.6" fill="none" opacity="0.55"/>
    <path d="M20 19 L28 21 L27 28 L19 25 Z" fill="#fff" opacity="0.28"/>
    <!-- Cinto metálico 3/4 -->
    <path d="M17 41 L47 41 L46 46 L18 46 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="1.8"/>
    <rect x="29" y="39" width="8" height="9" rx="1.8" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="1.6"/>
    <!-- Gema peitoral -->
    <polygon points="33,21 37,27 33,33 29,27" fill="url(#${id}_gem)" stroke="#070a10" stroke-width="1.5"/>
    <circle cx="32" cy="25" r="1.1" fill="#fff" opacity="0.85"/>
    `,
  );
}

// 3. CALÇAS REFORÇADAS EM PERSPECTIVA 2.5D (3/4)
function svgLegs(id: string, matKey: string): string {
  const t = THEMES[matKey] || THEMES.iron;
  return wrapSvg(
    id,
    makeMetalDefs(id, t),
    `
    <!-- Perna traseira direita (sombreada) -->
    <path d="M31 15 L48 14 L52 52 L39 54 L33 32 Z" fill="url(#${id}_side)" stroke="#070a10" stroke-width="2.2"/>
    <!-- Perna frontal esquerda (iluminada) -->
    <path d="M14 14 L34 15 L33 33 L28 55 L13 52 Z" fill="url(#${id}_m)" stroke="#070a10" stroke-width="2.3"/>
    <!-- Cinto 3/4 -->
    <path d="M13 11 Q31 14 49 11 L49 18 Q31 21 13 18 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="2"/>
    <rect x="27" y="10" width="8" height="9" rx="1.6" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="1.6"/>
    <circle cx="31" cy="14.5" r="1.9" fill="url(#${id}_gem)"/>
    <!-- Joelheiras (Poleyn) 3/4 -->
    <path d="M13 32 L28 32 L27 41 L21 44 L14 41 Z" fill="url(#${id}_m)" stroke="#070a10" stroke-width="1.8"/>
    <path d="M36 32 L49 32 L49 40 L43 43 L37 40 Z" fill="url(#${id}_side)" stroke="#070a10" stroke-width="1.8"/>
    <path d="M17 19 L16 30" stroke="#fff" stroke-width="1.7" opacity="0.6"/>
    <circle cx="20.5" cy="37" r="1.4" fill="${t.trimHi}"/>
    <circle cx="43" cy="36.5" r="1.4" fill="${t.trimMid}"/>
    `,
  );
}

// 4. BOTAS COM FIVELA EM PERSPECTIVA 2.5D (3/4)
function svgBoots(id: string, matKey: string): string {
  const t = THEMES[matKey] || THEMES.iron;
  const isHaste = matKey === 'haste';
  return wrapSvg(
    id,
    makeMetalDefs(id, t),
    `
    <!-- Bota traseira (mais profunda) -->
    <path d="M29 14 L44 14 L45 36 L55 41 L55 48 L28 48 Z" fill="url(#${id}_side)" stroke="#070a10" stroke-width="2.1"/>
    <rect x="28" y="45" width="27" height="4" rx="1" fill="#181412" stroke="#070a10" stroke-width="1.5"/>
    <ellipse cx="36.5" cy="14" rx="7.5" ry="2.6" fill="#070a10" stroke="url(#${id}_trim)" stroke-width="1.6"/>
    <!-- Bota frontal (3/4 para direita) -->
    <path d="M11 20 L27 20 L28 41 L39 46 L39 54 L9 54 Z" fill="url(#${id}_m)" stroke="#070a10" stroke-width="2.3"/>
    <rect x="9" y="51" width="30" height="4.5" rx="1.2" fill="#181412" stroke="#070a10" stroke-width="1.6"/>
    <ellipse cx="19" cy="20" rx="8" ry="2.8" fill="#070a10" stroke="url(#${id}_trim)" stroke-width="1.8"/>
    <!-- Fivelas douradas -->
    <rect x="21" y="38" width="7" height="6" rx="1.2" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="1.5"/>
    <path d="M14 26 L14 45" stroke="#fff" stroke-width="1.7" opacity="0.65"/>
    ${
      isHaste
        ? `<!-- Asas 2.5D da Rapidez -->
           <path d="M13 28 L3 17 L9 27 L4 26 L12 35 Z" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>
           <path d="M44 23 L57 11 L51 22 L59 20 L45 30 Z" fill="#ffffff" stroke="#0284c7" stroke-width="1.4"/>`
        : ''
    }
    `,
  );
}

// 5. ESPADA CHANFRADA EM PERSPECTIVA 2.5D (3/4)
function svgSword(id: string, matKey: string): string {
  const t = THEMES[matKey] || THEMES.iron;
  const isFire = matKey === 'fire';
  const isKnight = matKey === 'gold';
  return wrapSvg(
    id,
    makeMetalDefs(id, t) +
      `
      <linearGradient id="${id}_b1" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="55%" stop-color="${isFire ? '#fef08a' : '#e2e8f0'}"/>
        <stop offset="100%" stop-color="${isFire ? '#fb923c' : '#94a3b8'}"/>
      </linearGradient>
      <linearGradient id="${id}_b2" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isFire ? '#f97316' : '#94a3b8'}"/>
        <stop offset="100%" stop-color="${isFire ? '#991b1b' : '#334155'}"/>
      </linearGradient>
    `,
    `
    ${
      isFire
        ? `<path d="M56 5 C60 12, 55 21, 46 28 C49 20, 46 16, 39 20 C44 11, 49 8, 56 5 Z" fill="#fb923c" opacity="0.8"/>`
        : ''
    }
    <!-- Lâmina 2.5D dividida em duas faces chanfradas (iluminada + sombreada) -->
    <polygon points="56,6 47,9 21,35 25,39" fill="url(#${id}_b1)" stroke="#070a10" stroke-width="2.1"/>
    <polygon points="56,6 57,16 30,43 25,39" fill="url(#${id}_b2)" stroke="#070a10" stroke-width="2.1"/>
    <line x1="54" y1="8" x2="24" y2="38" stroke="#ffffff" stroke-width="1.5" opacity="0.9"/>
    ${
      isKnight
        ? `<polygon points="40,17 34,13 35,22" fill="#f59e0b" stroke="#070a10" stroke-width="1.3"/>
           <polygon points="47,26 52,30 43,31" fill="#f59e0b" stroke="#070a10" stroke-width="1.3"/>`
        : ''
    }
    <!-- Guarda 3D esculpida -->
    <path d="M13 32 C19 35, 23 39, 32 48 C34 51, 31 55, 27 53 C21 47, 16 42, 11 36 C10 33, 11 31, 13 32 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="2.2"/>
    <path d="M14 34 L29 49" stroke="#fff" stroke-width="1.2" opacity="0.65"/>
    <!-- Cabo em perspectiva -->
    <path d="M18 42 L23 47 L14 55 L9 50 Z" fill="#572d0e" stroke="#070a10" stroke-width="2"/>
    <!-- Pomo com gema brilhante -->
    <circle cx="10" cy="54" r="4.8" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="2"/>
    <circle cx="10" cy="54" r="2.3" fill="url(#${id}_gem)"/>
    `,
  );
}

// 6. ESCUDO HERÁLDICO 2.5D (3/4 com espessura lateral)
function svgShield(id: string, matKey: string): string {
  const t = THEMES[matKey] || THEMES.iron;
  return wrapSvg(
    id,
    makeMetalDefs(id, t),
    `
    <!-- Borda de espessura lateral 3D à direita -->
    <path d="M35 9 Q49 9 54 13 L53 33 C52 45, 44 53, 34 58 L30 57 C39 52, 46 44, 47 32 L48 12 Z" fill="url(#${id}_side)" stroke="#070a10" stroke-width="2.1"/>
    <!-- Face frontal inclinada 3/4 -->
    <path d="M11 12 Q28 7 49 11 L48 33 C47 45, 39 53, 29 58 C20 53, 12 45, 12 33 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="2.4"/>
    <path d="M15 16 Q28 12 45 15 L44 32 C43 42, 37 49, 29 53 C22 49, 16 42, 16 32 Z" fill="url(#${id}_m)" stroke="#070a10" stroke-width="1.7"/>
    <path d="M17 17 Q28 14 42 17" stroke="#fff" stroke-width="1.8" fill="none" opacity="0.75"/>
    ${
      matKey === 'wood'
        ? `<line x1="23" y1="16" x2="23" y2="48" stroke="#2d1403" stroke-width="1.5"/>
           <line x1="36" y1="16" x2="36" y2="48" stroke="#2d1403" stroke-width="1.5"/>`
        : `<path d="M29 19 L37 31 L29 45 L22 31 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="1.5"/>`
    }
    <circle cx="29" cy="31" r="5" fill="url(#${id}_gem)" stroke="#070a10" stroke-width="1.6"/>
    <circle cx="27.5" cy="29.5" r="1.6" fill="#fff" opacity="0.88"/>
    `,
  );
}

// 7. ANEL 2.5D EM PERSPECTIVA INCLINADA
function svgRing(id: string, colorHi: string, colorMid: string, colorLo: string, bandGold = true): string {
  return wrapSvg(
    id,
    `
    <linearGradient id="${id}_band" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="${bandGold ? '#fef08a' : '#f8fafc'}"/>
      <stop offset="50%" stop-color="${bandGold ? '#f59e0b' : '#94a3b8'}"/>
      <stop offset="100%" stop-color="${bandGold ? '#92400e' : '#334155'}"/>
    </linearGradient>
    <radialGradient id="${id}_gem" cx="35%" cy="30%" r="72%">
      <stop offset="0%" stop-color="${colorHi}"/>
      <stop offset="52%" stop-color="${colorMid}"/>
      <stop offset="100%" stop-color="${colorLo}"/>
    </radialGradient>
    `,
    `
    <!-- Espessura inferior 3D do aro -->
    <path d="M12 40 C12 51, 20 58, 32 58 C44 58, 52 51, 52 40 L52 36 C52 47, 44 54, 32 54 C20 54, 12 47, 12 36 Z"
          fill="${bandGold ? '#78350f' : '#1e293b'}" stroke="#070a10" stroke-width="2"/>
    <!-- Aro superior inclinado -->
    <path d="M32 21 C45 21, 53 29, 53 38 C53 47, 45 54, 32 54 C19 54, 11 47, 11 38 C11 29, 19 21, 32 21 Z
             M32 28 C23 28, 18 32, 18 38 C18 43, 23 47, 32 47 C41 47, 46 43, 46 38 C46 32, 41 28, 32 28 Z"
          fill="url(#${id}_band)" fill-rule="evenodd" stroke="#070a10" stroke-width="2.2"/>
    <!-- Engaste e Gema facetada -->
    <polygon points="32,7 43,16 38,26 26,26 21,16" fill="url(#${id}_band)" stroke="#070a10" stroke-width="2"/>
    <polygon points="32,9 40,16 32,24 24,16" fill="url(#${id}_gem)" stroke="#070a10" stroke-width="1.4"/>
    <polygon points="32,10 36,15 32,18 28,15" fill="#ffffff" opacity="0.72"/>
    `,
  );
}

// 8. AMULETO 2.5D
function svgAmulet(id: string, isGold: boolean): string {
  return wrapSvg(
    id,
    `
    <linearGradient id="${id}_chain" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${isGold ? '#fef9c3' : '#f8fafc'}"/>
      <stop offset="50%" stop-color="${isGold ? '#f59e0b' : '#94a3b8'}"/>
      <stop offset="100%" stop-color="${isGold ? '#92400e' : '#475569'}"/>
    </linearGradient>
    <radialGradient id="${id}_gem" cx="35%" cy="30%" r="72%">
      <stop offset="0%" stop-color="${isGold ? '#e0f2fe' : '#f8fafc'}"/>
      <stop offset="55%" stop-color="${isGold ? '#0ea5e9' : '#38bdf8'}"/>
      <stop offset="100%" stop-color="${isGold ? '#1e3a8a' : '#0369a1'}"/>
    </radialGradient>
    `,
    `
    <path d="M14 10 Q18 26 32 33 Q46 26 50 10" fill="none" stroke="#070a10" stroke-width="5.5"/>
    <path d="M14 10 Q18 26 32 33 Q46 26 50 10" fill="none" stroke="url(#${id}_chain)" stroke-width="3" stroke-dasharray="3 2"/>
    <!-- Sombra de espessura do medalhão -->
    <polygon points="34,29 48,42 34,58 20,42" fill="${isGold ? '#78350f' : '#1e293b'}" stroke="#070a10" stroke-width="2"/>
    <!-- Face iluminada -->
    <polygon points="32,26 46,40 32,56 18,40" fill="url(#${id}_chain)" stroke="#070a10" stroke-width="2.3"/>
    <polygon points="32,31 41,40 32,51 23,40" fill="url(#${id}_gem)" stroke="#070a10" stroke-width="1.5"/>
    <polygon points="32,33 36,38 32,42 28,38" fill="#ffffff" opacity="0.8"/>
    `,
  );
}

// 9. MOCHILA 2.5D EM PERSPECTIVA 3/4
function svgBackpack(id: string, isRoyal: boolean): string {
  const hi = isRoyal ? '#60a5fa' : '#e29e5e';
  const mid = isRoyal ? '#2563eb' : '#a8612b';
  const lo = isRoyal ? '#1e3a8a' : '#5e2e0d';
  const trim = isRoyal ? '#fef08a' : '#f59e0b';
  return wrapSvg(
    id,
    `
    <linearGradient id="${id}_bp" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="${hi}"/>
      <stop offset="55%" stop-color="${mid}"/>
      <stop offset="100%" stop-color="${lo}"/>
    </linearGradient>
    `,
    `
    <path d="M25 14 C25 7, 39 7, 39 14" fill="none" stroke="#070a10" stroke-width="4.5"/>
    <path d="M25 14 C25 7, 39 7, 39 14" fill="none" stroke="${trim}" stroke-width="2.2"/>
    <!-- Lateral direita sombreada 3/4 -->
    <path d="M43 16 C49 16, 53 20, 53 27 L54 48 C54 53, 49 55, 42 55 Z" fill="${lo}" stroke="#070a10" stroke-width="2.1"/>
    <!-- Bolso esquerdo -->
    <rect x="8" y="29" width="8" height="20" rx="3" fill="url(#${id}_bp)" stroke="#070a10" stroke-width="2"/>
    <!-- Corpo principal inclinado 3/4 -->
    <path d="M13 20 C13 13, 21 11, 30 11 C40 11, 46 13, 46 20 L47 49 C47 54, 42 56, 30 56 C18 56, 12 54, 12 49 Z"
          fill="url(#${id}_bp)" stroke="#070a10" stroke-width="2.3"/>
    <!-- Tampa volumosa -->
    <path d="M12 21 C12 14, 21 12, 30 12 C40 12, 47 14, 47 21 L46 32 Q30 37 13 32 Z"
          fill="url(#${id}_bp)" stroke="#070a10" stroke-width="2.1"/>
    <path d="M16 16 Q30 13 43 16" stroke="#fff" stroke-width="1.6" fill="none" opacity="0.65"/>
    <!-- Tiras + fivela -->
    <rect x="19" y="26" width="4" height="16" rx="1" fill="#451a03" stroke="#070a10" stroke-width="1.4"/>
    <rect x="36" y="26" width="4" height="16" rx="1" fill="#451a03" stroke="#070a10" stroke-width="1.4"/>
    <rect x="26" y="30" width="8" height="7" rx="1.5" fill="${trim}" stroke="#070a10" stroke-width="1.6"/>
    <!-- Bolso frontal -->
    <rect x="17" y="40" width="25" height="12" rx="3" fill="${lo}" stroke="#070a10" stroke-width="1.8"/>
    <circle cx="29.5" cy="45" r="2.3" fill="${isRoyal ? '#38bdf8' : trim}" stroke="#070a10" stroke-width="1.2"/>
    `,
  );
}

// 10. FLECHAS 2.5D
function svgAmmo(id: string, isBurst: boolean): string {
  const tipHi = isBurst ? '#fef08a' : '#f8fafc';
  const tipLo = isBurst ? '#ef4444' : '#64748b';
  const fletch = isBurst ? '#fb923c' : '#ef4444';
  const drawArrow = (ox: number, oy: number) => `
    <g transform="translate(${ox}, ${oy})">
      <line x1="14" y1="50" x2="48" y2="16" stroke="#070a10" stroke-width="5"/>
      <line x1="14" y1="50" x2="48" y2="16" stroke="#b45309" stroke-width="2.6"/>
      <polygon points="10,48 16,42 19,45 13,51" fill="${fletch}" stroke="#070a10" stroke-width="1.4"/>
      <polygon points="13,51 19,45 22,48 16,54" fill="#fef08a" stroke="#070a10" stroke-width="1.4"/>
      <polygon points="53,11 41,15 45,19 49,23" fill="url(#${id}_tip)" stroke="#070a10" stroke-width="1.8"/>
    </g>
  `;
  return wrapSvg(
    id,
    `<linearGradient id="${id}_tip" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${tipHi}"/><stop offset="100%" stop-color="${tipLo}"/>
    </linearGradient>`,
    `${drawArrow(-6, -4)}${drawArrow(0, 0)}${drawArrow(6, 4)}`,
  );
}

// 11. POÇÃO ARREDONDADA 2.5D COM LÍQUIDO BRILHANTE
function svgPotion(id: string, liqHi: string, liqMid: string, liqLo: string): string {
  return wrapSvg(
    id,
    `
    <linearGradient id="${id}_cork" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#f59e0b"/>
      <stop offset="55%" stop-color="#92400e"/>
      <stop offset="100%" stop-color="#451a03"/>
    </linearGradient>
    <radialGradient id="${id}_liq" cx="35%" cy="32%" r="75%">
      <stop offset="0%" stop-color="${liqHi}"/>
      <stop offset="52%" stop-color="${liqMid}"/>
      <stop offset="100%" stop-color="${liqLo}"/>
    </radialGradient>
    <linearGradient id="${id}_glass" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f1f5f9"/>
      <stop offset="50%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#475569"/>
    </linearGradient>
    `,
    `
    <ellipse cx="32" cy="9" rx="6" ry="2.2" fill="#d97706" stroke="#070a10" stroke-width="1.6"/>
    <path d="M26 9 L38 9 L36 16 L28 16 Z" fill="url(#${id}_cork)" stroke="#070a10" stroke-width="2"/>
    <rect x="23" y="14" width="18" height="5.5" rx="2.5" fill="url(#${id}_glass)" stroke="#070a10" stroke-width="2"/>
    <path d="M26 19.5 L38 19.5 L38 26 C47 30, 52 38, 50 47 C48 54, 41 57.5, 32 57.5 C23 57.5, 16 54, 14 47 C12 38, 17 30, 26 26 Z"
          fill="#cbd5e1" fill-opacity="0.34" stroke="#070a10" stroke-width="2.4"/>
    <path d="M17 36 Q32 32.5 47 36 C49 44, 46 54, 32 55 C18 54, 15 44, 17 36 Z"
          fill="url(#${id}_liq)" stroke="#070a10" stroke-width="1.3"/>
    <ellipse cx="32" cy="36" rx="14.5" ry="3.5" fill="${liqHi}" opacity="0.88"/>
    <circle cx="27" cy="45" r="2.2" fill="#fff" opacity="0.72"/>
    <circle cx="37" cy="41.5" r="1.5" fill="#fff" opacity="0.6"/>
    <circle cx="33" cy="49.5" r="1.2" fill="#fff" opacity="0.55"/>
    <path d="M20 32 C17 38, 17 45, 21 49" stroke="#ffffff" stroke-width="2.6" fill="none" opacity="0.92"/>
    <circle cx="22" cy="28" r="1.5" fill="#ffffff" opacity="0.9"/>
    `,
  );
}

// 12. OURO & PEDRA DE FORJA 2.5D
function svgGold(): string {
  const coin = (cx: number, cy: number) => `
    <ellipse cx="${cx}" cy="${cy + 3.4}" rx="12" ry="8.5" fill="#78350f" stroke="#070a10" stroke-width="2"/>
    <ellipse cx="${cx}" cy="${cy}" rx="12" ry="8.5" fill="url(#gold_g)" stroke="#070a10" stroke-width="2"/>
    <ellipse cx="${cx}" cy="${cy}" rx="8.2" ry="5.6" fill="none" stroke="#b45309" stroke-width="1.3"/>
    <rect x="${cx - 1.5}" y="${cy - 3.3}" width="3" height="6.6" rx="1" fill="#b45309"/>
  `;
  return wrapSvg(
    'gold',
    `<linearGradient id="gold_g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fef9c3"/>
      <stop offset="50%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#b45309"/>
    </linearGradient>`,
    `${coin(39, 23)}${coin(23, 36)}${coin(40, 42)}`,
  );
}

function svgForgeStone(): string {
  return wrapSvg(
    'stone',
    `<linearGradient id="st_hi" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0f9ff"/>
      <stop offset="45%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#075985"/>
    </linearGradient>`,
    `
    <!-- Cristal 2.5D facetado -->
    <polygon points="32,7 51,22 46,50 32,57 18,50 13,22" fill="url(#st_hi)" stroke="#070a10" stroke-width="2.4"/>
    <polygon points="32,8 49,22 32,33 15,22" fill="#e0f2fe" opacity="0.78"/>
    <polygon points="32,33 49,22 45,49 32,56" fill="#0369a1" opacity="0.68"/>
    <polygon points="32,19 40,32 32,45 24,32" fill="#ffffff" opacity="0.9"/>
    `,
  );
}

function svgLoot(kind: 'claw' | 'tail' | 'silk' | 'skull'): string {
  if (kind === 'claw') {
    return wrapSvg(
      'claw',
      `<linearGradient id="cl_g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#ecfccb"/><stop offset="55%" stop-color="#65a30d"/><stop offset="100%" stop-color="#365314"/>
      </linearGradient>`,
      `
      <path d="M46 9 C51 22, 43 41, 23 54 L14 45 C31 35, 39 22, 46 9 Z" fill="url(#cl_g)" stroke="#070a10" stroke-width="2.4"/>
      <path d="M13 43 L25 55 L19 57 L10 49 Z" fill="#92400e" stroke="#070a10" stroke-width="2"/>
      <path d="M44 14 Q37 29 22 44" stroke="#ffffff" stroke-width="1.6" fill="none" opacity="0.8"/>
      `,
    );
  }
  if (kind === 'tail') {
    return wrapSvg(
      'tail',
      `<linearGradient id="tl_g" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#92400e"/><stop offset="60%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#fef08a"/>
      </linearGradient>`,
      `
      <path d="M14 51 C16 36, 26 24, 42 18 L48 25 C34 32, 26 42, 22 54 Z" fill="url(#tl_g)" stroke="#070a10" stroke-width="2.4"/>
      <path d="M41 18 C47 10, 54 11, 55 18 C51 23, 47 26, 42 24 Z" fill="#4ade80" stroke="#070a10" stroke-width="2.2"/>
      <circle cx="49" cy="16" r="1.8" fill="#dcfce7"/>
      `,
    );
  }
  if (kind === 'silk') {
    return wrapSvg(
      'silk',
      `<radialGradient id="sk_g" cx="35%" cy="30%" r="72%">
        <stop offset="0%" stop-color="#ffffff"/><stop offset="60%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#64748b"/>
      </radialGradient>`,
      `
      <path d="M16 20 C24 11, 41 12, 49 22 C54 31, 50 48, 39 52 C27 55, 14 47, 13 35 C12 27, 14 23, 16 20 Z" fill="url(#sk_g)" stroke="#070a10" stroke-width="2.4"/>
      <path d="M18 26 Q32 36 47 25 M16 36 Q32 45 48 37 M25 17 Q32 33 27 50" stroke="#94a3b8" stroke-width="1.6" fill="none"/>
      `,
    );
  }
  return wrapSvg(
    'skull',
    `<radialGradient id="kl_g" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#ffffff"/><stop offset="62%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/>
    </radialGradient>`,
    `
    <path d="M15 28 C15 14, 24 9, 32 9 C40 9, 49 14, 49 28 C49 36, 44 41, 41 44 L41 53 L23 53 L23 44 C20 41, 15 36, 15 28 Z" fill="url(#kl_g)" stroke="#070a10" stroke-width="2.4"/>
    <ellipse cx="25" cy="30" rx="4.5" ry="5.5" fill="#070a10"/>
    <ellipse cx="39" cy="30" rx="4.5" ry="5.5" fill="#070a10"/>
    <circle cx="25" cy="30" r="1.7" fill="#38bdf8"/>
    <circle cx="39" cy="30" r="1.7" fill="#38bdf8"/>
    <polygon points="32,35 35,41 29,41" fill="#1e293b"/>
    <line x1="27" y1="47" x2="27" y2="53" stroke="#070a10" stroke-width="1.6"/>
    <line x1="32" y1="47" x2="32" y2="53" stroke="#070a10" stroke-width="1.6"/>
    <line x1="37" y1="47" x2="37" y2="53" stroke="#070a10" stroke-width="1.6"/>
    `,
  );
}

// 13. MAGIAS F1–F10 EM MEDALHÃO CHANFRADO 2.5D
function svgSpell(slot: string): string {
  const id = `sp_${slot}`;
  const frameBg = (c1: string, c2: string, rimHi: string, rimLo: string) => `
    <radialGradient id="${id}_bg" cx="40%" cy="32%" r="72%">
      <stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/>
    </radialGradient>
    <linearGradient id="${id}_rim" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${rimHi}"/><stop offset="100%" stop-color="${rimLo}"/>
    </linearGradient>
    <rect x="4" y="6" width="56" height="54" rx="11" fill="#05070c" opacity="0.65"/>
    <rect x="4" y="4" width="56" height="54" rx="11" fill="url(#${id}_bg)" stroke="url(#${id}_rim)" stroke-width="2.8"/>
    <path d="M12 6.5 L52 6.5" stroke="#ffffff" stroke-opacity="0.4" stroke-width="1.4"/>
    <rect x="8" y="8" width="48" height="46" rx="8" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.1"/>
  `;

  if (slot === 'f1' || slot === 'f2') {
    const isGran = slot === 'f2';
    return wrapSvg(
      id,
      `<linearGradient id="${id}_g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${isGran ? '#fef9c3' : '#d1fae5'}"/>
        <stop offset="100%" stop-color="${isGran ? '#d97706' : '#059669'}"/>
      </linearGradient>`,
      `
      ${frameBg(isGran ? '#78350f' : '#065f46', '#090c14', isGran ? '#fef08a' : '#6ee7b7', isGran ? '#b45309' : '#047857')}
      <path d="M27 12 L37 12 L37 26 L51 26 L51 36 L37 36 L37 50 L27 50 L27 36 L13 36 L13 26 L27 26 Z"
            fill="url(#${id}_g)" stroke="#070a10" stroke-width="2.2"/>
      <circle cx="32" cy="31" r="5" fill="#ffffff" opacity="0.88"/>
      `,
      false,
    );
  }
  if (slot === 'f3' || slot === 'f5' || slot === 'f10') {
    const cMain = slot === 'f10' ? '#fbbf24' : slot === 'f5' ? '#f87171' : '#38bdf8';
    const cHi = slot === 'f10' ? '#fef9c3' : slot === 'f5' ? '#fecaca' : '#e0f2fe';
    const cBg = slot === 'f10' ? '#582907' : slot === 'f5' ? '#631010' : '#0c4a6e';
    return wrapSvg(
      id,
      ``,
      `
      ${frameBg(cBg, '#090c14', cHi, cMain)}
      <path d="M14 25 C18 12, 42 9, 50 23 C41 17, 25 19, 21 28 Z" fill="${cMain}" stroke="#070a10" stroke-width="2"/>
      <path d="M50 37 C46 50, 22 53, 14 39 C23 45, 39 43, 43 34 Z" fill="${cMain}" stroke="#070a10" stroke-width="2"/>
      <polygon points="32,16 44,31 32,46 20,31" fill="#ffffff" stroke="#070a10" stroke-width="2"/>
      `,
      false,
    );
  }
  if (slot === 'f4') {
    return wrapSvg(
      id,
      `<linearGradient id="${id}_g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#f0f9ff"/><stop offset="100%" stop-color="#0284c7"/>
      </linearGradient>`,
      `
      ${frameBg('#0c4a6e', '#090c14', '#bae6fd', '#0284c7')}
      <polygon points="44,10 21,32 34,34 19,52 45,29 33,27" fill="url(#${id}_g)" stroke="#070a10" stroke-width="2.2"/>
      `,
      false,
    );
  }
  if (slot === 'f6') {
    return wrapSvg(
      id,
      `<radialGradient id="${id}_g" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#f3e8ff"/><stop offset="55%" stop-color="#a855f7"/><stop offset="100%" stop-color="#4c1d95"/>
      </radialGradient>`,
      `
      ${frameBg('#4c1d95', '#090b12', '#e9d5ff', '#9333ea')}
      <path d="M18 29 C18 16, 25 12, 32 12 C39 12, 46 16, 46 29 C46 36, 42 40, 39 42 L39 50 L25 50 L25 42 C22 40, 18 36, 18 29 Z"
            fill="url(#${id}_g)" stroke="#070a10" stroke-width="2.2"/>
      <circle cx="26" cy="29" r="3.5" fill="#070a10"/>
      <circle cx="38" cy="29" r="3.5" fill="#070a10"/>
      <circle cx="26" cy="29" r="1.5" fill="#f0abfc"/>
      <circle cx="38" cy="29" r="1.5" fill="#f0abfc"/>
      `,
      false,
    );
  }
  if (slot === 'f7') {
    return wrapSvg(
      id,
      `<radialGradient id="${id}_g" cx="45%" cy="55%" r="65%">
        <stop offset="0%" stop-color="#fef9c3"/><stop offset="50%" stop-color="#f97316"/><stop offset="100%" stop-color="#991b1b"/>
      </radialGradient>`,
      `
      ${frameBg('#7c2d12', '#090b12', '#fed7aa', '#ea580c')}
      <path d="M32 10 C42 20, 49 28, 48 39 C47 49, 40 53, 32 53 C24 53, 17 49, 16 39 C15 29, 22 22, 27 16 C27 21, 30 23, 32 10 Z"
            fill="url(#${id}_g)" stroke="#070a10" stroke-width="2.2"/>
      <path d="M32 27 C37 34, 39 41, 32 48 C25 41, 27 34, 32 27 Z" fill="#fef08a"/>
      `,
      false,
    );
  }
  if (slot === 'f8') {
    return wrapSvg(
      id,
      ``,
      `
      ${frameBg('#0e7490', '#090b12', '#a5f3fc', '#0891b2')}
      <path d="M13 43 L36 15 L51 13 L39 32 L49 35 L25 50 Z" fill="#38bdf8" stroke="#070a10" stroke-width="2.2"/>
      <path d="M20 42 L38 21 L46 19 L34 35 Z" fill="#e0f2fe"/>
      <line x1="12" y1="25" x2="26" y2="25" stroke="#a5f3fc" stroke-width="2.2"/>
      <line x1="10" y1="33" x2="22" y2="33" stroke="#a5f3fc" stroke-width="2.2"/>
      `,
      false,
    );
  }
  return wrapSvg(
    id,
    `<linearGradient id="${id}_g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0f9ff"/><stop offset="50%" stop-color="#3b82f6"/><stop offset="100%" stop-color="#1e3a8a"/>
    </linearGradient>`,
    `
    ${frameBg('#1e3a8a', '#090b12', '#bfdbfe', '#2563eb')}
    <path d="M17 15 Q32 11 47 15 L46 33 C46 42, 39 49, 32 53 C25 49, 18 42, 18 33 Z"
          fill="url(#${id}_g)" stroke="#070a10" stroke-width="2.2"/>
    <polygon points="32,20 38,31 32,42 26,31" fill="#ffffff" opacity="0.88"/>
    `,
    false,
  );
}

// 14. ARCOS & BESTAS 2.5D (PALADIN)
function svgBow(id: string, woodHi: string, woodMid: string, woodLo: string, tipHi: string, tipMid: string, isWinged = false): string {
  return wrapSvg(
    id,
    `
    <linearGradient id="${id}_w" x1="12%" y1="10%" x2="88%" y2="90%">
      <stop offset="0%" stop-color="${woodHi}"/><stop offset="50%" stop-color="${woodMid}"/><stop offset="100%" stop-color="${woodLo}"/>
    </linearGradient>
    <linearGradient id="${id}_t" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${tipHi}"/><stop offset="100%" stop-color="${tipMid}"/>
    </linearGradient>
    `,
    `
    <!-- Corda tensionada 3/4 -->
    <line x1="20" y1="10" x2="12" y2="33" stroke="#e2e8f0" stroke-width="1.6"/>
    <line x1="12" y1="33" x2="21" y2="54" stroke="#e2e8f0" stroke-width="1.6"/>
    ${
      isWinged
        ? `<path d="M40 12 C51 7, 57 14, 52 24 C47 21, 44 19, 39 17 Z" fill="url(#${id}_t)" stroke="#070a10" stroke-width="1.8"/>
           <path d="M40 52 C51 57, 57 50, 52 40 C47 43, 44 45, 39 47 Z" fill="url(#${id}_t)" stroke="#070a10" stroke-width="1.8"/>`
        : ''
    }
    <!-- Arco em perspectiva 2.5D -->
    <path d="M20 9 C38 8, 50 18, 50 32 C50 46, 38 56, 20 55 C28 49, 41 43, 41 32 C41 21, 28 15, 20 9 Z"
          fill="url(#${id}_w)" stroke="#070a10" stroke-width="2.3"/>
    <path d="M27 13 C39 14, 46 21, 46 31" stroke="#fff" stroke-width="1.5" fill="none" opacity="0.72"/>
    <!-- Empunhadura central dourada -->
    <rect x="39" y="26" width="8" height="12" rx="2" fill="url(#${id}_t)" stroke="#070a10" stroke-width="1.8"/>
    <!-- Flecha armada -->
    <line x1="12" y1="32" x2="55" y2="32" stroke="#070a10" stroke-width="4.4"/>
    <line x1="12" y1="32" x2="55" y2="32" stroke="#d97706" stroke-width="2.1"/>
    <polygon points="59,32 48,26 51,32 48,38" fill="url(#${id}_t)" stroke="#070a10" stroke-width="1.7"/>
    <polygon points="10,29 17,29 14,32 17,35 10,35" fill="#ef4444" stroke="#070a10" stroke-width="1.2"/>
    `,
  );
}

function svgCrossbow(id: string): string {
  return wrapSvg(
    id,
    makeMetalDefs(id, THEMES.albino),
    `
    <!-- Arco metálico frontal da besta -->
    <path d="M16 14 C27 7, 45 14, 53 31 L47 34 C41 20, 27 14, 18 19 Z" fill="url(#${id}_m)" stroke="#070a10" stroke-width="2.2"/>
    <line x1="17" y1="16" x2="21" y2="41" stroke="#e2e8f0" stroke-width="1.5"/>
    <line x1="49" y1="32" x2="21" y2="41" stroke="#e2e8f0" stroke-width="1.5"/>
    <!-- Coronha em 3/4 -->
    <path d="M12 49 L41 20 L46 25 L22 50 L15 56 L9 52 Z" fill="url(#${id}_trim)" stroke="#070a10" stroke-width="2.3"/>
    <!-- Virote carregado -->
    <line x1="21" y1="41" x2="53" y2="9" stroke="#070a10" stroke-width="4.4"/>
    <line x1="21" y1="41" x2="53" y2="9" stroke="#fbbf24" stroke-width="2.1"/>
    <polygon points="57,6 45,10 50,15" fill="#38bdf8" stroke="#070a10" stroke-width="1.6"/>
    `,
  );
}

// 15. VARINHAS, CAJADOS & CETROS 2.5D (SORCERER / DRUID)
function svgWand(id: string, staffHi: string, staffLo: string, orbHi: string, orbMid: string, orbLo: string, style: 'wand' | 'fire' | 'ice' | 'arcane'): string {
  return wrapSvg(
    id,
    `
    <linearGradient id="${id}_st" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${staffHi}"/><stop offset="100%" stop-color="${staffLo}"/>
    </linearGradient>
    <radialGradient id="${id}_ob" cx="35%" cy="30%" r="72%">
      <stop offset="0%" stop-color="${orbHi}"/><stop offset="52%" stop-color="${orbMid}"/><stop offset="100%" stop-color="${orbLo}"/>
    </radialGradient>
    `,
    `
    <!-- Haste diagonal 2.5D -->
    <path d="M10 52 L44 18 L48 22 L14 56 Z" fill="url(#${id}_st)" stroke="#070a10" stroke-width="2.2"/>
    <circle cx="12" cy="54" r="3.5" fill="#fbbf24" stroke="#070a10" stroke-width="1.8"/>
    <!-- Engaste superior -->
    ${
      style === 'fire'
        ? `<path d="M36 17 C36 9, 49 6, 54 14 C57 21, 51 28, 43 26 Z" fill="#f97316" opacity="0.68"/>`
        : style === 'ice'
          ? `<polygon points="48,5 56,14 48,25 38,16" fill="#a7f3d0" opacity="0.5"/>`
          : style === 'arcane'
            ? `<path d="M34 14 C40 4, 57 7, 56 22 C52 14, 44 13, 39 20 Z" fill="#fef08a" stroke="#070a10" stroke-width="1.8"/>`
            : ''
    }
    <path d="M37 22 L44 14 L51 21 L44 29 Z" fill="#fbbf24" stroke="#070a10" stroke-width="1.9"/>
    <circle cx="46" cy="17" r="${style === 'wand' ? 6.5 : 8.5}" fill="url(#${id}_ob)" stroke="#070a10" stroke-width="2.2"/>
    <circle cx="43.5" cy="14.5" r="2.4" fill="#ffffff" opacity="0.9"/>
    `,
  );
}

// 16. LIVROS MÁGICOS / SPELLBOOKS 2.5D (SORCERER / DRUID)
function svgBook(id: string, covHi: string, covMid: string, covLo: string, gemHi: string, gemMid: string, gemLo: string): string {
  return wrapSvg(
    id,
    `
    <linearGradient id="${id}_cv" x1="10%" y1="10%" x2="90%" y2="90%">
      <stop offset="0%" stop-color="${covHi}"/><stop offset="55%" stop-color="${covMid}"/><stop offset="100%" stop-color="${covLo}"/>
    </linearGradient>
    <radialGradient id="${id}_gm" cx="35%" cy="30%" r="72%">
      <stop offset="0%" stop-color="${gemHi}"/><stop offset="55%" stop-color="${gemMid}"/><stop offset="100%" stop-color="${gemLo}"/>
    </radialGradient>
    `,
    `
    <!-- Lombada e páginas em bloco 3D inclinado 3/4 -->
    <path d="M18 10 L51 14 L51 50 L20 55 L11 49 L11 15 Z" fill="#f5efe6" stroke="#070a10" stroke-width="2.2"/>
    <path d="M21 47 L50 43 L50 49 L20 54 Z" fill="#d6cbb9" stroke="#070a10" stroke-width="1.5"/>
    <!-- Capa traseira & frontal -->
    <path d="M11 15 L19 10 L51 14 L44 20 L18 17 L18 50 L11 47 Z" fill="${covLo}" stroke="#070a10" stroke-width="2"/>
    <path d="M18 16 L51 14 L50 46 L18 50 Z" fill="url(#${id}_cv)" stroke="#070a10" stroke-width="2.3"/>
    <path d="M21 20 L46 18 L46 42 L21 46 Z" fill="none" stroke="#fbbf24" stroke-width="1.5" opacity="0.85"/>
    <!-- Fecho dourado -->
    <rect x="46" y="27" width="6.5" height="7" rx="1.5" fill="#fbbf24" stroke="#070a10" stroke-width="1.6"/>
    <!-- Gema arcana central -->
    <polygon points="34,22 41,31 34,40 27,31" fill="url(#${id}_gm)" stroke="#070a10" stroke-width="1.8"/>
    <circle cx="32.5" cy="29" r="1.5" fill="#ffffff" opacity="0.9"/>
    `,
  );
}

// 17. MANTOS MÁGICOS / TÚNICAS 2.5D
function svgRobe(id: string, clothHi: string, clothMid: string, clothLo: string, trimColor: string, gemColor: string): string {
  return wrapSvg(
    id,
    `
    <linearGradient id="${id}_rb" x1="12%" y1="8%" x2="88%" y2="92%">
      <stop offset="0%" stop-color="${clothHi}"/><stop offset="52%" stop-color="${clothMid}"/><stop offset="100%" stop-color="${clothLo}"/>
    </linearGradient>
    `,
    `
    <!-- Gola alta arcana -->
    <path d="M22 9 L32 16 L42 9 L45 18 L32 23 L19 18 Z" fill="${clothLo}" stroke="#070a10" stroke-width="2"/>
    <!-- Mangas largas e corpo esvoaçante 3/4 -->
    <path d="M20 14 L7 29 L14 37 L20 31 L16 55 L48 55 L44 31 L50 37 L57 29 L44 14 L32 20 Z"
          fill="url(#${id}_rb)" stroke="#070a10" stroke-width="2.3"/>
    <!-- Faixa central e bordas douradas -->
    <path d="M28 21 L36 21 L37 54 L27 54 Z" fill="${trimColor}" stroke="#070a10" stroke-width="1.6"/>
    <path d="M18 39 L46 39 L46 44 L18 44 Z" fill="${trimColor}" stroke="#070a10" stroke-width="1.6"/>
    <polygon points="32,25 36,31 32,37 28,31" fill="${gemColor}" stroke="#070a10" stroke-width="1.5"/>
    <path d="M22 18 L11 30" stroke="#fff" stroke-width="1.5" opacity="0.6"/>
    `,
  );
}

function svgSpears(id: string): string {
  const drawSpear = (ox: number, oy: number) => `
    <g transform="translate(${ox}, ${oy})">
      <line x1="12" y1="52" x2="46" y2="18" stroke="#070a10" stroke-width="5.2"/>
      <line x1="12" y1="52" x2="46" y2="18" stroke="#92400e" stroke-width="2.8"/>
      <polygon points="54,10 38,16 48,26" fill="#fef08a" stroke="#070a10" stroke-width="1.9"/>
    </g>
  `;
  return wrapSvg(id, '', `${drawSpear(-5, -4)}${drawSpear(4, 4)}`);
}

export function buildAllSvgIconUrls(): Record<string, string> {
  return {
    potion_red: svgPotion('pot_r', '#fecaca', '#ef4444', '#7f1d1d'),
    potion_blue: svgPotion('pot_b', '#dbeafe', '#3b82f6', '#1e3a8a'),

    eq_helmet_leather: svgHelmet('hl_l', 'leather'),
    eq_helmet_iron: svgHelmet('hl_i', 'iron'),
    eq_helmet_gold: svgHelmet('hl_g', 'gold'),

    eq_armor_leather: svgArmor('ar_l', 'leather'),
    eq_armor_iron: svgArmor('ar_i', 'iron'),
    eq_armor_albino: svgArmor('ar_a', 'albino'),
    eq_armor_gold: svgArmor('ar_g', 'gold'),
    eq_armor_ranger: svgRobe('ar_rng', '#4ade80', '#15803d', '#052e16', '#b45309', '#fef08a'),
    eq_armor_paladin: svgArmor('ar_pal', 'albino'),
    eq_armor_archer: svgRobe('ar_arc', '#fde047', '#ca8a04', '#713f12', '#e2e8f0', '#38bdf8'),

    eq_robe_novice: svgRobe('rb_nov', '#93c5fd', '#2563eb', '#1e3a8a', '#fbbf24', '#38bdf8'),
    eq_robe_spirit: svgRobe('rb_spr', '#5eead4', '#0d9488', '#134e4a', '#e2e8f0', '#6ee7b7'),
    eq_robe_focus: svgRobe('rb_foc', '#fca5a5', '#dc2626', '#7f1d1d', '#fbbf24', '#fef08a'),
    eq_robe_royal: svgRobe('rb_roy', '#d8b4fe', '#7e22ce', '#3b0764', '#fbbf24', '#f43f5e'),

    eq_legs_leather: svgLegs('lg_l', 'leather'),
    eq_legs_iron: svgLegs('lg_i', 'iron'),
    eq_legs_gold: svgLegs('lg_g', 'gold'),

    eq_boots_leather: svgBoots('bt_l', 'leather'),
    eq_boots_haste: svgBoots('bt_h', 'haste'),

    eq_sword_iron: svgSword('sw_i', 'iron'),
    eq_sword_knight: svgSword('sw_k', 'gold'),
    eq_sword_wyvern: svgSword('sw_w', 'albino'),
    eq_sword_fire: svgSword('sw_f', 'fire'),

    eq_bow_hunter: svgBow('bw_h', '#e29e5e', '#925120', '#451a03', '#e2e8f0', '#64748b', false),
    eq_bow_composite: svgBow('bw_c', '#e2e8f0', '#64748b', '#1e293b', '#fef08a', '#d97706', false),
    eq_crossbow_imperial: svgCrossbow('cb_i'),
    eq_bow_celestial: svgBow('bw_w', '#fef9c3', '#f59e0b', '#78350f', '#e0f2fe', '#0284c7', true),

    eq_wand_apprentice: svgWand('wn_a', '#c08457', '#572b0b', '#e0f2fe', '#38bdf8', '#0369a1', 'wand'),
    eq_wand_inferno: svgWand('wn_f', '#475569', '#0f172a', '#fef08a', '#f97316', '#991b1b', 'fire'),
    eq_rod_glacial: svgWand('rd_g', '#cbd5e1', '#334155', '#ecfdf5', '#10b981', '#065f46', 'ice'),
    eq_scepter_arcane: svgWand('sc_a', '#fef08a', '#92400e', '#f5d0fe', '#a855f7', '#4c1d95', 'arcane'),

    eq_shield_wood: svgShield('sh_w', 'wood'),
    eq_shield_iron: svgShield('sh_i', 'iron'),
    eq_shield_tower: svgShield('sh_t', 'albino'),
    eq_shield_demon: svgShield('sh_d', 'demon'),

    eq_book_novice: svgBook('bk_n', '#d97706', '#78350f', '#451a03', '#e0f2fe', '#38bdf8', '#0369a1'),
    eq_book_enlightened: svgBook('bk_e', '#60a5fa', '#1d4ed8', '#1e3a8a', '#fef9c3', '#fbbf24', '#b45309'),
    eq_book_warding: svgBook('bk_w', '#4ade80', '#15803d', '#052e16', '#fecaca', '#ef4444', '#7f1d1d'),
    eq_book_umbral: svgBook('bk_u', '#c084fc', '#6b21a8', '#2e1065', '#fdf2f8', '#f43f5e', '#881337'),

    eq_ring_green: svgRing('rg_gr', '#dcfce7', '#22c55e', '#14532d', true),
    eq_ring_gold: svgRing('rg_gd', '#fee2e2', '#ef4444', '#7f1d1d', true),

    eq_amulet_silver: svgAmulet('am_s', false),
    eq_amulet_gold: svgAmulet('am_g', true),

    eq_backpack_leather: svgBackpack('bp_l', false),
    eq_backpack_royal: svgBackpack('bp_r', true),

    eq_ammo_arrows: svgAmmo('am_a', false),
    eq_ammo_spears: svgSpears('am_s'),
    eq_ammo_burst: svgAmmo('am_b', true),
    eq_ammo_crystal: svgAmmo('am_c', false),

    item_gold: svgGold(),
    item_stone: svgForgeStone(),
    item_claw: svgLoot('claw'),
    item_tail: svgLoot('tail'),
    item_silk: svgLoot('silk'),
    item_skull: svgLoot('skull'),

    spell_f1: svgSpell('f1'),
    spell_f2: svgSpell('f2'),
    spell_f3: svgSpell('f3'),
    spell_f4: svgSpell('f4'),
    spell_f5: svgSpell('f5'),
    spell_f6: svgSpell('f6'),
    spell_f7: svgSpell('f7'),
    spell_f8: svgSpell('f8'),
    spell_f9: svgSpell('f9'),
    spell_f10: svgSpell('f10'),
    ...buildEmptySlotSilhouetteUrls(),
  };
}

export function svgEmptySlot(slot: string): string {
  const stroke = '#9ca3af';
  const fill = '#71717a';
  let body = '';

  switch (slot) {
    case 'amuleto':
      body = `
        <path d="M14 12 C18 26, 26 33, 32 35 C38 33, 46 26, 50 12" fill="none" stroke="${stroke}" stroke-width="3.2"/>
        <circle cx="20" cy="22" r="2" fill="${stroke}"/>
        <circle cx="44" cy="22" r="2" fill="${stroke}"/>
        <polygon points="32,33 44,44 32,56 20,44" fill="${fill}" fill-opacity="0.32" stroke="${stroke}" stroke-width="3"/>
        <polygon points="32,39 38,44 32,50 26,44" fill="${stroke}" fill-opacity="0.45"/>
      `;
      break;
    case 'elmo':
      body = `
        <path d="M27 8 L37 8 L35 15 L29 15 Z" fill="${fill}" fill-opacity="0.35" stroke="${stroke}" stroke-width="2.4"/>
        <path d="M14 33 C14 18, 22 13, 32 13 C42 13, 50 18, 50 33 L47 52 L37 52 L36 37 L28 37 L27 52 L17 52 Z" fill="${fill}" fill-opacity="0.32" stroke="${stroke}" stroke-width="3"/>
        <path d="M18 30 L46 30" stroke="${stroke}" stroke-width="2.8"/>
        <line x1="32" y1="15" x2="32" y2="35" stroke="${stroke}" stroke-width="2.4"/>
      `;
      break;
    case 'mochila':
      body = `
        <path d="M23 16 C23 9, 41 9, 41 16" fill="none" stroke="${stroke}" stroke-width="3"/>
        <rect x="14" y="16" width="36" height="38" rx="8" fill="${fill}" fill-opacity="0.32" stroke="${stroke}" stroke-width="3"/>
        <path d="M15 26 C24 35, 40 35, 49 26" fill="${fill}" fill-opacity="0.22" stroke="${stroke}" stroke-width="2.6"/>
        <rect x="27" y="30" width="10" height="8" rx="2" fill="${stroke}" fill-opacity="0.4" stroke="${stroke}" stroke-width="2.4"/>
        <path d="M20 43 L44 43" stroke="${stroke}" stroke-width="2.2"/>
      `;
      break;
    case 'arma':
      body = `
        <polygon points="52,10 54,18 30,42 22,34 46,10" fill="${fill}" fill-opacity="0.35" stroke="${stroke}" stroke-width="2.8"/>
        <line x1="48" y1="16" x2="27" y2="37" stroke="${stroke}" stroke-width="2"/>
        <path d="M17 31 L33 47" stroke="${stroke}" stroke-width="4.2"/>
        <line x1="23" y1="41" x2="13" y2="51" stroke="${stroke}" stroke-width="3.6"/>
        <circle cx="12" cy="52" r="3.5" fill="${fill}" fill-opacity="0.4" stroke="${stroke}" stroke-width="2.4"/>
      `;
      break;
    case 'armadura':
      body = `
        <path d="M10 18 L23 12 L32 19 L41 12 L54 18 L50 32 L44 31 L43 53 L21 53 L20 31 L14 32 Z" fill="${fill}" fill-opacity="0.32" stroke="${stroke}" stroke-width="3"/>
        <path d="M23 13 Q32 23 41 13" fill="none" stroke="${stroke}" stroke-width="2.4"/>
        <line x1="21" y1="41" x2="43" y2="41" stroke="${stroke}" stroke-width="2.4"/>
      `;
      break;
    case 'escudo':
      body = `
        <path d="M14 13 Q32 8 50 13 L48 35 C47 45, 40 51, 32 56 C24 51, 17 45, 16 35 Z" fill="${fill}" fill-opacity="0.32" stroke="${stroke}" stroke-width="3"/>
        <path d="M20 18 Q32 15 44 18 L43 34 C42 41, 37 46, 32 50 C27 46, 22 41, 21 34 Z" fill="none" stroke="${stroke}" stroke-width="2"/>
        <polygon points="32,23 38,32 32,41 26,32" fill="${stroke}" fill-opacity="0.45"/>
      `;
      break;
    case 'anel':
      body = `
        <polygon points="32,9 41,18 32,27 23,18" fill="${stroke}" fill-opacity="0.45" stroke="${stroke}" stroke-width="2.6"/>
        <circle cx="32" cy="39" r="14.5" fill="${fill}" fill-opacity="0.28" stroke="${stroke}" stroke-width="3.2"/>
        <circle cx="32" cy="39" r="7.5" fill="#0b0d12" fill-opacity="0.7" stroke="${stroke}" stroke-width="2.6"/>
      `;
      break;
    case 'pernas':
      body = `
        <path d="M17 12 L47 12 L50 54 L36 54 L32 33 L28 54 L14 54 Z" fill="${fill}" fill-opacity="0.32" stroke="${stroke}" stroke-width="3"/>
        <line x1="17" y1="20" x2="47" y2="20" stroke="${stroke}" stroke-width="2.6"/>
        <rect x="29" y="13" width="6" height="6" rx="1" fill="${stroke}" fill-opacity="0.45"/>
      `;
      break;
    case 'municao':
      body = `
        <line x1="16" y1="48" x2="48" y2="16" stroke="${stroke}" stroke-width="3.4"/>
        <polygon points="51,13 38,16 48,26" fill="${stroke}" fill-opacity="0.55" stroke="${stroke}" stroke-width="2.4"/>
        <path d="M16 48 L11 42 M16 48 L22 53 M21 43 L16 37 M21 43 L27 48" stroke="${stroke}" stroke-width="2.8"/>
      `;
      break;
    case 'botas':
      body = `
        <path d="M11 16 L24 16 L24 39 L31 44 L31 51 L10 51 Z" fill="${fill}" fill-opacity="0.32" stroke="${stroke}" stroke-width="2.8"/>
        <path d="M35 16 L48 16 L48 39 L55 44 L55 51 L34 51 Z" fill="${fill}" fill-opacity="0.32" stroke="${stroke}" stroke-width="2.8"/>
        <line x1="10" y1="46" x2="31" y2="46" stroke="${stroke}" stroke-width="2"/>
        <line x1="34" y1="46" x2="55" y2="46" stroke="${stroke}" stroke-width="2"/>
      `;
      break;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
  <g stroke-linejoin="round" stroke-linecap="round">${body}</g>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export function buildEmptySlotSilhouetteUrls(): Record<string, string> {
  return {
    empty_amuleto: svgEmptySlot('amuleto'),
    empty_elmo: svgEmptySlot('elmo'),
    empty_mochila: svgEmptySlot('mochila'),
    empty_arma: svgEmptySlot('arma'),
    empty_armadura: svgEmptySlot('armadura'),
    empty_escudo: svgEmptySlot('escudo'),
    empty_anel: svgEmptySlot('anel'),
    empty_pernas: svgEmptySlot('pernas'),
    empty_municao: svgEmptySlot('municao'),
    empty_botas: svgEmptySlot('botas'),
  };
}

export const EMPTY_SLOT_SVG_URLS: Record<string, string> = buildEmptySlotSilhouetteUrls();
