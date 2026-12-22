// O encaixe das peças fotografadas em separado. Cada foto tem a sua curva; empilhadas em linha reta, sobra vão.
// Fechado, o tênis é montado como os de verdade: o cabedal entra na sola, e a parede da sola passa na frente dele,
// segue a barra e esconde o canto arredondado do bico e do calcanhar. Aberta, cada peça volta à forma da foto.
import { clamp, lerp, suave } from './comum.js';

const ALFA = 128;
function contorno(img){
  const L = img.naturalWidth, h = img.naturalHeight, c = document.createElement('canvas'); c.width = L; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
  const d = g.getImageData(0, 0, L, h).data, cheio = (x, y) => d[(y * L + x) * 4 + 3] > ALFA, topo = new Float32Array(L), base = new Float32Array(L); let e = -1, r = -1;
  for (let x = 0; x < L; x++){ let a = 0, b = h - 1; while (a < h && !cheio(x, a)) a++; if (a === h) continue; while (!cheio(x, b)) b--; if (e < 0) e = x; r = x; topo[x] = a; base[x] = b + 1; }
  return { img, L, h, topo, base, e, r };
}
const media = (v, R) => { const n = v.length, s = new Float64Array(n + 1); for (let i = 0; i < n; i++) s[i + 1] = s[i] + v[i]; return v.map((_, i) => { const q = Math.min(R, i, n - 1 - i); return (s[i + q + 1] - s[i - q]) / (2 * q + 1); }); };
// a linha sem os cantos: anda do meio para cada ponta e, onde a inclinação passa do limite, segue em frente na tangente
function linha(v, e, r, { lim = .5, dentro = 6, R = 8 } = {}){
  const L = v.length, o = new Float32Array(L), m = (e + r) >> 1; for (let x = 0; x < L; x++) o[x] = v[clamp(x, e + dentro, r - dentro)];
  const s = media(media(o, R), R), inc = x => (s[clamp(x + 6, e, r)] - s[clamp(x - 6, e, r)]) / 12;
  for (const [lado, fim] of [[1, r - dentro], [-1, e + dentro]]){ let x = m; const zona = Math.abs(fim - m) * .55; while (x !== fim && !(Math.abs(x - m) > zona && Math.abs(inc(x)) > lim)) x += lado;
    x -= lado * 10; const i = (s[x] - s[x - lado * 46]) / 46, y = s[x]; for (let k = x; k >= 0 && k < L; k += lado) s[k] = y + i * Math.abs(k - x); }
  return media(s, 6);
}

// devolve { frente, pinta(cima, baixo) }. cima: cabedal na sola. baixo: solado na entressola. 1 = encaixado, 0 = solto
export function encaixa(t, imgs, pecas){
  const [cab, , ent, sol] = imgs.map(contorno), L = cab.L, [a, b] = t.encaixe, yE = cab.h - a, yS = yE + ent.h - b, copo = t.id === 'fica';
  const muro = copo ? sol : ent, yM = copo ? yS : yE, COBRE = 13, FOLGA = 7, LADO = 14;
  const barra = linha(cab.base, cab.e, cab.r).map(y => y - COBRE), alvoT = barra.map(y => y - yM);
  const peca = (n, c, { topo, base, e, r }) => {
    const nT = linha(c.topo, c.e, c.r), nB = linha(c.base, c.e, c.r), sobe = Math.ceil(Math.max(0, ...nT.map((y, x) => y - topo[x]))) + 14, desce = Math.ceil(Math.max(0, ...nB.map((y, x) => base[x] - y))) + 14;
    const cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = L + 2 * LADO; cv.height = c.h + sobe + desce; cv.style.cssText = `top:${-sobe / c.h * 100}%;left:${-LADO / L * 100}%;width:${cv.width / L * 100}%`; pecas[n].prepend(cv); let antes = '';
    return (mT, mB) => { const chave = mT.toFixed(3) + mB.toFixed(3); if (chave === antes) return; antes = chave; g.clearRect(0, 0, cv.width, cv.height);
      const E = lerp(c.e, e, mT), D = lerp(c.r, r, mT), z = (c.r - c.e) / (D - E);
      for (let X = Math.floor(E); X <= Math.ceil(D); X++){ const x = clamp(c.e + (X - E) * z, c.e, c.r), i = Math.round(x), y0 = Math.max(0, c.topo[i] - 1), y1 = Math.min(c.h, c.base[i] + 1), k = clamp(X, 0, L - 1);
        const dT = (topo[k] - nT[i]) * mT, dB = (base[k] - nB[i]) * mB; g.drawImage(c.img, Math.min(x, L - 1), y0, 1, y1 - y0, X + LADO, sobe + y0 + dT, 1, Math.max(1, y1 - y0 + dB - dT)); } };
  };
  // a parede: em cima segue a barra; embaixo o meio fica no chão e as pontas acompanham
  const mT = linha(muro.topo, muro.e, muro.r), mB = linha(muro.base, muro.e, muro.r), eM = Math.min(muro.e, cab.e - FOLGA), rM = Math.max(cab.r + FOLGA, muro.r - 14);
  const segue = x => Math.max(suave(.62, .95, x / L), suave(.2, .02, x / L) * .5), baseM = mB.map((y, x) => y + (alvoT[x] - mT[x]) * segue(x));
  const pM = peca(copo ? 3 : 2, muro, { topo: alvoT, base: baseM, e: eM, r: rM });
  let pS = null; if (!copo){ // o solado abraça o contorno de baixo da entressola, inclusive na subida das pontas
    const E = eM, sT = linha(sol.topo, sol.e, sol.r), sB = linha(sol.base, sol.e, sol.r), fundo = baseM.map((y, X) => { const i = Math.round(clamp(muro.e + (X - E) * (muro.r - muro.e) / (rM - E), muro.e, muro.r)); return y - mB[i] + muro.base[i]; });
    const f = t.id === 'corre' ? linha(fundo, E, rM, { lim: 1.5, dentro: 3, R: 5 }) : baseM, topo = f.map(y => y + yE - yS - 9), base = topo.map((y, x) => { const i = (f[clamp(x + 8, 0, L - 1)] - f[clamp(x - 8, 0, L - 1)]) / 16; return y + (sB[x] - sT[x]) * (t.id === 'corre' ? Math.min(1.45, Math.hypot(1, i)) : 1); });
    pS = peca(3, sol, { topo, base, e: Math.max(sol.e, E + 3), r: rM - 3 }); }
  // sombra de contato: escurece o cabedal logo acima da parede
  const so = document.createElement('canvas'), g = so.getContext('2d'); so.width = L; so.height = cab.h; g.strokeStyle = '#00000010'; g.lineJoin = 'round'; g.beginPath(); for (let x = 0; x < L; x += 4) g.lineTo(x, barra[x] + 3); for (let w = 2; w <= 24; w += 1){ g.lineWidth = w; g.stroke(); } g.globalCompositeOperation = 'destination-in'; g.drawImage(cab.img, 0, 0); so.className = 'contato'; pecas[0].append(so);
  return { frente: copo ? [2, 0, 1, 3] : [2, 1, 4, 3], pinta(cima, baixo){ pM(cima, baixo); pS?.(baixo, baixo); so.style.opacity = .3 * clamp(1 - (1 - cima) * 12); } };
}
