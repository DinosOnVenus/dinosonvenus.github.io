/* ORMANLAR VE PALMİYELER
   Palmiyeler: her yaprak kendi kökünden salınır, ucu kökünden biraz geç gelir; gövde neredeyse sabittir. Resim bükülmez, yapraklar her karede yeniden çizilir.
   Ormanlar: küme küme, yerinde, çok hafif ton değişimi. Uzakta az ve yumuşak, yakında daha belirgin ve ayrıntılı.
   RUZGAR: salınımın büyüklüğü, TEMPO: hızı, KARE: saniyede çizim, TON_HIZ: ormandaki renk değişiminin hızı, UZAK ve YAKIN ton: renk değişiminin gücü */
const ORMAN = { RUZGAR: 1, TEMPO: 1, KARE: 12, TON_HIZ: 2, UZAK: { ton: .12, ince: .03, kume: 34 }, YAKIN: { ton: .20, ince: .10, kume: 50 } };

/* ağaçlar: [x, y, boy, eğiklik, yapraklar [açı, uzunluk]]; venus2.py ile aynı ölçüler */
const AGAC = { uzak: [[560,950,120,0.122,[[-0.529,62.6],[3.563,67.6],[3.254,58.0],[-0.172,58.0],[2.896,63.6],[0.251,61.0],[2.618,58.2],[0.632,58.4],[2.08,59.7],[0.906,55.2],[1.868,62.6],[1.378,64.2],[1.653,65.7]]],[640,960,86,0.0536,[[-0.528,49.6],[3.615,44.4],[3.219,40.0],[-0.08,40.4],[3.091,46.4],[0.27,47.1],[2.509,47.3],[0.623,40.3],[2.197,49.2],[0.808,46.1],[1.903,47.2],[1.218,44.6],[1.608,43.6]]],[1420,945,110,-0.1051,[[-0.494,52.2],[3.638,58.4],[3.281,61.1],[-0.058,52.8],[2.947,59.7],[0.116,60.9],[2.507,50.6],[0.485,61.0],[2.24,56.3],[0.842,52.5],[1.829,55.6],[1.308,62.4],[1.651,52.8]]],[1710,930,140,0.1085,[[-0.534,65.7],[3.531,70.4],[3.208,78.6],[-0.153,69.5],[2.913,76.7],[0.289,80.5],[2.659,69.4],[0.66,66.7],[2.234,78.6],[0.978,69.8],[1.997,73.6],[1.18,74.3],[1.589,74.4]]]], yakin: [[330,1010,360,0.1,[[-0.328,175.8],[3.664,188.8],[3.212,192.2],[-0.004,173.7],[2.936,181.6],[0.26,198.1],[2.451,170.9],[0.715,205.5],[2.232,168.7],[0.95,178.6],[1.968,173.7],[1.194,206.6],[1.542,201.7]]],[60,960,640,0.16,[[-0.411,353.2],[3.56,367.7],[3.266,366.3],[-0.146,307.9],[2.928,354.8],[0.18,310.1],[2.561,295.8],[0.607,304.3],[2.294,341.2],[0.862,313.5],[1.892,298.7],[1.166,345.9],[1.528,335.1]]],[1965,960,660,-0.14,[[-0.534,357.1],[3.655,341.7],[3.286,364.9],[-0.191,368.4],[2.859,374.1],[0.21,346.1],[2.476,374.8],[0.653,320.0],[2.316,368.6],[1.005,371.6],[1.903,304.2],[1.289,366.2],[1.492,316.8]]],[1730,985,330,-0.12,[[-0.512,181.0],[3.544,190.3],[3.265,166.7],[-0.15,181.7],[2.875,184.4],[0.225,174.0],[2.62,190.2],[0.664,152.7],[2.35,186.1],[0.943,152.1],[1.945,153.3],[1.178,186.0],[1.529,156.3]]]] };
const AGAC_RENK = { zeytin: [[78, 62, 74], [124, 96, 80], [172, 138, 92], [232, 196, 126]], altin: [[122, 74, 80], [180, 108, 88], [222, 156, 102], [250, 214, 146]] };

let ormanYuk = 1; /* cihaz zorlanırsa 1.5, yetmezse 2 olur: orman, nehir ve otlar o kadar seyrek çizilir */
let ormanSira = 0; /* iki orman aynı karede çizilmez, yük dağılır; 300 ms bekleyen katman sıra beklemez, yoksa yavaş cihazda hiç çizilmez */
function ormaniCanlandir(kutu, uzakMi) {
  const [orman, agac] = kutu.querySelectorAll("img"), ton = uzakMi ? ORMAN.UZAK : ORMAN.YAKIN, tuval = document.createElement("canvas");
  const gl = tuval.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" }); if (!gl) return;
  const kur = (v, f) => { const p = gl.createProgram(); for (const [t, k] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(t); gl.shaderSource(s, k); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); gl.attachShader(p, s); } gl.linkProgram(p); return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null; };
  const YER = "uniform vec4 gor; vec4 yer(vec2 p) { return vec4((p.x - gor.x) / gor.y * 2. - 1., 1. - (p.y - gor.z) / gor.w * 2., 0., 1.); }";
  const zemin = kur(`attribute vec2 a; varying vec2 p; ${YER} void main() { p = vec2(gor.x + a.x * gor.y, mix(690., gor.z + gor.w, a.y)); gl_Position = yer(p); }`, `precision highp float; varying vec2 p; uniform sampler2D resim; uniform vec3 ton;
uniform sampler2D desen; float n(vec2 p) { return texture2D(desen, p / 64.).r * 2. - 1.; }
void main() { vec4 c = texture2D(resim, p / vec2(2000., 1250.)); /* lekeler yaprak kümelerinin ışık-gölge sınırlarını izler */ vec2 q = p + vec2(190., 120.) * dot(c.rgb, vec3(.3, .5, .2)); float k = ton.x * n(q / ton.z) + ton.y * n(q / ton.z * 2.7 + 9.); c.rgb = min(c.rgb * (1. + k * vec3(1.15, 1., .8)), vec3(c.a)); gl_FragColor = c; }`);
  /* yer: dinlenme konumu, kok: yaprağın gövdeye bağlandığı yer, dal: yaprakçığın yaprak damarına bağlandığı yer, oz: [damar boyunca 0-1, yaprağın sırası, ağacın sırası], boy: [ağacın boyu, yerden yükseklik 0-1] */
  const dal = kur(`attribute vec2 a; attribute vec2 kok; attribute vec2 bag; attribute vec3 oz; attribute vec2 boy; attribute vec3 renk; varying vec3 r; uniform float t, g; ${YER}
vec2 don(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
void main() {
  float f = oz.y * 2.4 + oz.z * 1.9, es = .62 + .38 * sin(t * .21 - kok.x * .0016), u = pow(oz.x, .8); vec2 p = a;
  if (oz.y > 0.) {
    p = bag + don(p - bag, g * es * .055 * oz.x * sin(t * 1.9 - oz.x * 7. + f));
    p = kok + don(p - kok, g * es * u * (.032 * sin(t * .95 + f * .35 - oz.x * 1.3) + .020 * sin(t * 1.5 + f - oz.x * 1.8)));
  }
  p.x += g * es * boy.x * .007 * boy.y * boy.y * sin(t * .6 + oz.z * 1.9); r = renk; gl_Position = yer(p);
}`, "precision mediump float; varying vec3 r; void main() { gl_FragColor = vec4(r, 1.); }");
  if (!zemin || !dal) return;

  /* palmiyeleri üçgenlere çevir (venus2.py içindeki palm ve frond ile aynı çizim) */
  const V = []; let tohum = 7; const ras = () => { tohum = tohum + 0x6D2B79F5 | 0; let x = Math.imul(tohum ^ tohum >>> 15, 1 | tohum); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }, can = () => Math.sqrt(-2 * Math.log(1 - ras())) * Math.cos(6.28318 * ras());
  const kar = (a, b, k) => a.map((v, i) => v * (1 - k) + b[i] * k);
  AGAC[uzakMi ? "uzak" : "yakin"].forEach(([x, y, s, egik, yaprak], no) => {
    const pal = (uzakMi || s > 500 ? AGAC_RENK.zeytin : AGAC_RENK.altin).map(c => uzakMi ? kar(c, [216, 166, 156], .35) : c), T = [x + egik * s, y - s];
    let kok = T, bag = T, u = 0, sira = 0; const nokta = (p, c, uu, hh) => V.push(p[0], p[1], kok[0], kok[1], bag[0], bag[1], uu, sira, no, s, hh, c[0] / 255, c[1] / 255, c[2] / 255);
    const cok = (p, c, uu) => { for (let i = 1; i < p.length - 1; i++) for (const q of [p[0], p[i], p[i + 1]]) nokta(q, c, uu, 1); };
    const cizgi = (a, b, c, w, ua, ub, ha = 1, hb = 1) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, n = [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2], A = [a[0] + n[0], a[1] + n[1]], B = [a[0] - n[0], a[1] - n[1]], C = [b[0] + n[0], b[1] + n[1]], D = [b[0] - n[0], b[1] - n[1]]; for (const [q, uu, hh] of [[A, ua, ha], [B, ua, ha], [C, ub, hb], [B, ua, ha], [C, ub, hb], [D, ub, hb]]) nokta(q, c, uu, hh); };
    /* gövde */
    const G = v => [x + egik * s * v ** 1.5, y - s * v], gen = v => s * (.040 - .016 * v);
    for (const [sol, sag, c] of [[-1, 1, [74, 44, 70]], [-1, -.2, [150, 86, 92]]]) for (let i = 0; i < 23; i++) { const a = i / 23, b = (i + 1) / 23, p = G(a), q = G(b), P = [[p[0] + sol * gen(a), p[1]], [p[0] + sag * gen(a), p[1]], [q[0] + sol * gen(b), q[1]], [q[0] + sag * gen(b), q[1]]]; for (const [k, h] of [[0, a], [1, a], [2, b], [1, a], [2, b], [3, b]]) nokta(P[k], c, 0, h); }
    for (let v = .03; v < .97; v += .034) { const p = G(v), k = gen(v); cizgi([p[0] - k, p[1]], [p[0] + k * .2, p[1] + s * .008], [206, 132, 108], Math.max(.7, s * .004), 0, 0, v, v); }
    /* yapraklar */
    yaprak.forEach(([an, L], j) => {
      sira = j + 1; const n = 26, dr = .42 + .30 * Math.abs(Math.cos(an)), P = Array.from({ length: n }, (_, i) => { const v = i / (n - 1); return [T[0] + Math.cos(an) * L * v, T[1] - Math.sin(an) * L * v + dr * L * v * v]; });
      const yon = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      for (let i = n - 1; i > 1; i--) {
        const v = i / (n - 1), l = L * .27 * Math.sin(Math.PI * (.10 + .84 * v)) ** .75, t = yon(i), p = P[i]; bag = p;
        for (const sg of [1, -1]) {
          const a = (58 - 30 * v) * sg * Math.PI / 180, c = Math.cos(a), q = Math.sin(a); let d = [t[0] * c - t[1] * q, t[0] * q + t[1] * c + .5]; const m = Math.hypot(...d); d = [d[0] / m, d[1] / m];
          const l2 = l * (.82 + .26 * ras()), k = [-d[1] * L * .017, d[0] * L * .017], up = -d[1] * .6 + can() * .28 + (t[0] * d[1] - t[1] * d[0] < 0 ? .25 : -.12), renk = up < -.15 ? pal[0] : up < .22 ? pal[1] : pal[2], o = [p[0] + d[0] * l2 * .5, p[1] + d[1] * l2 * .5];
          cok([[p[0] - k[0] * .6, p[1] - k[1] * .6], [o[0] - k[0], o[1] - k[1] + l2 * .02], [p[0] + d[0] * l2, p[1] + d[1] * l2 + .125 * l2], [o[0] + k[0], o[1] + k[1]], [p[0] + k[0] * .6, p[1] + k[1] * .6]], renk, v);
          if (up > .34) cizgi(o, [p[0] + d[0] * l2 * .9, p[1] + d[1] * l2 * .9 + .1 * l2], pal[3], Math.max(.6, L * .006), v, v);
        }
      }
      for (let i = 0; i < n - 1; i++) { bag = P[i]; cizgi(P[i], P[i + 1], kar(pal[2], pal[3], .5), Math.max(.8, L * .014), i / (n - 1), (i + 1) / (n - 1)); }
    });
  });
  const tampon = d => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); return b; }, dortgen = tampon([0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1]), agaclar = tampon(V), adet = V.length / 14; V.length = 0;
  const bagla = (pr, b, liste, adim) => { gl.useProgram(pr); gl.bindBuffer(gl.ARRAY_BUFFER, b); for (let i = 0; i < 8; i++) gl.disableVertexAttribArray(i); let k = 0; for (const [ad, n] of liste) { const y = yerler[adim + ad] ??= gl.getAttribLocation(pr, ad); if (y >= 0) { gl.enableVertexAttribArray(y); gl.vertexAttribPointer(y, n, gl.FLOAT, false, adim * 4, k * 4); } k += n; } };
  const ulas = new Map(), U = (p, a) => { const k = (p === dal) + a; if (!ulas.has(k)) ulas.set(k, gl.getUniformLocation(p, a)); return ulas.get(k); }; const UST = uzakMi ? 690 : 20, BOY = uzakMi ? 440 : 1135, AG = [["a", 2], ["kok", 2], ["bag", 2], ["oz", 3], ["boy", 2], ["renk", 3]], yerler = {}; /* yalnızca dolu şerit çizilir */
  let bas = 0, en = 2000, t = 20 + (uzakMi ? 5 : 0), son = 0, istek = 0, gorunur = true, acik = false;
  const olc = () => { const W = kutu.offsetWidth, H = kutu.offsetHeight, sol = -kutu.parentNode.offsetLeft - 1, g = kutu.parentNode.parentNode.clientWidth + 2, h = H * BOY / 1250, d = Math.min(2, devicePixelRatio || 1, Math.max(1, 1300 / g)); /* telefonda keskin, büyük ekranda hafif */ bas = sol / W * 2000; en = g / W * 2000; tuval.style.cssText = `position:absolute;top:${H * UST / 1250}px;left:${sol}px;width:${g}px;height:${h}px`; tuval.width = Math.round(g * d); tuval.height = Math.round(h * d); gl.viewport(0, 0, tuval.width, tuval.height); };
  const hucre = new Uint8Array(4096), faz = Float32Array.from({ length: 8192 }, (_, i) => i % 2 ? ras() * 6.283 : .35 + .35 * ras());
  const ciz = () => {
    gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    bagla(zemin, dortgen, [["a", 2]], 2); gl.uniform4f(U(zemin, "gor"), bas, en, UST, BOY); /* ton deseni: 64x64 küçük bir resim, her hücresi kendi temposunda açılıp koyulaşır */
    for (let i = 0; i < 4096; i++) hucre[i] = 127.5 + 127 * Math.sin(t * ORMAN.TON_HIZ * faz[i * 2] + faz[i * 2 + 1]);
    gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 64, 64, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, hucre); gl.uniform1i(U(zemin, "desen"), 1); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(U(zemin, "resim"), 0); gl.uniform3f(U(zemin, "ton"), ton.ton, ton.ince, ton.kume); gl.drawArrays(gl.TRIANGLES, 0, 6);
    bagla(dal, agaclar, AG, 14); gl.uniform4f(U(dal, "gor"), bas, en, UST, BOY); gl.uniform1f(U(dal, "t"), t); gl.uniform1f(U(dal, "g"), ORMAN.RUZGAR); gl.drawArrays(gl.TRIANGLES, 0, adet);
  };
  let onceki = 0, sayi = 0, gec = 0, bas0 = performance.now(); const yokla = an => { const f = an - onceki; onceki = an; if (an - bas0 < 3000 || f > 200 || ormanYuk >= 2) return; sayi++; if (f > 25) gec++; if (sayi > 180) { if (gec > 22) ormanYuk += .5; sayi = gec = 0; } };
  const kare = an => { istek = 0; if (!acik || !gorunur || document.hidden) return; istek = requestAnimationFrame(kare); if (!uzakMi) yokla(an); const g = an - son; if (g < 1000 / ORMAN.KARE * (uzakMi ? 1.5 : 1) * ormanYuk - 5 || (ormanSira === an && g < 300)) return; ormanSira = son = an; t += Math.min(g / 1000, .15) * ORMAN.TEMPO; ciz(); };
  const uyan = () => { if (!istek) istek = requestAnimationFrame(kare); };
  orman.decode().then(() => {
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, orman);
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    gl.activeTexture(gl.TEXTURE1); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.activeTexture(gl.TEXTURE0);
    tuval.ciz = z => { t = z; ciz(); return gl; }; /* denemeler için */
    acik = true; olc(); ciz(); kutu.append(tuval); orman.style.visibility = agac.style.visibility = "hidden";
    addEventListener("resize", () => { olc(); ciz(); }); tuval.addEventListener("webglcontextlost", () => { acik = false; tuval.remove(); orman.style.visibility = agac.style.visibility = ""; });
    new IntersectionObserver(g => { gorunur = g[g.length - 1].isIntersecting; uyan(); }).observe(tuval); document.addEventListener("visibilitychange", uyan); uyan();
  }).catch(() => {});
}
