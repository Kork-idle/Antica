export interface OutfitAddonDef {
  id: 'addon1' | 'addon2';
  name: string;
  tokenPrice: number;
  desc: string;
  spriteKey: string;
}

export const ADDON_DEFS: Record<'addon1' | 'addon2', OutfitAddonDef> = {
  addon1: {
    id: 'addon1',
    name: 'Addon 1 — Ombreiras & Capuz',
    tokenPrice: 10,
    desc: 'Adiciona ombreiras reforçadas e detalhe superior ao personagem.',
    spriteKey: 'addon1',
  },
  addon2: {
    id: 'addon2',
    name: 'Addon 2 — Manto & Brasão Real',
    tokenPrice: 16,
    desc: 'Adiciona manto nobre e emblema de combate nas costas.',
    spriteKey: 'addon2',
  },
};
