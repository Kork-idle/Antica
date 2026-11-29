export type CharacterClass = 'knight' | 'paladin' | 'sorcerer' | 'druid';
export type CharacterSex = 'male' | 'female';
export type OutfitPart = 'hair' | 'primary' | 'secondary' | 'detail';
export type OutfitId = 'citizen' | 'knight' | 'mage' | 'hunter' | 'summoner';

export interface OutfitColors {
  hair: string;
  primary: string;
  secondary: string;
  detail: string;
}

export interface CharacterData {
  id: string;
  name: string;
  charClass: CharacterClass;
  sex: CharacterSex;
  level: number;
  xp?: number;
  gold?: number;
  outfitId?: OutfitId;
  outfit: OutfitColors;
}

export const DEFAULT_OUTFIT: OutfitColors = {
  hair: '#3A2314',
  primary: '#D4D9E2',
  secondary: '#4E5A68',
  detail: '#2B303B',
};

export const INITIAL_DEMO_CHARACTERS: CharacterData[] = [
  {
    id: 'demo-lady-antica',
    name: 'Lady Antica',
    charClass: 'sorcerer',
    sex: 'female',
    level: 104,
    xp: 420,
    gold: 1850,
    outfitId: 'citizen',
    outfit: {
      hair: '#1D2233',
      primary: '#D4D9E2',
      secondary: '#2A78C9',
      detail: '#2B303B',
    },
  },
];

export function normalizeOutfitColors(
  raw: Partial<OutfitColors> & { skin?: string }
): OutfitColors {
  return {
    hair: raw.hair || DEFAULT_OUTFIT.hair,
    primary: raw.primary || DEFAULT_OUTFIT.primary,
    secondary: raw.secondary || raw.detail || DEFAULT_OUTFIT.secondary,
    detail: raw.detail || DEFAULT_OUTFIT.detail,
  };
}

export function normalizeCharacter(char: CharacterData): CharacterData {
  return {
    ...char,
    level: Math.max(1, char.level || 1),
    xp: char.xp ?? 0,
    gold: char.gold ?? 0,
    outfitId: char.outfitId ?? 'citizen',
    outfit: normalizeOutfitColors(char.outfit || {}),
  };
}

/**
 * Paleta clássica estilo Tibia (19 colunas x 7 linhas = 133 cores)
 * Linha 0: Escala de cinza (branco ao preto)
 * Linhas 1–6: Espectro completo de tons claros aos escuros
 */
export const OUTFIT_PALETTE: string[][] = (() => {
  const rows: string[][] = [];

  // Linha 0: Neutros (19 tons do branco ao preto)
  const grayRow: string[] = [];
  for (let col = 0; col < 19; col++) {
    const l = Math.round(96 - (col / 18) * 86);
    grayRow.push(`hsl(220, 4%, ${l}%)`);
  }
  rows.push(grayRow);

  // Linhas 1..6: Espectro de matizes (0° a 342°) em 6 níveis de luminosidade/saturação
  const lightnessLevels = [78, 66, 54, 44, 34, 24];
  const saturationLevels = [88, 92, 90, 82, 74, 68];

  for (let row = 0; row < 6; row++) {
    const line: string[] = [];
    for (let col = 0; col < 19; col++) {
      const hue = Math.round((col / 19) * 355);
      line.push(`hsl(${hue}, ${saturationLevels[row]}%, ${lightnessLevels[row]}%)`);
    }
    rows.push(line);
  }

  return rows;
})();
