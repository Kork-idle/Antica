import {
  OUTFIT_PALETTE,
  TIBIA_COLOR_SWATCHES,
} from '../game/data/outfitPalette';

export { OUTFIT_PALETTE, TIBIA_COLOR_SWATCHES };

export type CharacterClass = 'knight' | 'paladin' | 'sorcerer' | 'druid';
export type CharacterSex = 'male' | 'female';
export type OutfitPart = 'hair' | 'primary' | 'secondary' | 'detail';
export type OutfitId =
  | 'citizen'
  | 'knight'
  | 'knight_royal'
  | 'mage'
  | 'mage_supreme'
  | 'hunter'
  | 'summoner'
  | 'noble_gold'
  | 'demon_slayer'
  | 'assassin'
  | 'barbarian'
  | 'beggar'
  | 'druid'
  | 'oriental'
  | 'pirate'
  | 'shaman'
  | 'warrior'
  | 'wizard';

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
