import React, { useEffect, useRef, useState } from 'react';
import {
  areCitizenSpritesLoaded,
  loadCitizenSprites,
  renderCitizenFrameCanvas,
  WALK_FRAMES_COUNT,
  type SpriteDirection,
} from '../canvas/citizenSprites';
import {
  normalizeOutfitColors,
  type CharacterClass,
  type CharacterSex,
  type OutfitColors,
} from '../types/character';

export type { SpriteDirection };

interface CharacterOutfitCanvasProps {
  charClass: CharacterClass;
  sex: CharacterSex;
  outfit: OutfitColors;
  direction?: SpriteDirection;
  walking?: boolean;
  showFloor?: boolean;
  floorStyle?: 'grid' | 'pedestal';
  className?: string;
}

export const CharacterOutfitCanvas: React.FC<CharacterOutfitCanvasProps> = ({
  charClass,
  sex,
  outfit,
  direction = 0,
  walking = false,
  showFloor = true,
  floorStyle = 'grid',
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [spritesReady, setSpritesReady] = useState<boolean>(() =>
    areCitizenSpritesLoaded()
  );

  useEffect(() => {
    if (spritesReady) return;
    let active = true;
    loadCitizenSprites()
      .then(() => {
        if (active) setSpritesReady(true);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [spritesReady]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const LOGICAL_SIZE = 96;
    canvas.width = LOGICAL_SIZE;
    canvas.height = LOGICAL_SIZE;
    ctx.imageSmoothingEnabled = false;

    const normalizedOutfit = normalizeOutfitColors(outfit);
    let animId = 0;
    const start = performance.now();

    const p = (x: number, y: number, w: number, h: number, color: string) => {
      ctx.fillStyle = color;
      ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    };

    const drawGridFloor = () => {
      const tile = 32;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const tx = c * tile;
          const ty = r * tile;
          p(tx, ty, tile, tile, (r + c) % 2 === 0 ? '#686D74' : '#62676E');
          p(tx, ty, tile, 1, 'rgba(255,255,255,0.16)');
          p(tx, ty, 1, tile, 'rgba(255,255,255,0.12)');
          p(tx, ty + tile - 1, tile, 1, 'rgba(0,0,0,0.45)');
          p(tx + tile - 1, ty, 1, tile, 'rgba(0,0,0,0.45)');
        }
      }
    };

    const drawPedestalFloor = () => {
      p(0, 0, 96, 96, '#27292E');
      p(4, 46, 88, 42, '#6A4C35');
      p(6, 48, 84, 38, '#9A724F');
      p(8, 50, 80, 34, '#D6D8DC');
      p(14, 58, 18, 2, '#B6BBC4');
      p(48, 66, 22, 2, '#B6BBC4');
      p(26, 74, 16, 2, '#C2C6CE');
      p(8, 50, 80, 2, 'rgba(255,255,255,0.45)');
      p(8, 82, 80, 2, 'rgba(0,0,0,0.28)');
    };

    const drawCitizen = (rowFrame: number) => {
      const sprite = renderCitizenFrameCanvas(sex, direction, rowFrame, normalizedOutfit);
      if (!sprite) return;

      // Ground shadow under feet in classic 2.5D Tibia angle
      const shadowY = floorStyle === 'pedestal' ? 72 : 70;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.beginPath();
      ctx.ellipse(52, shadowY, 16, 7, 0, 0, Math.PI * 2);
      ctx.fill();

      // Draw 40x40 cropped sprite at crisp 2x integer pixel scale (80x80)
      const dx = 4;
      const dy = floorStyle === 'pedestal' ? -2 : -4;
      ctx.drawImage(sprite, dx, dy, 80, 80);
    };

    const walkCycleCount = WALK_FRAMES_COUNT[sex];

    const renderFrame = (now: number) => {
      ctx.clearRect(0, 0, LOGICAL_SIZE, LOGICAL_SIZE);
      if (showFloor) {
        if (floorStyle === 'pedestal') {
          drawPedestalFloor();
        } else {
          drawGridFloor();
        }
      }

      const rowFrame = walking
        ? 1 + (Math.floor((now - start) / 95) % walkCycleCount)
        : 0;

      if (spritesReady) {
        drawCitizen(rowFrame);
      }

      if (walking) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [charClass, sex, outfit, direction, walking, showFloor, floorStyle, spritesReady]);

  return (
    <canvas
      ref={canvasRef}
      className={`pixelated-canvas block ${className}`}
      aria-label={`Outfit Citizen (${sex}): ${charClass}`}
    />
  );
};
