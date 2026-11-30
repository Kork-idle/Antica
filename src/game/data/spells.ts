import type { HotkeyDef } from '../config';

export const PLAYER_SPELLS: HotkeyDef[] = [
  { key: 'F1', id: 'exura', name: 'Light Healing', type: 'heal', mana: 14, power: 76, cooldownMs: 1600, range: 0, effectId: 'healing', icon: 'spell_f1', defaultAuto: true, desc: 'Cura instantânea rápida.' },
  { key: 'F2', id: 'exura_gran', name: 'Intense Healing', type: 'heal', mana: 28, power: 165, cooldownMs: 4000, range: 0, effectId: 'healing', icon: 'spell_f2', defaultAuto: true, desc: 'Cura avançada para emergências.' },
  { key: 'F3', id: 'exori', name: 'Whirlwind Exori', type: 'aoe', mana: 20, mult: 1.75, cooldownMs: 2500, range: 1.6, effectId: 'energy', icon: 'spell_f3', defaultAuto: true, desc: 'Golpe giratório em área ao redor.' },
  { key: 'F4', id: 'exori_hur', name: 'Energy Strike', type: 'ranged', mana: 15, mult: 1.45, cooldownMs: 1900, range: 4.5, effectId: 'energy', missileId: 'energy', icon: 'spell_f4', defaultAuto: true, desc: 'Lança energia espiritual à distância.' },
  { key: 'F5', id: 'exori_gran', name: 'Fierce Berserk', type: 'aoe', mana: 36, mult: 2.5, cooldownMs: 5200, range: 1.8, effectId: 'holy', icon: 'spell_f5', defaultAuto: false, desc: 'Impacto devastador em monstros próximos.' },
  { key: 'F6', id: 'sd_rune', name: 'Sudden Death', type: 'ranged', mana: 25, mult: 2.25, cooldownMs: 3400, range: 5, effectId: 'death', missileId: 'death', icon: 'spell_f6', defaultAuto: false, desc: 'Runa sombria de alto dano em alvo único.' },
  { key: 'F7', id: 'gfb_rune', name: 'Great Fireball', type: 'ranged_aoe', mana: 30, mult: 1.8, cooldownMs: 4200, range: 4.5, effectId: 'fire', missileId: 'fire', icon: 'spell_f7', defaultAuto: false, desc: 'Explosão de fogo em área.' },
  { key: 'F8', id: 'utani_hur', name: 'Haste (Utani Hur)', type: 'buff_haste', mana: 20, durationMs: 14000, cooldownMs: 14000, range: 0, effectId: 'energy', icon: 'spell_f8', defaultAuto: true, desc: '+35% velocidade de movimento por 14s.' },
  { key: 'F9', id: 'utamo_vita', name: 'Aegis Arcana', type: 'buff_shield', mana: 24, durationMs: 14000, cooldownMs: 15000, range: 0, effectId: 'energy', icon: 'spell_f9', defaultAuto: false, desc: '+35% defesa e aura luminosa por 14s.' },
  { key: 'F10', id: 'exori_mas', name: 'Divine Quake', type: 'aoe', mana: 42, mult: 2.75, cooldownMs: 7000, range: 2.6, effectId: 'holy', icon: 'spell_f10', defaultAuto: false, desc: 'Onda sísmica sagrada em raio amplo.' },
  { key: 'F11', id: 'hp_potion', name: 'Poção de Vida', type: 'potion', itemId: 'health_potion', cooldownMs: 1100, icon: 'potion_red', defaultAuto: true, desc: 'Bebe uma Poção de Vida da mochila.' },
  { key: 'F12', id: 'mp_potion', name: 'Poção de Mana', type: 'potion', itemId: 'mana_potion', cooldownMs: 1100, icon: 'potion_blue', defaultAuto: true, desc: 'Bebe uma Poção de Mana da mochila.' },
];
