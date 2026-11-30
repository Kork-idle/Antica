import type { MagicEffectId, MissileSpriteId } from '../config';

export const MAGIC_EFFECT_APPEARANCES: Record<MagicEffectId, number[]> = {
  energy: [0, 1, 2, 3, 4, 5, 6, 7, 8],
  fire: [188, 189, 190, 191, 192, 193, 194, 195, 196],
  nature: Array.from({ length: 16 }, (_, index) => 80 + index),
  death: Array.from({ length: 11 }, (_, index) => 197 + index),
  holy: [60, 61, 62, 63],
  healing: [29, 30, 31, 32, 33, 34, 35],
  ice: [104, 105, 106, 107, 108, 109, 110, 111],
};

export const MISSILE_APPEARANCE_BY_ID: Record<MissileSpriteId, number> = {
  energy: 120,
  fire: 37,
  nature: 54,
  death: 45,
  holy: 160,
};

export interface MissileDef {
  id: MissileSpriteId;
  appearanceId: number;
}

export const MISSILE_CATALOG: MissileDef[] = Object.entries(MISSILE_APPEARANCE_BY_ID).map(
  ([id, appearanceId]) => ({
    id: id as MissileSpriteId,
    appearanceId,
  }),
);
