import type {
  MagicEffectId,
  MonsterAbilityDef,
  MissileSpriteId,
  MonsterKey,
  MonsterTemplate,
} from '../config';

function makeAddedMonster(
  id: MonsterKey,
  name: string,
  maxHp: number,
  minDmg: number,
  maxDmg: number,
  xp: number,
  effectId: MagicEffectId,
  missileId: MissileSpriteId,
  abilities?: MonsterAbilityDef[],
): MonsterTemplate {
  return {
    id,
    name,
    sprite: id,
    maxHp,
    minDmg,
    maxDmg,
    attackMs: 1320,
    moveMs: 370,
    xp,
    respawnMs: 4600,
    goldMin: Math.round(xp * 0.18),
    goldMax: Math.round(xp * 0.34),
    effectId,
    missileId,
    abilities,
    lootTable: [{ itemId: 'health_potion', chance: 0.12 }],
  };
}

export const ADDITIONAL_MONSTERS: Partial<Record<MonsterKey, MonsterTemplate>> = {
  ancient_scarab: makeAddedMonster('ancient_scarab', 'Ancient Scarab', 1200, 62, 94, 720, 'nature', 'nature', [
    { id: 'venom_spit', name: 'Venom Spit', range: 5, cooldownMs: 4800, damageMultiplier: 0.9, slowMs: 3200 },
  ]),
  banshee: makeAddedMonster('banshee', 'Banshee', 1000, 55, 85, 900, 'death', 'death', [
    { id: 'death_wail', name: 'Death Wail', range: 4, cooldownMs: 5600, damageMultiplier: 1.15, areaRadius: 2, manaDrain: 16 },
  ]),
  beholder: makeAddedMonster('beholder', 'Beholder', 500, 30, 50, 320, 'death', 'death', [
    { id: 'death_bolt', name: 'Death Bolt', range: 5, cooldownMs: 4200, damageMultiplier: 1.2, manaDrain: 8 },
  ]),
  cyclops: makeAddedMonster('cyclops', 'Cyclops', 260, 18, 32, 140, 'energy', 'energy'),
  demon_skeleton: makeAddedMonster('demon_skeleton', 'Demon Skeleton', 620, 35, 58, 420, 'death', 'death'),
  dwarf_guard: makeAddedMonster('dwarf_guard', 'Dwarf Guard', 245, 18, 30, 120, 'energy', 'energy'),
  ghoul: makeAddedMonster('ghoul', 'Ghoul', 115, 10, 18, 45, 'death', 'death'),
  goblin: makeAddedMonster('goblin', 'Goblin', 65, 4, 8, 28, 'nature', 'nature'),
  hydra: makeAddedMonster('hydra', 'Hydra', 3800, 120, 190, 2100, 'nature', 'nature', [
    { id: 'venom_volley', name: 'Venom Volley', range: 4, cooldownMs: 5000, damageMultiplier: 1.1, areaRadius: 1, slowMs: 2400 },
  ]),
  kongra: makeAddedMonster('kongra', 'Kongra', 340, 20, 34, 180, 'nature', 'nature'),
  minotaur: makeAddedMonster('minotaur', 'Minotaur', 200, 16, 24, 110, 'energy', 'energy'),
  orc: makeAddedMonster('orc', 'Orc', 150, 14, 20, 70, 'energy', 'energy'),
  orc_shaman: makeAddedMonster('orc_shaman', 'Orc Shaman', 225, 18, 30, 115, 'fire', 'fire', [
    { id: 'shaman_fireball', name: 'Shaman Fireball', range: 4, cooldownMs: 3800, damageMultiplier: 1.05, areaRadius: 1 },
  ]),
  rotwom: makeAddedMonster('rotwom', 'Rotworm', 130, 10, 16, 55, 'nature', 'nature'),
  slime: makeAddedMonster('slime', 'Slime', 150, 10, 18, 60, 'nature', 'nature'),
  snake: makeAddedMonster('snake', 'Snake', 48, 4, 9, 27, 'nature', 'nature'),
  vampire: makeAddedMonster('vampire', 'Vampire', 475, 30, 55, 380, 'death', 'death', [
    { id: 'life_drain', name: 'Life Drain', range: 3, cooldownMs: 4400, damageMultiplier: 1.1, manaDrain: 6 },
  ]),
  wasp: makeAddedMonster('wasp', 'Wasp', 68, 6, 10, 35, 'nature', 'nature', [
    { id: 'toxic_sting', name: 'Toxic Sting', range: 3, cooldownMs: 3000, damageMultiplier: 0.8, slowMs: 1800 },
  ]),
};
