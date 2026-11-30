import type { Direction } from '../config';

export type PlayerAddonId = 'addon1' | 'addon2';

export interface PlayerAddonLayout {
  x: number;
  y: number;
  size: number;
  mounted: boolean;
}

export function drawPlayerAddon(
  ctx: CanvasRenderingContext2D,
  addon: PlayerAddonId,
  direction: Direction,
  phase: number,
  accent: string,
  layout: PlayerAddonLayout,
  sprite?: CanvasImageSource | null,
) {
  ctx.save();
  ctx.translate(layout.x, layout.y);
  ctx.scale(layout.size / 64, layout.size / 64);
  ctx.imageSmoothingEnabled = false;

  if (sprite) {
    ctx.drawImage(sprite, 0, 0, 64, 64);
    ctx.restore();
    return;
  }

  const stride = phase === 0 ? 0 : (phase % 2 === 0 ? -1 : 1);
  if (addon === 'addon2') {
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.88;
    ctx.beginPath();
    if (direction === 'up') {
      ctx.moveTo(20, 25);
      ctx.lineTo(44, 25);
      ctx.lineTo(50 + stride, 54);
      ctx.lineTo(14 - stride, 54);
    } else if (direction === 'left' || direction === 'right') {
      const side = direction === 'left' ? -1 : 1;
      ctx.moveTo(24, 27);
      ctx.lineTo(40, 27);
      ctx.lineTo(42 + side * 5 + stride, 54);
      ctx.lineTo(18 + side * 5 - stride, 54);
    } else {
      ctx.moveTo(22, 31);
      ctx.lineTo(42, 31);
      ctx.lineTo(47 + stride, 55);
      ctx.lineTo(17 - stride, 55);
    }
    ctx.closePath();
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#f2da91';
    ctx.fillRect(29, direction === 'up' ? 34 : 38, 6, 6);
  } else {
    const shoulderY = direction === 'up' ? 23 : direction === 'down' ? 24 : 23;
    ctx.fillStyle = '#493a25';
    ctx.fillRect(14, shoulderY + stride, 13, 8);
    ctx.fillRect(37, shoulderY - stride, 13, 8);
    ctx.fillStyle = accent;
    ctx.fillRect(15, shoulderY + 1 + stride, 10, 5);
    ctx.fillRect(39, shoulderY + 1 - stride, 10, 5);
    ctx.fillStyle = '#f2da91';
    ctx.fillRect(18, shoulderY + 2 + stride, 3, 3);
    ctx.fillRect(43, shoulderY + 2 - stride, 3, 3);
  }

  ctx.restore();
}
