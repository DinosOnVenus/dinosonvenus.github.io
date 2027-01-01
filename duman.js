/* YANARDAĞ DUMANI, anime tekniğiyle kare kare.
   Duman kraterden kesintisiz bir sütun olarak çıkar, yükseldikçe topaklanır, kendi içinde dışa doğru yuvarlanır ve rüzgârla sola yatar.
   Ton, desen ve ön-arka sırası her parçada doğduğu andan beri aynıdır: yol alırken bir yer sonradan belirmez, renk değiştirmez.
   Her kare baştan çizilir; görüntü kaydırılmaz ya da dalgalandırılmaz.
   TEMPO: bütün hareketin hızı; yavaşlatmak için bunu küçült (.27 şimdiki, .4 biraz daha canlı). Şekli değiştirmez.
   KARE: saniyede kaç çizim (bu yavaşlıkta 16 yeterince akıcı; TEMPO artarsa 24 yap), HIZ: yükselme hızı, SIKLIK: kaç saniyede bir yeni duman kümesi doğduğu */
const DUMAN = { TEMPO: .27, KARE: 16, HIZ: 22, SIKLIK: .56 };

function dumaniTuttur(resim) {
  const W = 1000, H = 640, tuval = document.createElement("canvas"); tuval.width = W; tuval.height = H; tuval.className = "duman"; tuval.dataset.k = resim.dataset.k;
  const gl = tuval.getContext("webgl", { alpha: true, antialias: false, depth: true, powerPreference: "low-power" }); if (!gl) return null;
  const golge = (tur, kod) => { const s = gl.createShader(tur); gl.shaderSource(s, kod); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(s)); return s; }, pr = gl.createProgram();
  gl.attachShader(pr, golge(gl.VERTEX_SHADER, `attribute vec2 kose; attribute vec4 top; attribute vec3 ek; attribute vec3 ana; varying vec2 q, b; varying vec4 v; attribute vec2 iz; varying vec2 w;
void main() { float r = top.w + 15.; q = kose * r; v = vec4(top.w, ek); w = iz; vec2 p = top.xy + q; b = (p - ana.xy) / ana.z; gl_Position = vec4(p.x / ${W / 2}. - 1., 1. - p.y / ${H / 2}., -top.z / 900., 1.); }`));
  gl.attachShader(pr, golge(gl.FRAGMENT_SHADER, `precision highp float; varying vec2 q, b; varying vec4 v; varying vec2 w;
uniform sampler2D puruz;
void main() {
  if (dot(q, q) > (v.x + 15.) * (v.x + 15.)) discard;
  vec4 g = texture2D(puruz, (q + v.z * 97.) / 256.) * 30. - 15.; vec2 p = (q + min(1., v.x / mix(20., 46., v.w)) * g.xy) / v.x; if (dot(p, p) > 1.) discard;
  /* çıkışta ışığı toplar değil, dumanla birlikte yükselen uzun tutamlar belirler */
  float tutam = (texture2D(puruz, vec2(w.x * .16, w.y * .030)).x - .5) * .85 + (texture2D(puruz, vec2(w.x * .27 + .4, w.y * .055)).y - .5) * .5;
  float k = (dot(p, vec2(-.52, .72)) * .24 + dot(b, vec2(-.52, .72)) * .22) * mix(.07, 1., v.w) + tutam * (1. - v.w) + v.y + .007 * g.z; vec3 c = vec3(126, 80, 110);
  c = mix(c, vec3(156, 86, 108), smoothstep(-.36, -.32, k)); c = mix(c, vec3(188, 96, 104), smoothstep(-.12, -.08, k)); c = mix(c, vec3(214, 120, 100), smoothstep(.12, .16, k));
  c = mix(c, vec3(236, 162, 110), smoothstep(.36, .40, k)); c = mix(c, vec3(250, 208, 142), smoothstep(.60, .64, k)); gl_FragColor = vec4(c / 255., 1.);
}`)); gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr); gl.enable(gl.DEPTH_TEST); gl.viewport(0, 0, W, H);
  const AD = 14, veri = new Float32Array(100 * 23 * 6 * AD), sirali = new Float32Array(veri.length), B = 4 * AD; gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, veri.byteLength, gl.DYNAMIC_DRAW);
  for (const [ad, say, bas] of [["kose", 2, 0], ["top", 4, 2], ["ek", 3, 6], ["ana", 3, 9], ["iz", 2, 12]]) { const y = gl.getAttribLocation(pr, ad); gl.enableVertexAttribArray(y); gl.vertexAttribPointer(y, say, gl.FLOAT, false, B, bas * 4); }

  /* kenarları pürüzlendiren desen: bir kez hazırlanır, kenarları birbirine eklenir */
  const D = 256, des = new Uint8Array(D * D * 4), zar = (a, b, k) => { const x = Math.sin(a * 127.1 + b * 311.7 + k * 74.7) * 43758.5453; return x - Math.floor(x); };
  const gurultu = (x, y, n, k) => { x *= n / D; y *= n / D; const i = x | 0, j = y | 0; let a = x - i, b = y - j; a *= a * (3 - 2 * a); b *= b * (3 - 2 * b); const i1 = (i + 1) % n, j1 = (j + 1) % n; return ((zar(i, j, k) * (1 - a) + zar(i1, j, k) * a) * (1 - b) + (zar(i, j1, k) * (1 - a) + zar(i1, j1, k) * a) * b) * 2 - 1; };
  for (let y = 0, o = 0; y < D; y++) for (let x = 0; x < D; x++, o += 4) for (let k = 0; k < 3; k++) des[o + k] = (gurultu(x, y, 10, k) * 8 + gurultu(x, y, 23, k + 3) * 4.5 + gurultu(x, y, 64, k + 6) * 2.2 + 15) * 8.5;
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, D, D, 0, gl.RGBA, gl.UNSIGNED_BYTE, des); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

  /* dumanın izlediği eğri; köşeleri yumuşatılır ve uzunluğa göre okunur */
  let yol = [[850, 612], [850, 556], [838, 490], [780, 405], [668, 305], [500, 205], [290, 104], [50, 12], [-260, -90], [-620, -190]];
  for (let k = 0; k < 3; k++) yol = [yol[0], ...yol.slice(1).flatMap((b, i) => { const a = yol[i]; return [[a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]]; }), yol[yol.length - 1]];
  const uz = [0]; for (let i = 1; i < yol.length; i++) uz.push(uz[i - 1] + Math.hypot(yol[i][0] - yol[i - 1][0], yol[i][1] - yol[i - 1][1]));
  /* yön de noktalar arasında yumuşak geçer, köşelerde sıçramaz */
  const yon = yol.map((_, i) => { const a = yol[Math.max(0, i - 1)], b = yol[Math.min(yol.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; });
  const nere = s => { let i = 1; while (i < yol.length - 1 && uz[i] < s) i++; const a = yol[i - 1], b = yol[i], f = (s - uz[i - 1]) / (uz[i] - uz[i - 1]), mx = yon[i - 1][0] + (yon[i][0] - yon[i - 1][0]) * f, my = yon[i - 1][1] + (yon[i][1] - yon[i - 1][1]) * f, l = Math.hypot(mx, my); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, mx / l, my / l]; };
  const ras = (n, k) => { const x = Math.sin((n % 9973) * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
  const R0 = 23, ACI = .25, P = .6, YUMRU = 19, KOSE = [-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1];

  /* telefonda sahnenin sol kısmı ekran dışında kalır, orası çizilmez */
  let sol = 0; const olc = () => { const b = resim.parentNode; sol = Math.max(0, Math.min(W - 1, Math.floor(-b.offsetLeft / b.offsetWidth * 2000) - 4)) || 0; gl.enable(gl.SCISSOR_TEST); gl.scissor(sol, 0, W - sol, H); };
  const ciz = t => {
    let m = 0; let ana, olgun, yer, iz; const koy = (x, y, z, r, ton, no) => { if (r < 2 || x + r < sol - 15 || y + r < -12) return; for (let i = 0; i < 12; i += 2) { veri[m++] = KOSE[i]; veri[m++] = KOSE[i + 1]; veri[m++] = x; veri[m++] = y; veri[m++] = z; veri[m++] = r; veri[m++] = ton * olgun + (1.25 - .35 * olgun) * yer(x + KOSE[i] * (r + 15), y + KOSE[i + 1] * (r + 15)); veri[m++] = no; veri[m++] = olgun; veri[m++] = ana[0]; veri[m++] = ana[1]; veri[m++] = ana[2]; const g = iz(x + KOSE[i] * (r + 15), y + KOSE[i + 1] * (r + 15)); veri[m++] = g[0]; veri[m++] = g[1]; } };
    for (let n = Math.floor(t / DUMAN.SIKLIK); ; n--) {
      const yas = t - n * DUMAN.SIKLIK, r = R0 * (1 + P * ACI * DUMAN.HIZ * yas / R0) ** (1 / P), s = (r - R0) / ACI; if (s > 1480) break;
      const [px, py, mx, my] = nere(s), a = (n * 2.39996 + ras(n, 1)) % 6.28318, u = Math.sqrt(ras(n, 2)) * .76 * Math.min(1, .35 + s / 130), yan = Math.cos(a) * u, on = Math.sin(a) * u;
      /* topun merkezi: dumanın gövdesi içinde yana ve öne kaymış */
      const ox = -my * yan * r, oy = mx * yan * r, oz = on * r, R = r * (.44 + .34 * ras(n, 3)), cx = px + ox, cy = py + oy;
      /* sağ yan saat yönünde, sol yan tersine kıvrılır; derinlik değişmediği için yumrular birbirinin önüne geçmez */
      const hiz = DUMAN.HIZ * (r / R0) ** (1 - P), don = 1.1 * yan * Math.log(1 + yas * .30), c = Math.cos(don), d = Math.sin(don), sicak = .05 + .26 * Math.exp(-s / 120), ton = (x, y) => .30 * (.72 * (y - py) - .50 * (x - px)) / r + sicak;
      const o = Math.min(1, Math.max(0, (s - 50) / 430)); olgun = o * o * (3 - 2 * o); yer = ton; iz = (x, y) => [((x - px) * -my + (y - py) * mx) / r, n * DUMAN.SIKLIK - ((x - px) * mx + (y - py) * my) / hiz]; ana = [cx, cy, R];
      koy(cx, cy, oz - R * .1, R * .86, 0, n % 89);
      for (let i = 0; i < YUMRU; i++) {
        const h = 1 - 2 * (i + .5) / YUMRU, w = Math.sqrt(1 - h * h), f = i * 2.39996 + ras(n, 4) * 6.28, x = w * Math.cos(f), y = h, z = w * Math.sin(f);
        const X = x * c - y * d, Y = x * d + y * c, Z = z; if (Z < -.3 || (oz + Z * R * .66 < -.3 * r && Math.hypot(ox + X * R * .66, oy + Y * R * .66) < .5 * r)) continue;
        const k = n * 17 + i, qx = cx + X * R * .66, qy = cy + Y * R * .66;
        koy(qx, qy, oz + Z * R * .66, R * (.30 + .30 * ras(k, 5)), .08 * (Z - .5) + .07 * (ras(k, 6) - .5), k % 89);
      }
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); /* öndekiler önce: arkada kalan pikseller boşuna boyanmaz */
    const Q = 6 * AD, sira = Array.from({ length: m / Q }, (_, i) => i).sort((a, b) => veri[b * Q + 4] - veri[a * Q + 4]); sira.forEach((a, i) => sirali.set(veri.subarray(a * Q, a * Q + Q), i * Q));
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, sirali.subarray(0, m)); gl.drawArrays(gl.TRIANGLES, 0, m / AD);
  };

  let t = 60, son = 0, gorunur = true, istek = 0, acik = true, once = 0, agir = 0, say = 0, kareHizi = DUMAN.KARE;
  const kare = an => { istek = 0; if (!acik || !gorunur || document.hidden) return; istek = requestAnimationFrame(kare); 
    /* cihaz zorlanıyorsa kare sayısı yarıya iner */
    const ara = an - once; once = an; if (ara < 250) { say++; if (ara > 30) agir++; if (say >= 90) { if (agir > 20 && kareHizi > 8) kareHizi /= 2; say = agir = 0; } }
    const gecen = an - son; if (gecen < 1000 / kareHizi - 5) return; son = an; t += Math.min(gecen / 1000, .15) * DUMAN.TEMPO; ciz(t); };
  const uyan = () => { if (!istek) istek = requestAnimationFrame(kare); };
  tuval.ciz = ciz; tuval.nokta = (xi, yas) => { const r = R0 * (1 + P * ACI * DUMAN.HIZ * yas / R0) ** (1 / P), [x, y, mx, my] = nere((r - R0) / ACI); return [x - my * xi * r, y + mx * xi * r]; }; olc(); ciz(t); addEventListener("resize", () => { olc(); ciz(t); }); resim.after(tuval); resim.style.visibility = "hidden";
  tuval.addEventListener("webglcontextlost", () => { acik = false; tuval.remove(); resim.style.visibility = ""; });
  new IntersectionObserver(g => { gorunur = g[g.length - 1].isIntersecting; uyan(); }).observe(tuval); document.addEventListener("visibilitychange", uyan); uyan();
  return tuval;
}
