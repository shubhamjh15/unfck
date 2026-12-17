/** Pixel difference shared by Image Compare and the unfck-tools package. */
export /** Pixel difference of B against A (B scaled to A's size). */
function diff(a: ImageBitmap, b: ImageBitmap, threshold: number, amplify: number) {
  const W = a.width,
    H = a.height;
  const c = (src: ImageBitmap) => {
    const cv = new OffscreenCanvas(W, H);
    const x = cv.getContext("2d")!;
    x.drawImage(src, 0, 0, W, H);
    return x.getImageData(0, 0, W, H).data;
  };
  const da = c(a),
    db = c(b);
  const out = new ImageData(W, H);
  let changed = 0,
    sum = 0;
  for (let i = 0; i < da.length; i += 4) {
    const d = (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2])) / 3;
    sum += d;
    const L = 0.299 * da[i] + 0.587 * da[i + 1] + 0.114 * da[i + 2];
    if (d > threshold) {
      changed++;
      const k = Math.min(255, d * amplify);
      out.data[i] = 255;
      out.data[i + 1] = 255 - k * 0.8;
      out.data[i + 2] = 64;
      out.data[i + 3] = 255;
    } else {
      out.data[i] = out.data[i + 1] = out.data[i + 2] = L * 0.35;
      out.data[i + 3] = 255;
    }
  }
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  cv.getContext("2d")!.putImageData(out, 0, 0);
  return { canvas: cv, changed: changed / (W * H), mean: sum / (W * H) };
}
