// O que a caminhada (index.html) e a tela de cada tênis (tenis.html) usam em comum.
export const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t, suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const raiz = document.documentElement, calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, real = v => 'R$ ' + v.toLocaleString('pt-BR');

export const TENIS = [
  { id: 'corre',   nome: 'Corre',   preco: 890,  onde: 'Para asfalto',   frase: 'Corra até esquecer o motivo.',      tinta: [238, 240, 236], cena: 'Pernas de quem corre numa avenida vazia de manhã, com o Corre amarelo.',
    placa: 'Perdeu a hora.', porta: ['Rosto', 'não usa', 'tênis.'], vao: .96, foco: '58%', encaixe: [97, 88], marca: ['#f3f4f0', .8, 'screen'],
    pecas: ['Malha tricotada numa peça só. O vento entra, a pedrinha não.', 'Fina. O conforto vem de baixo.', 'Espuma alta. Devolve quase tudo o que você dá.', 'Ondas no sentido da corrida. Freio não é com ele.'] },
  { id: 'salta',   nome: 'Salta',   preco: 990,  onde: 'Para quadra',    frase: 'Pule. Demore para descer.',         tinta: [242, 194, 48],  cena: 'Pés no ar sobre uma quadra verde descascada, com o Salta branco e azul.',
    placa: 'Ainda não desceu.', porta: ['Ainda', 'não', 'desceu.'], vao: 1.16, foco: '51%', encaixe: [46, 40], marca: ['#0d231c', .82, 'multiply'],
    pecas: ['Couro branco e biqueira de camurça. A tira segura o tornozelo no ar.', 'Acolchoada no calcanhar, onde a queda termina.', 'Borracha costurada. Já nasce amarelada, para você não ter pena.', 'Dois círculos: um para girar, outro para pousar.'] },
  { id: 'arrasta', nome: 'Arrasta', preco: 540,  onde: 'Para granilite', frase: 'Arraste os pés até virar música.',  tinta: [35, 40, 43],    cena: 'Pés num skate de madeira sobre piso de granilite, com o Arrasta azul.',
    placa: 'O síndico já reclamou.', porta: ['O síndico', 'já', 'reclamou.'], vao: 1.16, foco: '42%', encaixe: [52, 36], marca: ['#1d2224', .8, 'multiply'],
    pecas: ['Camurça azul. A ponta já vem gasta, para poupar seu tempo.', 'Espuma preta. Aguenta a escada que não deu certo.', 'Borracha baixa. Você sente cada junta do piso.', 'Losangos que agarram na lixa e largam na hora certa.'] },
  { id: 'sobe',    nome: 'Sobe',    preco: 1090, onde: 'Para terra',     frase: 'Suba. Não olhe quanto falta.',      tinta: [240, 236, 228], cena: 'Subida de terra vermelha na mata, com o Sobe cinza sujo de barro.',
    placa: 'Era logo ali.', porta: ['Era', 'logo', 'ali.'], vao: .98, foco: '50%', encaixe: [82, 74], marca: ['#2f1005', .82, 'multiply'],
    pecas: ['Tecido que não rasga no espinho. Biqueira para a raiz que você não viu.', 'Laranja, para achar no fundo da barraca.', 'Espuma firme. Pedra pontuda fica do lado de fora.', 'Travas em V. O barro entra, mas não mora.'] },
  { id: 'fica',    nome: 'Fica',    preco: 690,  onde: 'Para caquinho',  frase: 'Fique parado. Alguém vai passar.',  tinta: [244, 242, 236], cena: 'Alguém parado num quintal de caquinho vermelho, com o Fica branco.',
    placa: 'Chegou cedo demais.', porta: ['Chegou', 'cedo', 'demais.'], vao: 1.42, foco: '63%', encaixe: [40, 71], marca: ['#2a0d08', .8, 'multiply'],
    pecas: ['Couro liso, com furinhos na ponta. Respira parado.', 'Couro rosa. Só você sabe.', 'Cortiça. Aprende o formato do seu pé e não esquece.', 'Borracha caramelo, costurada. Gastou, troca. Vai demorar.'] },
];
export const PECAS = [['cabedal', 'Cabedal'], ['palmilha', 'Palmilha'], ['entressola', 'Entressola'], ['solado', 'Solado']];
export const acha = id => TENIS.find(t => t.id === id), link = id => `tenis.html?m=${id}`, par = id => `<div class="par-parado" aria-hidden="true"><img src="img/${id}-cima.webp" alt=""><img src="img/${id}-cima.webp" alt=""></div>`;
export const textura = id => `<div class="tex" data-tex="${id}" aria-hidden="true" style="--img:url(img/chao-${id}${innerWidth < 760 ? '-p' : ''}.webp)"><i></i><i></i></div>`;
const cacheImg = {}; export const imagem = src => cacheImg[src] ||= new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
export const LETRA = 'px "Sofia Sans Extra Condensed", Impact, sans-serif', fonte = () => document.fonts.load('900 100px "Sofia Sans Extra Condensed"').catch(() => {});

// estica a foto do chão (e a emenda espelhada) para cobrir L de altura
export function vesteChao(el, W, L){ const alt = Math.max(L / 2 + 56, W * 1.25 / 1.5), larg = alt * 1.5; $$('.tex i', el).forEach((i, n) => { i.style.width = larg + 'px'; i.style.height = alt + 1 + 'px'; i.style.top = n * (alt - 110) + 'px'; }); return { larg, alt }; }

// tinta velha: some onde a superfície é funda. chapa = tinta sobre metal, que escurece no vinco em vez de falhar
export function gasta(o, lum, w, { chapa = false } = {}){
  const d = o.data; let med = 0; for (let i = 0; i < d.length; i += 400) med += lum[i + 1]; med /= d.length / 400;
  for (let i = 0; i < d.length; i += 4){ if (!d[i + 3]) continue; const l = lum[i] * .3 + lum[i + 1] * .6 + lum[i + 2] * .1, v = (l - med) / 255, x = (i / 4) % w, y = (i / 4 / w) | 0, falha = Math.sin(x * .013 + Math.sin(y * .011) * 2.3) * Math.sin(y * .017 + Math.sin(x * .007) * 1.9);
    if (chapa){ const luz = clamp(l / Math.max(med, 1), .2, 1.22); for (let k = 0; k < 3; k++) d[i + k] = clamp(d[i + k] * luz * .9, 0, 255); d[i + 3] *= clamp(.97 - Math.max(0, falha - .55) * (.5 + Math.random() * 1.1), .15, .97); continue; }
    const lim = -.14 + Math.max(0, falha) * .1 + (Math.random() - .5) * .05; d[i + 3] *= clamp(.94 - Math.max(0, lim - v) * 9, .1, .94);
    for (let k = 0; k < 3; k++) d[i + k] = clamp(d[i + k] * (1 + clamp(v, -.3, .12) * .85), 0, 255); }
  return o;
}
// escreve no chão de um bloco, cada linha esticada na largura toda
export async function pintaNoChao(art, t, { W, H, larg, alt, topo, h, linhas = [t.nome.toUpperCase()], lado = .06, cor = t.tinta }){
  const chave = [W, H, topo].join(); if (art.dataset.pintado === chave) return; art.dataset.pintado = chave;
  const cv = $('.nome-chao', art), q = Math.min(1, 1400 / W); cv.style.top = topo + 'px'; cv.style.height = h + 'px';
  let img; try { [img] = await Promise.all([imagem(`img/chao-${t.id}${W < 760 ? '-p' : ''}.webp`), fonte()]); } catch {}
  if (art.dataset.pintado !== chave) return;
  const w = cv.width = Math.round(W * q), a = cv.height = Math.round(h * q), g = cv.getContext('2d', { willReadFrequently: true });
  let lum; try { g.save(); g.scale(q, q); g.translate(0, -topo); for (const n of [0, 1]){ g.save(); if (n){ g.translate(0, 2 * alt - 110); g.scale(1, -1); } g.drawImage(img, (W - larg) / 2, 0, larg, alt); g.restore(); } g.restore(); lum = g.getImageData(0, 0, w, a).data; } catch { g.setTransform(1, 0, 0, 1, 0, 0); }
  g.clearRect(0, 0, w, a); g.font = '900 200' + LETRA; g.fillStyle = `rgb(${cor})`; const passo = a / linhas.length;
  linhas.forEach((tx, i) => { const m = g.measureText(tx), mw = m.actualBoundingBoxRight + m.actualBoundingBoxLeft, mh = g.measureText('H').actualBoundingBoxAscent; g.save(); g.translate(w * lado, passo * (i + 1) - a * .03); g.scale(w * (1 - 2 * lado) / mw, passo * (linhas.length > 1 ? .72 : .94) / mh); g.fillText(tx, m.actualBoundingBoxLeft, 0); g.restore(); });
  if (lum) g.putImageData(gasta(g.getImageData(0, 0, w, a), lum, w), 0, 0);
}

// ---------- sacola ----------
export const TAMANHOS = Array.from({ length: 11 }, (_, i) => 34 + i);
export function iniciaSacola({ parar = () => {}, seguir = () => {}, verTenis }){
  const d = $('dialog'), conta = $('[data-conta]'), aviso = $('[data-aviso]'), CHAVE = 'pisa-realista-sacola'; let itens = [];
  const le = () => { try { itens = (JSON.parse(localStorage.getItem(CHAVE)) || []).filter(i => acha(i.id) && TAMANHOS.includes(i.t)); } catch { itens = []; } };
  const mostra = () => { conta.textContent = itens.length; $('[data-sacola]').setAttribute('aria-label', `Sacola, ${itens.length} ${itens.length === 1 ? 'par' : 'pares'}`); };
  const salva = () => { try { localStorage.setItem(CHAVE, JSON.stringify(itens)); } catch {} mostra(); };
  function lista(){
    d.innerHTML = `<div class="sacola-lista"><div class="cab"><h2 id="t-caixa">Sacola</h2><button type="button" class="fechar">Fechar</button></div>` + (itens.length ? `<ul>${itens.map((i, n) => { const t = acha(i.id); return `<li><img src="img/${i.id}-perfil.webp" alt=""><strong>${t.nome}, ${i.t}</strong><span>${real(t.preco)}</span><button type="button" class="fechar" data-tira="${n}">Tirar<span class="so-leitor"> ${t.nome}, ${i.t}</span></button></li>`; }).join('')}</ul><div class="pe-caixa"><p>Total ${real(itens.reduce((s, i) => s + acha(i.id).preco, 0))}</p><p class="nota">A loja é inventada, então a compra para aqui.</p></div>` : `<p class="vazio">Nenhum par ainda.</p><button type="button" class="botao" data-ir>Ver os tênis</button>`) + `</div>`;
    if (!d.open) d.showModal(); d.scrollTop = 0; parar(); }
  d.addEventListener('click', e => { const tira = e.target.closest('[data-tira]'); if (tira){ itens.splice(+tira.dataset.tira, 1); salva(); lista(); $('button', d).focus(); } else if (e.target === d || e.target.closest('.fechar')) d.close(); else if (e.target.closest('[data-ir]')){ d.close(); verTenis(); } });
  d.addEventListener('close', seguir); $('[data-sacola]').addEventListener('click', lista); addEventListener('pageshow', () => { le(); mostra(); }); addEventListener('storage', () => { le(); mostra(); }); le(); mostra();
  return { abre: lista, poe(id, n){ le(); itens.push({ id, t: n }); salva(); aviso.textContent = `${acha(id).nome}, tamanho ${n}, na sacola.`; conta.classList.remove('pulo'); void conta.offsetWidth; conta.classList.add('pulo'); } };
}
