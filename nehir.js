/* NEHİR VE KIYISI
   Su: renk lekeleri yana doğru akar, akarken birleşip ayrılır; uzaktaki yavaş, yakındaki hızlıdır. Kıyı çizgisi hafifçe gidip gelir.
   Bitkiler: her yaprak kendi kökünden salınır.
   AKIS: suyun hızı, RUZGAR: salınımın büyüklüğü, TEMPO: salınımın hızı, KARE: saniyede çizim */
const NEHIR = { AKIS: 1, RUZGAR: 1, TEMPO: 1, KARE: 12 };

/* bitkiler: [x, eğrelti mi, renk, açı, uzunluk]; venus2.py ile aynı ölçüler */
const BITKI = [[800,0,1,2.649,263.4],[800,0,0,0.314,275.7],[800,1,0,2.225,243.7],[800,1,0,0.805,251.5],[800,1,0,1.782,280.5],[800,1,0,1.327,288.7],[1340,1,0,2.844,181.1],[1340,0,1,0.431,175.1],[1340,1,0,2.173,218.9],[1340,0,0,0.968,207.7],[1340,1,0,1.657,204.8],[90,1,0,2.77,498.0],[90,0,1,0.251,396.9],[90,0,2,0.762,381.3],[90,0,2,2.39,386.4],[90,0,1,1.087,436.6],[90,0,1,1.876,431.1],[90,1,0,1.518,482.7],[330,1,0,2.852,272.8],[330,1,0,0.386,262.6],[330,0,0,2.277,265.3],[330,0,0,1.013,331.9],[330,1,0,1.877,329.0],[330,0,0,1.356,281.9],[520,0,0,2.761,162.0],[520,0,0,0.5,190.8],[520,0,0,2.166,180.0],[520,0,0,0.914,149.0],[520,1,0,1.674,174.2],[1930,0,0,2.912,431.0],[1930,0,1,0.364,455.2],[1930,0,2,0.715,497.1],[1930,0,0,2.342,463.4],[1930,0,1,1.099,445.5],[1930,0,0,1.93,410.0],[1930,0,2,1.568,486.5],[1700,1,0,2.817,257.0],[1700,1,0,0.202,280.0],[1700,1,3,2.427,262.6],[1700,0,1,0.957,318.0],[1700,1,0,1.871,289.7],[1700,1,0,1.266,258.7],[1490,1,3,2.825,142.9],[1490,0,1,0.395,155.0],[1490,1,3,2.126,180.3],[1490,0,0,0.87,159.9],[1490,0,1,1.496,139.9]];
const BITKI_RENK = [[[70, 32, 64], [122, 48, 80], [172, 74, 94], [232, 138, 116]], [[54, 38, 74], [92, 58, 98], [138, 86, 118], [218, 150, 140]], [[32, 58, 74], [50, 92, 98], [92, 126, 112], [226, 192, 134]], [[122, 74, 80], [180, 108, 88], [222, 156, 102], [250, 214, 146]]];

function nehriCanlandir(nehir, bitki) {
  const gorunurIken = (tuval, kare, ciz) => {
    let son = 0, istek = 0, gorunur = true, t = 20; tuval.ciz = z => ciz(z); /* denemeler için */
    const don = an => { istek = 0; if (!gorunur || document.hidden || !tuval.isConnected) return; istek = requestAnimationFrame(don); const g = an - son; if (g < 1000 / kare * ormanYuk - 5 || (ormanSira === an && g < 300)) return; ormanSira = son = an; t += Math.min(g / 1000, .15); ciz(t); };
    const uyan = () => { if (!istek) istek = requestAnimationFrame(don); };
    new IntersectionObserver(g => { gorunur = g[g.length - 1].isIntersecting; uyan(); }).observe(tuval); document.addEventListener("visibilitychange", uyan); ciz(t); uyan();
  };
  /* sahnenin UST..UST+BOY şeridine, yalnızca ekranda görünen genişlikte bir WebGL tuvali */
  const UST = 820, BOY = 430, tuval = document.createElement("canvas"), gl = tuval.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" }), olculer = [], cizimler = [];
  const kur = (v, f) => {
    if (!gl) return null;
    const p = gl.createProgram(); for (const [t, k] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(t); gl.shaderSource(s, k); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return null;
    const yer = {}, U = a => yer[a] ??= gl.getUniformLocation(p, a), sahne = nehir.parentNode, tampon = gl.createBuffer(); let duzen = [], boy = 0;
    olculer.push(() => { const W = sahne.offsetWidth, H = sahne.offsetHeight, sol = -sahne.offsetLeft - 1, g = sahne.parentNode.clientWidth + 2, h = H * BOY / 1250, d = Math.min(2, devicePixelRatio || 1, Math.max(1, 1300 / g)); tuval.style.cssText = `position:absolute;top:${H * UST / 1250}px;left:${sol}px;width:${g}px;height:${h}px`; tuval.width = Math.round(g * d); tuval.height = Math.round(h * d); gl.viewport(0, 0, tuval.width, tuval.height); gl.useProgram(p); gl.uniform4f(U("gor"), sol / W * 2000, g / W * 2000, UST, BOY); });
    const veri = (d, liste, adim) => { gl.bindBuffer(gl.ARRAY_BUFFER, tampon); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(d), gl.STATIC_DRAW); let k = 0; boy = adim * 4; duzen = []; for (const [ad, n] of liste) { const y = gl.getAttribLocation(p, ad); if (y >= 0) duzen.push([y, n, k * 4]); k += n; } };
    const sec = () => { gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, tampon); for (let i = 0; i < 6; i++) gl.disableVertexAttribArray(i); for (const [y, n, k] of duzen) { gl.enableVertexAttribArray(y); gl.vertexAttribPointer(y, n, gl.FLOAT, false, boy, k); } };
    return { U, veri, sec };
  };

  /* ---- su ---- */
  const yukle = ad => sonra.then(() => { const r = new Image(); r.src = ad; return r.decode().then(() => r); });
  const su = kur("attribute vec2 a; uniform vec4 gor; varying vec2 p; void main() { p = vec2(gor.x + a.x * gor.y, mix(985., 1250., a.y)); gl_Position = vec4(a.x * 2. - 1., 1. - (p.y - gor.z) / gor.w * 2., 0., 1.); }", `precision highp float; varying vec2 p; uniform sampler2D doku, kiyi, sinir; uniform float t;
float uzak(vec2 q) { return (texture2D(doku, vec2(q.x / 2000., (clamp((q.y - 985.) / 265., .006, .994)) * .5)).r * 255. - 127.5) / 32.; }
float yakin(vec2 q) { return (texture2D(doku, vec2(q.x / 2000., .5 + (clamp((q.y - 985.) / 265., .006, .994)) * .5)).r * 255. - 127.5) / 32.; }
vec3 kat(vec3 c, vec3 d, float v, float s) { return mix(c, d, smoothstep(s - .06, s + .06, v)); }
float kum(float y) { return smoothstep(.80, .92, texture2D(kiyi, vec2(p.x / 2000., (p.y - y - 985.) / 265.)).a) * step(985., p.y - y); }
void main() {
  float u = clamp((p.y / 1250. - .79) / .21, 0., 1.), sal = sin(t * .7 + p.x * .011) * 1.5;
  vec2 q = p + vec2(0., sal * u);
  float f = (uzak(q + vec2(t * 13., 0.)) + uzak(q + vec2(t * 5. + 713., 0.))) * .92, n = (yakin(q + vec2(t * 26., 0.)) + yakin(q + vec2(t * 11. + 977., 0.))) * .92, v = f * (1. - u) + n * u - .5 * u;
  vec3 c = vec3(184., 122., 142.); c = kat(c, vec3(212., 152., 150.), v, -1.3); c = kat(c, vec3(234., 184., 158.), v, -.45); c = kat(c, vec3(248., 212., 170.), v, .55); c = kat(c, vec3(255., 236., 200.), v, 1.45); c /= 255.;
  /* kıyıya vuran ince açık çizgi */
  float w = 21. + 4.5 * sin(t * .9 + p.x * .006) + 1.5 * sin(t * 1.7 - p.x * .021); c = mix(c, vec3(1., .93, .80), kum(w) * (1. - kum(w - 4.)) * smoothstep(-.7, -.2, f + .5 * n) * .8);
  vec4 k = texture2D(kiyi, vec2(p.x / 2000., (p.y - 985.) / 265.)); gl_FragColor = vec4(k.rgb + c * (1. - k.a), 1.) * texture2D(sinir, p / vec2(2000., 1250.)).a;
}`);
  if (su) Promise.all([yukle("su-doku.webp"), yukle("kiyi.webp"), nehir.decode().then(() => nehir)]).then(r => {
    const { U } = su; su.sec(); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    r.forEach((im, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); for (const [k, v] of [[gl.TEXTURE_WRAP_S, i ? gl.CLAMP_TO_EDGE : gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v); gl.uniform1i(U(["doku", "kiyi", "sinir"][i]), i); });
    su.veri([0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 1, 1], [["a", 2]], 2);
    cizimler.unshift(t => { su.sec(); gl.uniform1f(U("t"), t * NEHIR.AKIS); gl.drawArrays(gl.TRIANGLES, 0, 6); });
  }).catch(() => {});

  /* ---- büyük yapraklar ---- */
  let tohum = 11; const ras = () => { tohum = tohum + 0x6D2B79F5 | 0; let x = Math.imul(tohum ^ tohum >>> 15, 1 | tohum); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }, can = () => Math.sqrt(-2 * Math.log(1 - ras())) * Math.cos(6.28318 * ras());
  const kar = (a, b, k) => a.map((v, i) => v * (1 - k) + b[i] * k);
  /* kok: yaprağın dibi, bag: yaprakçığın damara bağlandığı yer, oz: [dipten uca 0-1, yaprağın sırası, esneklik, yaprakçık mı] */
  const yap = kur(`attribute vec2 a, kok, bag; attribute vec4 oz; attribute vec3 renk; varying vec3 r; uniform vec4 gor; uniform float t, g;
vec2 don(vec2 v, float a) { float c = cos(a), s = sin(a); return vec2(v.x * c - v.y * s, v.x * s + v.y * c); }
void main() {
  float f = oz.y * 2.4, es = .62 + .38 * sin(t * .21 - kok.x * .0016), u = pow(oz.x, .9); vec2 p = a;
  p = bag + don(p - bag, oz.w * g * es * .05 * oz.x * sin(t * 1.9 - oz.x * 7. + f));
  p = kok + don(p - kok, g * es * u * oz.z * (.050 * sin(t * .9 - kok.x * .003 + f * .2 - oz.x * 1.2) + .028 * sin(t * 1.45 + f - oz.x * 1.7)));
  r = renk; gl_Position = vec4((p.x - gor.x) / gor.y * 2. - 1., 1. - (p.y - gor.z) / gor.w * 2., 0., 1.);
}`, "precision mediump float; varying vec3 r; void main() { gl_FragColor = vec4(r, 1.); }");
  if (yap) {
    const V = []; BITKI.forEach(([x, egrelti, pr, an, L0], no) => {
      const pal = BITKI_RENK[pr], K = [x, 1280], L = egrelti ? L0 * 1.05 : L0, dr = egrelti ? .20 + .25 * Math.abs(Math.cos(an)) : .10 + .30 * Math.abs(Math.cos(an)), n = egrelti ? 28 : 40, esnek = (egrelti ? 1 : .7) * (L0 > 350 ? .7 : 1); let bag = K, yk = 0;
      const P = Array.from({ length: n }, (_, i) => { const v = i / (n - 1); return [K[0] + Math.cos(an) * L * v, K[1] - Math.sin(an) * L * v + dr * L * v * v]; }), yon = i => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
      const nokta = (p, c, u) => V.push(p[0], p[1], K[0], K[1], bag[0], bag[1], u, no, esnek, yk, c[0] / 255, c[1] / 255, c[2] / 255), cok = (p, c, u) => { for (let i = 1; i < p.length - 1; i++) { nokta(p[0], c, u[0] ?? u); nokta(p[i], c, u[i] ?? u); nokta(p[i + 1], c, u[i + 1] ?? u); } };
      const cizgi = (a, b, c, w, ua, ub) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = [-(b[1] - a[1]) / l * w / 2, (b[0] - a[0]) / l * w / 2]; cok([[a[0] + e[0], a[1] + e[1]], [a[0] - e[0], a[1] - e[1]], [b[0] - e[0], b[1] - e[1]], [b[0] + e[0], b[1] + e[1]]], c, [ua, ua, ub, ub]); }, U = i => i / (n - 1);
      if (egrelti) {
        for (let i = n - 1; i > 1; i--) {
          const v = U(i), l = L * .25 * Math.sin(Math.PI * (.10 + .84 * v)) ** .75, t = yon(i), p = P[i]; bag = p; yk = 1;
          for (const sg of [1, -1]) {
            const a = (58 - 30 * v) * sg * Math.PI / 180, c = Math.cos(a), q = Math.sin(a); let d = [t[0] * c - t[1] * q, t[0] * q + t[1] * c + .05]; const m = Math.hypot(...d); d = [d[0] / m, d[1] / m];
            const l2 = l * (.82 + .26 * ras()), k = [-d[1] * L * .017, d[0] * L * .017], up = -d[1] * .6 + can() * .28 + (t[0] * d[1] - t[1] * d[0] < 0 ? .25 : -.12), o = [p[0] + d[0] * l2 * .5, p[1] + d[1] * l2 * .5];
            cok([[p[0] - k[0] * .6, p[1] - k[1] * .6], [o[0] - k[0], o[1] - k[1] + l2 * .02], [p[0] + d[0] * l2, p[1] + d[1] * l2 + .0125 * l2], [o[0] + k[0], o[1] + k[1]], [p[0] + k[0] * .6, p[1] + k[1] * .6]], up < -.15 ? pal[0] : up < .22 ? pal[1] : pal[2], v);
            if (up > .34) cizgi(o, [p[0] + d[0] * l2 * .9, p[1] + d[1] * l2 * .9 + .01 * l2], pal[3], Math.max(.8, L * .006), v, v);
          }
        }
        yk = 0; for (let i = 0; i < n - 1; i++) cizgi(P[i], P[i + 1], kar(pal[2], pal[3], .5), L * .014, U(i), U(i + 1));
      } else {
        const gen = (.085 + .04 * ras()) * L, isik = Math.cos(an) < 0 ? 1 : -1, ken = s => P.map((p, i) => { const t = yon(i), w = gen * Math.max(0, Math.sin(Math.PI * U(i) ** .78)) ** .85 * s; return [p[0] - t[1] * w, p[1] + t[0] * w]; }), E = { 1: ken(1), [-1]: ken(-1) };
        for (const s of [1, -1]) for (let i = 0; i < n - 1; i++) cok([P[i], P[i + 1], E[s][i + 1], E[s][i]], s === isik ? pal[1] : pal[0], [U(i), U(i + 1), U(i + 1), U(i)]);
        for (const s of [1, -1]) for (let i = 2; i < n - 7; i += 2) { const j = i + 6, f = .72 + .26 * ras(), q = [P[j][0] + (E[s][j][0] - P[j][0]) * f, P[j][1] + (E[s][j][1] - P[j][1]) * f], b = P[i + 1], t = yon(i); if (ras() < .85) cok([P[i], b, [(b[0] + q[0]) / 2 + t[0] * L * .008, (b[1] + q[1]) / 2 + t[1] * L * .008], q, [(P[i][0] + q[0]) / 2, (P[i][1] + q[1]) / 2]], s === isik ? pal[2] : kar(pal[0], pal[1], .55), [U(i), U(i + 1), U(i + 3.5), U(j), U(i + 3)]); }
        for (let i = 3; i < n - 2; i++) cizgi(E[isik][i], E[isik][i + 1], pal[3], L * .007, U(i), U(i + 1));
        for (let i = 0; i < n - 3; i++) cizgi(P[i], P[i + 1], kar(pal[2], pal[3], .6), L * .010, U(i), U(i + 1));
      }
    });
    const { U } = yap, adet = V.length / 13; yap.veri(V, [["a", 2], ["kok", 2], ["bag", 2], ["oz", 4], ["renk", 3]], 13);
    cizimler.push(t => { yap.sec(); gl.uniform1f(U("t"), 20 + (t - 20) * NEHIR.TEMPO); gl.uniform1f(U("g"), NEHIR.RUZGAR); gl.drawArrays(gl.TRIANGLES, 0, adet); });
    /* su ve yapraklar tek tuvalde: hem daha hafif, hem aynı rüzgârda */
    const olc = () => olculer.forEach(f => f()), ciz = t => { gl.clear(gl.COLOR_BUFFER_BIT); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); cizimler.forEach(f => f(t)); return gl; };
    olc(); nehir.after(tuval); bitki.style.visibility = "hidden"; gorunurIken(tuval, NEHIR.KARE, ciz); addEventListener("resize", () => { olc(); tuval.ciz(20); }); tuval.addEventListener("webglcontextlost", () => { tuval.remove(); bitki.style.visibility = ""; });
  }

}
