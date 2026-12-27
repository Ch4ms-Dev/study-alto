// Grey paper and shadows hide text from the reader. Compare each pixel with the
// average around it, so paper turns white and ink turns black. Edits RGBA in place.
export function evenLight(data, w, h) {
  const row = w + 1, sums = new Float64Array(row * (h + 1)), grey = new Uint8ClampedArray(w * h);
  for (let i = 0; i < w * h; i++) grey[i] = data[4 * i] * 0.3 + data[4 * i + 1] * 0.59 + data[4 * i + 2] * 0.11;
  for (let y = 0; y < h; y++)
    for (let x = 0, line = 0; x < w; x++) {
      line += grey[y * w + x];
      sums[(y + 1) * row + x + 1] = sums[y * row + x + 1] + line;
    }
  const r = Math.max(4, Math.round(w / 40));
  for (let y = 0; y < h; y++) {
    const top = Math.max(0, y - r), end = Math.min(h, y + r + 1);
    for (let x = 0; x < w; x++) {
      const a = Math.max(0, x - r), b = Math.min(w, x + r + 1), i = y * w + x;
      const mean = (sums[end * row + b] - sums[top * row + b] - sums[end * row + a] + sums[top * row + a]) / ((b - a) * (end - top));
      data[4 * i] = data[4 * i + 1] = data[4 * i + 2] = mean ? (255 * (grey[i] / mean - 0.55)) / 0.4 : 0;
    }
  }
}
