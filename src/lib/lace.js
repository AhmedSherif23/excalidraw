// Scalloped silhouettes used by the envelope and the lace photo frame.
export function scallopPath(w, h, step, ox = 0, oy = 0) {
  const nx = Math.max(4, Math.round(w / step));
  const ny = Math.max(4, Math.round(h / step));
  const rx = w / (2 * nx);
  const ry = h / (2 * ny);
  let d = `M${ox + rx} ${oy + ry}`;
  for (let i = 0; i < nx; i++) d += ` a${rx} ${ry} 0 0 1 ${2 * rx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${rx} ${ry} 0 0 1 0 ${2 * ry}`;
  for (let i = 0; i < nx; i++) d += ` a${rx} ${ry} 0 0 1 ${-2 * rx} 0`;
  for (let i = 0; i < ny; i++) d += ` a${rx} ${ry} 0 0 1 0 ${-2 * ry}`;
  return `${d} Z`;
}

// A single scalloped line running left to right at height y.
export function topScallopPath(w, y, step) {
  const n = Math.max(2, Math.round(w / step));
  const rx = w / (2 * n);
  let d = `M0 ${y}`;
  for (let i = 0; i < n; i++) d += ` a${rx} ${rx} 0 0 1 ${2 * rx} 0`;
  return d;
}