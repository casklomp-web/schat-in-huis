/* Kijkt of twee foto's dezelfde plek laten zien. Draait in een worker op de telefoon zelf; er gaat niets naar internet. */
if (typeof importScripts === 'function') importScripts('oog-data.js');
const N = 160;
let lagen;
function laad() {
  const s = atob(self.OOGDATA.d), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i);
  let p = 0; const f = n => { const a = new Float32Array(b.buffer.slice(p, p + 4 * n)); p += 4 * n; return a; };
  lagen = self.OOGDATA.m.map(([o, c, k]) => { const sc = f(o), bias = f(o), n = c * k * k, w = new Float32Array(o * n); for (let i = 0; i < o; i++) for (let j = 0; j < n; j++) w[i * n + j] = (b[p++] << 24 >> 24) * sc[i]; return { o, c, k, w, bias }; });
  self.OOGDATA = null;
}
// x = {d, h, c}: vierkant beeld, waarden per punt achter elkaar
function punt(x, L, relu) {
  const { o, c, w, bias } = L, n = x.h * x.h, y = new Float32Array(n * o), d = x.d, c4 = c - c % 4;
  const nz = new Int32Array(c);
  for (let q = 0; q < n; q++) {
    const a = q * c, e = q * o; let m = 0; for (let j = 0; j < c; j++) if (d[a + j] !== 0) nz[m++] = j; const m4 = m - m % 4;
    for (let i = 0; i < o; i++) {
      const wi = i * c; let s = bias[i], j = 0;
      if (m === c) { for (; j < c4; j += 4) s += d[a + j] * w[wi + j] + d[a + j + 1] * w[wi + j + 1] + d[a + j + 2] * w[wi + j + 2] + d[a + j + 3] * w[wi + j + 3]; for (; j < c; j++) s += d[a + j] * w[wi + j]; }
      else { for (; j < m4; j += 4) { const u = nz[j], v = nz[j + 1], r = nz[j + 2], t = nz[j + 3]; s += d[a + u] * w[wi + u] + d[a + v] * w[wi + v] + d[a + r] * w[wi + r] + d[a + t] * w[wi + t]; } for (; j < m; j++) s += d[a + nz[j]] * w[wi + nz[j]]; }
      y[e + i] = relu ? (s < 0 ? 0 : s > 6 ? 6 : s) : s;
    }
  }
  return { d: y, h: x.h, c: o };
}
function diep(x, L, st) {
  const c = L.o, H = x.h, h = Math.ceil(H / st), y = new Float32Array(h * h * c), { w, bias } = L, d = x.d;
  for (let r = 0; r < h; r++) for (let k = 0; k < h; k++) {
    const e = (r * h + k) * c; for (let i = 0; i < c; i++) y[e + i] = bias[i];
    for (let a = 0; a < 3; a++) { const rr = r * st + a - 1; if (rr < 0 || rr >= H) continue; for (let b = 0; b < 3; b++) { const kk = k * st + b - 1; if (kk < 0 || kk >= H) continue; const s = (rr * H + kk) * c, z = a * 3 + b; for (let i = 0; i < c; i++) y[e + i] += d[s + i] * w[i * 9 + z]; } }
    for (let i = 0; i < c; i++) { const v = y[e + i]; y[e + i] = v < 0 ? 0 : v > 6 ? 6 : v; }
  }
  return { d: y, h, c };
}
function eerste(x, L) {
  const H = x.h, h = H / 2, o = L.o, y = new Float32Array(h * h * o);
  for (let r = 0; r < h; r++) for (let k = 0; k < h; k++) for (let i = 0; i < o; i++) {
    let s = L.bias[i]; for (let a = 0; a < 3; a++) { const rr = r * 2 + a - 1; if (rr < 0 || rr >= H) continue; for (let b = 0; b < 3; b++) { const kk = k * 2 + b - 1; if (kk < 0 || kk >= H) continue; for (let c = 0; c < 3; c++) s += x.d[(rr * H + kk) * 3 + c] * L.w[i * 27 + c * 9 + a * 3 + b]; } }
    y[(r * h + k) * o + i] = s < 0 ? 0 : s > 6 ? 6 : s;
  }
  return { d: y, h, c: o };
}
// rgba: N x N x 4. Geeft een kenmerk van 1280 getallen.
function kenmerk(rgba) {
  if (!lagen) laad();
  const m = [0.485, 0.456, 0.406], sd = [0.229, 0.224, 0.225], d = new Float32Array(N * N * 3);
  for (let i = 0; i < N * N; i++) for (let c = 0; c < 3; c++) d[i * 3 + c] = (rgba[i * 4 + c] / 255 - m[c]) / sd[c];
  let p = 0, x = eerste({ d, h: N, c: 3 }, lagen[p++]);
  for (const [t, c, n, s] of [[1, 16, 1, 1], [6, 24, 2, 2], [6, 32, 3, 2], [6, 64, 4, 2], [6, 96, 3, 1], [6, 160, 3, 2], [6, 320, 1, 1]]) for (let i = 0; i < n; i++) {
    const st = i ? 1 : s, in0 = x; if (t > 1) x = punt(x, lagen[p++], true); x = diep(x, lagen[p++], st); x = punt(x, lagen[p++], false);
    if (st === 1 && in0.c === c) for (let j = 0; j < x.d.length; j++) x.d[j] += in0.d[j];
  }
  x = punt(x, lagen[p++], true);
  const g = new Float32Array(1280), q = x.h * x.h; for (let i = 0; i < q; i++) for (let c = 0; c < 1280; c++) g[c] += x.d[i * 1280 + c];
  let l = 0; for (let c = 0; c < 1280; c++) { g[c] = Math.sqrt(g[c] / q); l += g[c] * g[c]; } l = Math.sqrt(l) || 1; for (let c = 0; c < 1280; c++) g[c] /= l;
  return g;
}
if (typeof importScripts === 'function') self.onmessage = e => { try { self.postMessage({ id: e.data.id, k: kenmerk(e.data.rgba) }); } catch (x) { self.postMessage({ id: e.data.id, fout: String(x) }); } };
if (typeof module !== 'undefined') module.exports = { kenmerk };
