// Bentuk tetesan lendir: [posisi 0-1, setengah lebar, panjang].
export const DRIPS = [[.035, 13, 46], [.085, 20, 118], [.17, 11, 34], [.245, 16, 78], [.33, 12, 30], [.41, 22, 104], [.475, 12, 44], [.55, 17, 66], [.62, 11, 28], [.69, 21, 128], [.755, 12, 40], [.83, 18, 90], [.895, 11, 32], [.955, 22, 112]];
export const BASE = 34;

export function dripPath(width: number, lengths: number[]) {
  const k = Math.min(1, .55 + width / 2400), show = width < 640 ? 2 : 1, r = (n: number) => Math.round(n * 10) / 10;
  let line = '', shine = '', px = width + 60, py = BASE + 26 * k;
  // Dari kanan ke kiri: lengkung di antara dua tetesan, lalu tetesannya sendiri.
  const arch = (x: number, y: number) => { const span = px - x; line += `C${r(px)} ${r(py - 30 * k)} ${r(px - span * .22)} ${BASE - 16} ${r(x + span * .5)} ${BASE - 16}S${r(x)} ${r(y - 30 * k)} ${r(x)} ${r(y)}`; };
  for (let i = DRIPS.length - 1; i >= 0; i--) {
    if (i % show) continue;
    const c = DRIPS[i][0] * width, w = DRIPS[i][1] * k, neck = BASE + 26 * k, y = Math.max(neck + 4, BASE + lengths[i] * k);
    arch(c + w, neck);
    line += `C${r(c + w * .82)} ${r(neck + (y - neck) * .5)} ${r(c + w * 1.08)} ${r(y - w * .6)} ${r(c + w)} ${r(y)}A${r(w)} ${r(w)} 0 0 1 ${r(c - w)} ${r(y)}C${r(c - w * 1.08)} ${r(y - w * .6)} ${r(c - w * .82)} ${r(neck + (y - neck) * .5)} ${r(c - w)} ${r(neck)}`;
    if (w > 8) shine += `M${r(c - w * .45)} ${r(y - w * .1)}v${r(-Math.min(w * 1.1, 18))}`;
    px = c - w; py = neck;
  }
  arch(-60, BASE + 26 * k);
  const start = `${r(width + 60)} ${r(BASE + 26 * k)}`;
  return { fill: `M${r(width + 60)} -2L${start}${line}L-60 -2Z`, edge: `M${start}${line}`, shine };
}
