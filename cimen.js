/* ÇİMEN
   Her ot bir yay gibidir: hafif rüzgârda salınır, uçan dinozor üstünden geçerken kanat rüzgârıyla yana yatar, sonra yaylanarak doğrulur.
   RUZGAR: esintinin gücü, UCAN: uçan dinozorun rüzgârı, ALAN: bu rüzgârın genişliği (dinozorun boyuna göre), SIKLIK: ot sayısı, KARE: saniyede çizim */
const CIMEN = { RUZGAR: 1, UCAN: 1, ALAN: .72, SIKLIK: 1, KARE: 12 };
const CIM = [[170,169,172,176,178,174,175,175,175,175,176,176,170,171,176,176,177,177,174,173,170,171,175,175,178,181,180,182,177,173,169,168,168,169,170,169,171,170,170,170,172,176,177,179,178,181,186,191,194,196,197,198,198,200,202,202,204,203,204,202,201,202,202,200,202,203,201,201,202,199,197,198,201,202,201,203,206,206,202,203,206,210,208,210,211,211,209,210,208,204,205,208,207,204,200,197,192,191,191,189,189,189,186,185,183,180,178,179,176,176,171,170,172,172,171,173,172,169,167,167,169,169,170,173,172,170,168,166,167,164,164,165,166,167,167,165,165,167,168,168],[211,138,116],[239,190,145],[185,117,111]]; /* çim şeridinin üst çizgisi (20'şer piksel), kenar otu, açık ot, koyu ot rengi */

function cimeniCanlandir(bolum, serit, kiyi, ucan) {
  const tuval = document.createElement("canvas"), gl = tuval.getContext("webgl", { alpha: true, antialias: true, powerPreference: "low-power" }); if (!gl) return;
  const p = gl.createProgram();
  for (const [t, k] of [[gl.VERTEX_SHADER, `attribute vec4 yer; attribute vec3 renk; attribute vec2 uc; attribute float egim; varying vec4 r; uniform vec2 boy;
void main() { /* yer: dip x, y, uzunluk, kalınlık; uc: dipten uca 0-1, hangi kenar; egim: yay gibi bükülme */
  float a = abs(egim) < .01 ? .01 : egim, h = uc.x, L = yer.z; vec2 q = yer.xy + L / a * vec2(1. - cos(a * h), -sin(a * h)) + vec2(cos(a * h), sin(a * h)) * uc.y * yer.w * (1. - h * h * .85);
  r = vec4(renk * (1. + .10 * h * abs(a)), 1.) * .9; gl_Position = vec4(q.x / boy.x * 2. - 1., 1. - q.y / boy.y * 2., 0., 1.); }`], [gl.FRAGMENT_SHADER, "precision mediump float; varying vec4 r; void main() { gl_FragColor = r; }"]]) { const s = gl.createShader(t); gl.shaderSource(s, k); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return; gl.useProgram(p);
  const U = gl.getUniformLocation(p, "boy"), [aY, aR, aU, aE] = ["yer", "renk", "uc", "egim"].map(a => gl.getAttribLocation(p, a)), sabit = gl.createBuffer(), degisen = gl.createBuffer();
  [aY, aR, aU, aE].forEach(a => gl.enableVertexAttribArray(a)); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const KOSE = 15, SIRT = [[0, -1], [0, 1], [.38, -1], [.38, -1], [0, 1], [.38, 1], [.38, -1], [.38, 1], [.72, -1], [.72, -1], [.38, 1], [.72, 1], [.72, -1], [.72, 1], [1, 0]];
  let n = 0, X, Y, DURUS, FAZ, B, V, E, G = 0, H = 0, ust = 0, d = 1, t = 20, son = 0, istek = 0, gorunur = false, hareket = 0, onceki = null;
  const ek = () => {
    let tohum = 9; const ras = () => { tohum = tohum + 0x6D2B79F5 | 0; let x = Math.imul(tohum ^ tohum >>> 15, 1 | tohum); x = x + Math.imul(x ^ x >>> 7, 61 | x) ^ x; return ((x ^ x >>> 14) >>> 0) / 4294967296; }, can = () => Math.sqrt(-2 * Math.log(1 - ras())) * Math.cos(6.28318 * ras());
    const ot = [], [cizgi, kenar, acik, koyu] = CIM, K = x => { const k = x * 1.4 / 20, i = Math.floor(k), m = cizgi.length; return (cizgi[i % m] * (1 - k % 1) + cizgi[(i + 1) % m] * (k % 1)) * 236 / 330 - 60; };
    for (let x = 0; x < G + 4; x += 3.3) ot.push([x, K(x) + 2, 11 + 20 * ras() ** 1.5, 1.9, can() * .2, ras() < .22 ? acik : kenar]);
    /* zemindeki ot öbekleri */
    for (let i = G * H / 1000 * .62 * CIMEN.SIKLIK; i > 0; i--) {
      const cx = ras() * G, cy = ras() * H, sik = Math.sin(cx * .011 + 1) * Math.sin(cy * .013 + 2) + .6 * Math.sin(cx * .023 + cy * .017); if (sik < .1 && ras() < .72) continue;
      const renk = ras() < .5 ? koyu : acik; for (let k = 3 + ras() * 5 | 0; k > 0; k--) { const x = cx + can() * 11, y = cy + can() * 3; if (y > K(Math.max(0, x)) + 22 && y < H - 6) ot.push([x, y, 10 + 13 * ras(), 1.15, can() * .38, renk]); }
    }
    ot.sort((a, b) => a[1] - b[1]); n = ot.length; [X, Y, DURUS, FAZ, B, V] = Array.from({ length: 6 }, () => new Float32Array(n)); E = new Float32Array(n * KOSE);
    const S = new Float32Array(n * KOSE * 9); let q = 0; ot.forEach((o, i) => { X[i] = o[0]; Y[i] = o[1]; DURUS[i] = o[4]; FAZ[i] = ras() * 6.28; for (const [h, s] of SIRT) { S.set([o[0], o[1], o[2], o[3], o[5][0] / 255, o[5][1] / 255, o[5][2] / 255, h, s], q); q += 9; } });
    gl.bindBuffer(gl.ARRAY_BUFFER, sabit); gl.bufferData(gl.ARRAY_BUFFER, S, gl.STATIC_DRAW); gl.vertexAttribPointer(aY, 4, gl.FLOAT, false, 36, 0); gl.vertexAttribPointer(aR, 3, gl.FLOAT, false, 36, 16); gl.vertexAttribPointer(aU, 2, gl.FLOAT, false, 36, 28);
    gl.bindBuffer(gl.ARRAY_BUFFER, degisen); gl.bufferData(gl.ARRAY_BUFFER, E.byteLength, gl.DYNAMIC_DRAW); gl.vertexAttribPointer(aE, 1, gl.FLOAT, false, 0, 0);
  };
  const olc = () => {
    const g = bolum.clientWidth, h = Math.round(175 + kiyi.offsetTop + 24); if (g === G && h === H) return; G = g; H = h; d = Math.min(2, devicePixelRatio || 1, Math.max(1, 1300 / G), 4096 / H);
    tuval.style.cssText = `position:absolute;left:0;top:-175px;width:${G}px;height:${H}px;z-index:1;pointer-events:none`; tuval.width = Math.round(G * d); tuval.height = Math.round(H * d); gl.viewport(0, 0, tuval.width, tuval.height); gl.uniform2f(U, G, H); ek(); onceki = null;
  };
  const sirala = y => { let a = 0, b = n; while (a < b) { const m = a + b >> 1; Y[m] < y ? a = m + 1 : b = m; } return a; };
  /* uçanın çimene göre yeri; iki çizim arasında aldığı yolun tamamı otları etkiler */
  const esinti = g => {
    const u = ucan.ucus; if (!u || !(+ucan.style.opacity > .05)) { onceki = null; return null; }
    const boy = ucan.offsetWidth, x = u.x, y = u.y - ust + boy * .12, o = onceki || [x, y], vx = (x - o[0]) / g, vy = (y - o[1]) / g, hiz = Math.hypot(vx, vy); onceki = [x, y];
    return { x0: o[0], y0: o[1], x, y, R: boy * CIMEN.ALAN, guc: Math.min(1, hiz / (boy * 2.2)), yon: Math.max(-1, Math.min(1, vx / (boy * 2))), cirp: .5 + .5 * Math.sin(u.faz || 0) };
  };
  const adim = (g, a, b, r) => {
    const W = CIMEN.RUZGAR, es = .62 + .38 * Math.sin(t * .21), N = g > .045 ? 3 : 2, dt = g / N; let enerji = r && r.guc > .05 ? 99 : 0, sx = 0, sy = 0, L2 = 1;
    if (r) { sx = r.x - r.x0; sy = r.y - r.y0; L2 = sx * sx + sy * sy || 1; }
    for (let i = a; i < b; i++) {
      const x = X[i], y = Y[i], hedef = DURUS[i] - .05 * W + W * es * (.20 * Math.sin(t * 1.15 + x * .0075 + y * .005) + .10 * Math.sin(t * .6 - x * .003 + y * .011) + .06 * Math.sin(t * 2.4 + FAZ[i])); let F = 0;
      if (r) {
        const k = Math.max(0, Math.min(1, ((x - r.x0) * sx + (y - r.y0) * sy) / L2)), dx = (x - r.x0 - sx * k) / r.R, dy = (y - r.y0 - sy * k) / r.R * 1.25, m = dx * dx + dy * dy;
        if (m < 5) { const q = Math.exp(-m) * CIMEN.UCAN; F = q * ((.30 * r.cirp + 1.15 * r.guc) * 75 * dx / (.35 + Math.abs(dx)) + 42 * r.yon * r.guc + (10 + 30 * r.guc) * Math.sin(t * 15 + FAZ[i] + x * .05)); }
      }
      let e = B[i], v = V[i]; for (let s = 0; s < N; s++) { v += (-36 * (e - hedef) - 4.6 * v + F) * dt; e += v * dt; } if (e > 1.45) { e = 1.45; v *= -.2; } else if (e < -1.45) { e = -1.45; v *= -.2; }
      B[i] = e; V[i] = v; if (v > 1.6 || v < -1.6) enerji++; for (let c = i * KOSE, z = c + KOSE; c < z; c++) E[c] = e;
    }
    return enerji;
  };
  const ciz = (a, b) => { gl.clear(gl.COLOR_BUFFER_BIT); if (b <= a) return; gl.bufferSubData(gl.ARRAY_BUFFER, a * KOSE * 4, E.subarray(a * KOSE, b * KOSE)); gl.drawArrays(gl.TRIANGLES, a * KOSE, (b - a) * KOSE); };
  const kare = an => {
    istek = 0; if (!gorunur || document.hidden) return; istek = requestAnimationFrame(kare); const g = an - son, hizli = hareket > 40; /* otlar savrulurken daha sık çizilir */
    if (g < (hizli ? 1000 / 30 : 1000 / CIMEN.KARE * ormanYuk) - 5 || (!hizli && (ormanSira === an && g < 300))) return; ormanSira = son = an;
    const dt = Math.min(g / 1000, .12); t += dt; ust = tuval.getBoundingClientRect().top; const a = sirala(-ust - 40), b = sirala(innerHeight - ust + 40); hareket = adim(dt, a, b, esinti(dt)); ciz(a, b);
  };
  const uyan = () => { if (!istek) istek = requestAnimationFrame(kare); };
  tuval.dene = { durum: () => ({ n, B, X, Y, hareket, H }) };
  Promise.all(["bank-duz.webp", "grass-duz.webp"].map(a => sonra.then(() => { const r = new Image(); r.src = a; return r.decode(); }))).then(() => {
    olc(); for (let i = 0; i < n; i++) B[i] = DURUS[i]; serit.style.backgroundImage = "url(bank-duz.webp)"; bolum.style.backgroundImage = "url(grass-duz.webp)"; bolum.prepend(tuval);
    new ResizeObserver(() => { olc(); uyan(); }).observe(bolum); new IntersectionObserver(g => { gorunur = g[g.length - 1].isIntersecting; uyan(); }).observe(tuval); document.addEventListener("visibilitychange", uyan);
    tuval.addEventListener("webglcontextlost", () => { tuval.remove(); gorunur = false; serit.style.backgroundImage = bolum.style.backgroundImage = ""; });
  }).catch(() => {});
}
