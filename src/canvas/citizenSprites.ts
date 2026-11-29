import type { CharacterSex, OutfitColors } from '../types/character';

export type SpriteDirection = 0 | 1 | 2 | 3; // 0 = South (Front), 1 = East (Right), 2 = North (Back), 3 = West (Left)

const CELL_SIZE = 64;
// Character pixels in Tibia 64x64 appearance cells sit cleanly inside (24,24)-(63,63)
const CROP_X = 24;
const CROP_Y = 24;
const CROP_SIZE = 40;

// Sprite sheet columns are [North=0, East=1, South=2, West=3]
const DIR_TO_COL: Record<SpriteDirection, number> = {
  0: 2, // South (Front)
  1: 1, // East (Right)
  2: 0, // North (Back)
  3: 3, // West (Left)
};

export const WALK_FRAMES_COUNT: Record<CharacterSex, number> = {
  male: 8,   // rows 1..8 (row 0 = idle)
  female: 6, // rows 1..6 (row 0 = idle)
};

interface SheetData {
  width: number;
  height: number;
  basePixels: Uint8ClampedArray;
  maskPixels: Uint8ClampedArray;
  rows: number;
}

const sheets: Partial<Record<CharacterSex, SheetData>> = {};
let loadPromise: Promise<void> | null = null;
const frameCache = new Map<string, HTMLCanvasElement>();
const MAX_CACHE_ENTRIES = 320;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load sprite sheet: ${src}`));
    img.src = src;
  });
}

function extractPixels(img: HTMLImageElement): {
  width: number;
  height: number;
  data: Uint8ClampedArray;
} {
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(img, 0, 0);
  const imageData = ctx.getImageData(0, 0, img.width, img.height);
  return { width: img.width, height: img.height, data: imageData.data };
}

export function loadCitizenSprites(): Promise<void> {
  if (sheets.male && sheets.female) {
    return Promise.resolve();
  }
  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = Promise.all([
    loadImage('/sprites/outfits/citizen_male_base.png'),
    loadImage('/sprites/outfits/citizen_male_mask.png'),
    loadImage('/sprites/outfits/citizen_female_base.png'),
    loadImage('/sprites/outfits/citizen_female_mask.png'),
  ])
    .then(([maleBase, maleMask, femaleBase, femaleMask]) => {
      const mb = extractPixels(maleBase);
      const mm = extractPixels(maleMask);
      sheets.male = {
        width: mb.width,
        height: mb.height,
        basePixels: mb.data,
        maskPixels: mm.data,
        rows: Math.floor(mb.height / CELL_SIZE),
      };

      const fb = extractPixels(femaleBase);
      const fm = extractPixels(femaleMask);
      sheets.female = {
        width: fb.width,
        height: fb.height,
        basePixels: fb.data,
        maskPixels: fm.data,
        rows: Math.floor(fb.height / CELL_SIZE),
      };
    })
    .catch((err) => {
      loadPromise = null;
      throw err;
    });

  return loadPromise;
}

export function areCitizenSpritesLoaded(): boolean {
  return Boolean(sheets.male && sheets.female);
}

function hslToRgb(h: number, s: number, l: number): [number, number, number] {
  const sat = s / 100;
  const light = l / 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = sat * Math.min(light, 1 - light);
  const f = (n: number) =>
    light - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [Math.round(f(0) * 255), Math.round(f(8) * 255), Math.round(f(4) * 255)];
}

export function parseCssColorToRgb(cssColor: string): [number, number, number] {
  const hexMatch = cssColor
    .trim()
    .match(/^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i);
  if (hexMatch) {
    return [
      parseInt(hexMatch[1], 16),
      parseInt(hexMatch[2], 16),
      parseInt(hexMatch[3], 16),
    ];
  }

  const hslMatch = cssColor
    .trim()
    .match(
      /^hsl\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)%\s*,\s*(\d+(?:\.\d+)?)%\s*\)$/i
    );
  if (hslMatch) {
    return hslToRgb(Number(hslMatch[1]), Number(hslMatch[2]), Number(hslMatch[3]));
  }

  const rgbMatch = cssColor
    .trim()
    .match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/i);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }

  return [220, 220, 220];
}

/**
 * Renders a cropped 40x40 Tibia Citizen sprite frame with authentic 4-channel RGBY mask colorization.
 * Mask channels:
 *   Yellow (255,255,0) -> hair (Head/Hair)
 *   Red    (255,0,0)   -> primary (Torso)
 *   Green  (0,255,0)   -> secondary (Legs)
 *   Blue   (0,0,255)   -> detail (Boots)
 */
export function renderCitizenFrameCanvas(
  sex: CharacterSex,
  direction: SpriteDirection,
  rowFrame: number,
  outfit: OutfitColors
): HTMLCanvasElement | null {
  const sheet = sheets[sex];
  if (!sheet) return null;

  const col = DIR_TO_COL[direction];
  const row = Math.max(0, Math.min(sheet.rows - 1, rowFrame));

  const cacheKey = `${sex}|${col}|${row}|${outfit.hair}|${outfit.primary}|${outfit.secondary}|${outfit.detail}`;
  const cached = frameCache.get(cacheKey);
  if (cached) return cached;

  const hairRgb = parseCssColorToRgb(outfit.hair);
  const primaryRgb = parseCssColorToRgb(outfit.primary);
  const secondaryRgb = parseCssColorToRgb(outfit.secondary);
  const detailRgb = parseCssColorToRgb(outfit.detail);

  const canvas = document.createElement('canvas');
  canvas.width = CROP_SIZE;
  canvas.height = CROP_SIZE;
  const ctx = canvas.getContext('2d')!;
  ctx.imageSmoothingEnabled = false;

  const outImg = ctx.createImageData(CROP_SIZE, CROP_SIZE);
  const out = outImg.data;

  const startX = col * CELL_SIZE + CROP_X;
  const startY = row * CELL_SIZE + CROP_Y;

  for (let y = 0; y < CROP_SIZE; y++) {
    const sy = startY + y;
    for (let x = 0; x < CROP_SIZE; x++) {
      const sx = startX + x;
      const srcIdx = (sy * sheet.width + sx) * 4;
      const dstIdx = (y * CROP_SIZE + x) * 4;

      const baseA = sheet.basePixels[srcIdx + 3];
      if (baseA === 0) continue;

      const baseR = sheet.basePixels[srcIdx];
      const baseG = sheet.basePixels[srcIdx + 1];
      const baseB = sheet.basePixels[srcIdx + 2];

      const maskA = sheet.maskPixels[srcIdx + 3];
      if (maskA > 0) {
        const mr = sheet.maskPixels[srcIdx];
        const mg = sheet.maskPixels[srcIdx + 1];
        const mb = sheet.maskPixels[srcIdx + 2];

        let tint: [number, number, number] | null = null;
        if (mr > 128 && mg > 128 && mb < 128) {
          tint = hairRgb;
        } else if (mr > 128 && mg < 128 && mb < 128) {
          tint = primaryRgb;
        } else if (mr < 128 && mg > 128 && mb < 128) {
          tint = secondaryRgb;
        } else if (mr < 128 && mg < 128 && mb > 128) {
          tint = detailRgb;
        }

        if (tint) {
          out[dstIdx] = Math.round((baseR * tint[0]) / 255);
          out[dstIdx + 1] = Math.round((baseG * tint[1]) / 255);
          out[dstIdx + 2] = Math.round((baseB * tint[2]) / 255);
          out[dstIdx + 3] = baseA;
          continue;
        }
      }

      out[dstIdx] = baseR;
      out[dstIdx + 1] = baseG;
      out[dstIdx + 2] = baseB;
      out[dstIdx + 3] = baseA;
    }
  }

  ctx.putImageData(outImg, 0, 0);

  if (frameCache.size >= MAX_CACHE_ENTRIES) {
    const firstKey = frameCache.keys().next().value;
    if (firstKey !== undefined) frameCache.delete(firstKey);
  }
  frameCache.set(cacheKey, canvas);

  return canvas;
}
