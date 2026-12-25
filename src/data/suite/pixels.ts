// The pixel pattern behind the banner, taken from the blocks in the Wox logo.
const pc = ['#ADF15B', '#53B980', '#BBB5FA', '#CDEBC0'];
export const pixels: { x: string; y: string; c: string }[] = [];
for (let c = 0; c < 48; c++) {
  const edge = Math.max(0, Math.abs(c - 23.5) - 9);
  const h = Math.min(12, Math.round(edge * 0.62) + (c * 7) % 3);
  for (let r = 0; r < h; r++) if (r < h - 3 || (c * 5 + r * 3) % 4) pixels.push({ x: c * 40 + 'px', y: r * 40 + 'px', c: pc[(c * 3 + r * 5 + ((c * r) % 3)) % 4] });
}
