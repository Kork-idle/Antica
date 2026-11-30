function hslToRgb(hue: number, saturation: number, lightness: number): [number, number, number] {
  const h = hue / 360;
  const s = saturation / 100;
  const l = lightness / 100;
  const channel = (n: number) => {
    const k = (n + h * 12) % 12;
    const a = s * Math.min(l, 1 - l);
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [channel(0), channel(8), channel(4)];
}

export const TIBIA_COLOR_SWATCHES: Array<[number, number, number]> = (() => {
  const colors: Array<[number, number, number]> = [];
  for (let column = 0; column < 19; column++) {
    const lightness = Math.round(96 - (column / 18) * 86);
    colors.push(hslToRgb(220, 4, lightness));
  }

  const lightnessLevels = [78, 66, 54, 44, 34, 24];
  const saturationLevels = [88, 92, 90, 82, 74, 68];
  for (let row = 0; row < 6; row++) {
    for (let column = 0; column < 19; column++) {
      colors.push(
        hslToRgb(
          Math.round((column / 19) * 355),
          saturationLevels[row],
          lightnessLevels[row],
        ),
      );
    }
  }
  return colors;
})();

export const OUTFIT_PALETTE = Array.from({ length: 7 }, (_, row) =>
  TIBIA_COLOR_SWATCHES.slice(row * 19, (row + 1) * 19).map(
    ([red, green, blue]) =>
      `rgb(${red}, ${green}, ${blue})`,
  ),
);
