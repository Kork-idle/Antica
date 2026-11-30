<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/4fdf27c1-cf22-42d4-8030-a17375c2633d

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Conteúdo do jogo e sprites

Os dados de progressão e aparência são organizados nestes módulos:

- `src/game/config.ts`: catálogos de outfits e mounts, itens, tarefas e configuração geral.
- `src/game/data/hunts.ts`: zonas e faixas de nível das caçadas.
- `src/game/data/mobs.ts`: criaturas adicionais, loot e habilidades dos monstros.
- `src/game/data/spells.ts`: magias e hotkeys do jogador.
- `src/game/data/missiles.ts`: IDs de aparências dos efeitos e projéteis.
- `src/game/data/outfitPalette.ts`: paleta de 133 cores (índices de 0 a 132).

Para registrar sprites:

- Outfits: informe `folder`, `firstAppearanceId` e `filenamePrefix` em `OUTFITS` em `src/game/config.ts`. Os PNGs devem ficar em `Outfits/<nome da pasta>/` em pares de base/máscara para cada frame e direção.
- Addons: associe PNGs transparentes de 64×64 por direção/frame em `CONFIG.sprites.overrides`, usando chaves como `addon1_down_0` e `addon2_left_2`. Sem override, o renderer desenha os addons alinhados ao frame atual.
- Mounts: coloque `Appearances_png_<id>.png` em `Mounts/<nome da pasta>/` e defina `spriteKey` no item de `MOUNTS`. O nome da pasta gera o prefixo do sprite, por exemplo `Green Draptor` → `mount_green_draptor`.
- Mobs: coloque as aparências em `monster/<nome da pasta>/Appearances_png_<id>.png`; associe o `sprite` do mob ao prefixo derivado do nome da pasta.
- Missiles: todos os `Appearances_<id>.png` em `all sprites/missiles/png/` são carregados e podem ser acessados pelo ID numérico. Os aliases semânticos usados por spells e monstros são ligados a IDs em `MISSILE_APPEARANCE_BY_ID`.
- Efeitos mágicos: edite os IDs de frames em `MAGIC_EFFECT_APPEARANCES`.

Os sprites da interface e do preview usam `image-rendering: pixelated`; a renderização no canvas também desativa o suavizado para preservar os pixels.
