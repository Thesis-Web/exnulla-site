// The ExNulla sky: the blue supernova shell with neurons inside it, as on the landing at exnulla.com.
// Lifted unchanged from the Arch landing page (arch-server build 22, public/index.html) so the two pages match.

const NEB = `precision highp float;
uniform vec2 R; uniform vec2 C; uniform float U; uniform float T; uniform float B; uniform mat3 M;
float h1(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h1(i), h1(i + vec3(1., 0., 0.)), f.x), mix(h1(i + vec3(0., 1., 0.)), h1(i + vec3(1., 1., 0.)), f.x), f.y),
             mix(mix(h1(i + vec3(0., 0., 1.)), h1(i + vec3(1., 0., 1.)), f.x), mix(h1(i + vec3(0., 1., 1.)), h1(i + vec3(1., 1., 1.)), f.x), f.y), f.z); }
float fbm3(vec3 p){ float v = 0., a = .5; for (int i = 0; i < 4; i++) { v += a * n3(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= .5; } return v; }
float ridge3(vec3 p){ float v = 0., a = .6; for (int i = 0; i < 5; i++) { float r = 1. - abs(2. * n3(p) - 1.); v += a * r * r * r; p = p * 2.09 + vec3(4.1, 1.3, 7.7); a *= .52; } return v; }
float h2(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
vec3 stars(vec2 fc, float cell, float seed, float dens, float t){
  vec2 g = fc / cell, id = floor(g), f = fract(g);
  float r1 = h2(id + seed), r2 = h2(id + seed + 7.1), r3 = h2(id + seed + 3.3), r4 = h2(id + seed + 9.7);
  if (r4 > dens) return vec3(0.);
  vec2 d = (f - (vec2(r1, r2) * .8 + .1)) * cell; float b = pow(r3, 7.);
  float tw = .75 + .25 * sin(t * (.5 + r1 * 1.5) + r2 * 6.28);
  return mix(vec3(.7, .84, 1.), vec3(1., .93, .86), r1 * r1) * exp(-dot(d, d) / (.3 + 1.5 * b)) * (.06 + 2.3 * b) * tw;
}
// One face of the shell: the point of the sphere seen at this pixel, turned with the scene.
float face(vec2 p, float z){
  vec3 o = M * vec3(p, z);
  vec3 w = o * 1.5 + .45 * vec3(fbm3(o * 1.3 + 11.), fbm3(o * 1.3 + 23.), fbm3(o * 1.3 + 37.));
  float fil = ridge3(w * 2.2);
  float arcs = smoothstep(.36, .62, fbm3(o * 1.1 + 5.));   // the shell is broken into arcs and wisps
  return fil * fil * (.15 + .85 * arcs);
}
void main(){
  vec2 fc = gl_FragCoord.xy, p = (fc - C) / U;
  float r2 = dot(p, p), r = sqrt(r2);
  vec3 col = vec3(.002, .005, .014) + vec3(.004, .012, .04) * fbm3(vec3(p * .7, T * .01));
  if (r < 1.4) {
    float rr = r + .09 * (fbm3(vec3(p * 1.6, 3.)) - .5);          // the edge is torn, not a circle
    float ro = 1.03, ri = .9, q2 = rr * rr;
    float L = 2. * (sqrt(max(ro * ro - q2, 0.)) - sqrt(max(ri * ri - q2, 0.)));   // the light's path through the shell
    float z = sqrt(max(.96 * .96 - r2, 0.));
    float s = face(p, z) + .6 * face(p, -z);
    float e = (pow(L, 1.6) * 2.5 + .045) * pow(s, 1.25) * smoothstep(1.38, 1.0, rr);
    vec3 tint = mix(vec3(.015, .12, .62), vec3(.2, .7, 1.), smoothstep(.04, .3, e));
    tint = mix(tint, vec3(.8, .95, 1.), smoothstep(.45, 1.1, e));
    col += tint * e * (1.1 + .25 * B);
  }
  col += vec3(.01, .04, .14) * exp(-r2 * 1.1) * .45;
  col += stars(fc, 4., 1., .18, T) * .35 + stars(fc, 13., 2., .2, T) * .5 + stars(fc, 61., 3., .55, T);
  col = 1. - exp(-col * 1.45);
  col += (h2(fc + fract(T)) - .5) / 255.;
  gl_FragColor = vec4(col, 1.);
}`;
const LINE_V = `attribute vec3 a; attribute vec3 b; attribute vec4 q; attribute vec2 w;
uniform vec2 R; uniform vec2 C; uniform float U; uniform float K; uniform mat3 N;
varying float vs; varying float vu; varying float vk; varying float vz; varying vec2 vw;
vec3 proj(vec3 P){ vec3 v = N * P; float s = 3.6 / (3.6 - v.z); return vec3(C + v.xy * U * s, v.z); }
void main(){
  vec3 A = proj(a), Bp = proj(b);
  vec2 d = Bp.xy - A.xy; float len = max(length(d), .0001); d /= len;
  vec2 nrm = vec2(-d.y, d.x);
  vec3 P = q.y < .5 ? A : Bp;
  float width = (q.w > .5 ? 2.1 : 1.25) * (1. + .3 * P.z) * K;
  vec2 pos = P.xy + nrm * q.x * width + d * (q.y < .5 ? -.5 : .5) * width;
  gl_Position = vec4(pos / R * 2. - 1., 0., 1.);
  vs = q.x; vu = q.z; vk = q.w; vz = P.z; vw = w;
}`;
const LINE_F = `precision mediump float; uniform float T; uniform float B;
varying float vs; varying float vu; varying float vk; varying float vz; varying vec2 vw;
void main(){
  float across = exp(-vs * vs * 2.6);
  float depth = mix(.12, 1., clamp((vz + 1.) * .5, 0., 1.));
  float run = T * abs(vw.y) + vw.x, head = fract(run) * 1.3 - .15;
  float fires = step(.33, fract(sin(floor(run) * 12.9898 + vw.x * 78.233) * 43758.5453));
  float u = vw.y < 0. ? 1. - vu : vu, behind = head - u;
  float pulse = vk > .5 ? fires * (behind > 0. ? exp(-behind * 26.) : exp(behind * 90.)) * 1.4 : 0.;
  float base = (vk > .5 ? .17 : .11) * (1. + .3 * B);
  vec3 c = mix(vec3(.2, .5, 1.), vec3(.85, .97, 1.), clamp(pulse * .7 + .15, 0., 1.));
  gl_FragColor = vec4(c * across * depth * (base + pulse), 1.);
}`;
const SOMA_V = `attribute vec3 p; attribute vec2 s;
uniform vec2 R; uniform vec2 C; uniform float U; uniform float K; uniform mat3 N; uniform float T;
varying float vz; varying float vf;
void main(){
  vec3 v = N * p; float k = 3.6 / (3.6 - v.z);
  gl_Position = vec4((C + v.xy * U * k) / R * 2. - 1., 0., 1.);
  float f = fract(T * .16 + s.y); vf = exp(-pow(f * 12., 2.)) + exp(-pow((1. - f) * 40., 2.));
  gl_PointSize = s.x * K * (1. + .35 * v.z) * (1. + .6 * vf);
  vz = v.z;
}`;
const SOMA_F = `precision mediump float; uniform float B; varying float vz; varying float vf;
void main(){
  vec2 d = gl_PointCoord - .5; float r2 = dot(d, d) * 4.;
  float g = exp(-r2 * 4.) * .35 + exp(-r2 * 30.) * .9 + exp(-r2 * 160.) * 1.4;
  float depth = mix(.25, 1., clamp((vz + 1.) * .5, 0., 1.));
  gl_FragColor = vec4(mix(vec3(.35, .65, 1.), vec3(.9, .98, 1.), .3 + .5 * vf) * g * depth * (.55 + 1.4 * vf + .2 * B), 1.);
}`;

// ---- the neurons: a seeded, repeatable tree of cells, dendrites and axons ----
function growNeurons() {
  let seed = 20261218;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
    mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const len = (a) => Math.hypot(a[0], a[1], a[2]),
    unit = (a) => mul(a, 1 / (len(a) || 1));
  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const dir = () => {
    const z = rnd() * 2 - 1,
      t = rnd() * 6.2832,
      s = Math.sqrt(1 - z * z);
    return [s * Math.cos(t), s * Math.sin(t), z];
  };
  const somas = [],
    segs = [];
  for (let i = 0; i < 32; i++)
    somas.push({
      p: mul(dir(), rnd() < 0.68 ? 0.74 + rnd() * 0.3 : 0.18 + rnd() * 0.5),
      size: 14 + rnd() * 12,
      ph: rnd(),
    });
  const grow = (p, d, steps, step, depth) => {
    let u = 0;
    for (let i = 0; i < steps; i++) {
      d = unit(add(mul(d, 0.9), mul(dir(), 0.3)));
      const next = add(p, mul(d, step));
      segs.push({ a: p, b: next, ua: u, ub: u + 1 / steps, kind: 0, ph: 0, sp: 0 });
      u += 1 / steps;
      p = next;
      if (depth < 2 && rnd() < 0.2)
        grow(p, unit(add(d, mul(dir(), 0.9))), Math.ceil(steps * 0.6), step * 0.9, depth + 1);
    }
  };
  for (const s of somas)
    for (let j = 0, n = 4 + Math.floor(rnd() * 4); j < n; j++)
      grow(s.p, dir(), 8 + Math.floor(rnd() * 8), 0.016 + rnd() * 0.014, 0);
  const pairs = new Set();
  somas.forEach((s, i) => {
    const near = somas
      .map((o, j) => [len(add(o.p, mul(s.p, -1))), j])
      .filter(([d, j]) => j !== i && d < 1.3)
      .sort((x, y) => x[0] - y[0])
      .slice(0, 3);
    for (const [, j] of near) {
      const key = Math.min(i, j) + ':' + Math.max(i, j);
      if (pairs.has(key)) continue;
      pairs.add(key);
      const A = s.p,
        Bq = somas[j].p,
        ab = add(Bq, mul(A, -1)),
        e1 = unit(cross(ab, dir())),
        e2 = unit(cross(ab, e1));
      const a1 = (rnd() - 0.5) * 0.5 * len(ab),
        a2 = (rnd() - 0.5) * 0.3 * len(ab),
        ph = rnd(),
        sp = (0.32 + rnd() * 0.36) * (rnd() < 0.5 ? -1 : 1),
        n = 26;
      let prev = A;
      for (let k = 1; k <= n; k++) {
        const t = k / n,
          base = add(A, mul(ab, t));
        const off = add(
          mul(e1, a1 * Math.sin(Math.PI * t) + 0.004 * Math.sin(t * 19 + ph * 9)),
          mul(e2, a2 * Math.sin(2 * Math.PI * t)),
        );
        const pt = k === n ? Bq : add(base, off);
        segs.push({ a: prev, b: pt, ua: (k - 1) / n, ub: t, kind: 1, ph, sp });
        prev = pt;
      }
    }
  });
  return { somas, segs };
}

// The opening sky (preview 2): a blue supernova shell turning in 3D with neurons living inside it, drawn by the
// graphics card. at() gives the shell's centre and radius in CSS pixels; alive() stops it once the landing is gone.
// Returns false where WebGL is missing, so the page keeps its picture.
function startSky(canvas, at, alive) {
  let gl;
  try {
    gl = canvas.getContext('webgl', { antialias: false, alpha: false });
  } catch {
    return false;
  }
  if (!gl) return false;
  const program = (vs, fs) => {
    const make = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS))
        throw new Error(gl.getShaderInfoLog(sh) || 'shader');
      return sh;
    };
    const pr = gl.createProgram();
    gl.attachShader(pr, make(gl.VERTEX_SHADER, vs));
    gl.attachShader(pr, make(gl.FRAGMENT_SHADER, fs));
    gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(pr) || 'link');
    const u = {};
    for (let i = 0, n = gl.getProgramParameter(pr, gl.ACTIVE_UNIFORMS); i < n; i++) {
      const name = gl.getActiveUniform(pr, i).name;
      u[name] = gl.getUniformLocation(pr, name);
    }
    return { p: pr, u, at: (name) => gl.getAttribLocation(pr, name) };
  };
  let neb, lines, cells;
  try {
    neb = program('attribute vec2 v;void main(){gl_Position=vec4(v,0.,1.);}', NEB);
    lines = program(LINE_V, LINE_F);
    cells = program(SOMA_V, SOMA_F);
  } catch {
    return false;
  }
  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const { somas, segs } = growNeurons();
  const lineData = new Float32Array(segs.length * 6 * 12);
  let o = 0;
  for (const sg of segs)
    for (const [side, end] of [
      [-1, 0],
      [1, 0],
      [1, 1],
      [-1, 0],
      [1, 1],
      [-1, 1],
    ]) {
      lineData.set([...sg.a, ...sg.b, side, end, end ? sg.ub : sg.ua, sg.kind, sg.ph, sg.sp], o);
      o += 12;
    }
  const lineBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf);
  gl.bufferData(gl.ARRAY_BUFFER, lineData, gl.STATIC_DRAW);
  const somaBuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, somaBuf);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array(somas.flatMap((x) => [...x.p, x.size, x.ph])),
    gl.STATIC_DRAW,
  );
  const colMajor = (m) =>
    new Float32Array([
      m[0][0],
      m[1][0],
      m[2][0],
      m[0][1],
      m[1][1],
      m[2][1],
      m[0][2],
      m[1][2],
      m[2][2],
    ]);
  const mmul = (x, y) =>
    x.map((row) => [0, 1, 2].map((j) => row[0] * y[0][j] + row[1] * y[1][j] + row[2] * y[2][j]));
  const tr = (m) => [0, 1, 2].map((i) => [m[0][i], m[1][i], m[2][i]]);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches,
    born = performance.now() - 30000;
  let last = 0;
  const draw = (now) => {
    const cw = canvas.clientWidth,
      ch = canvas.clientHeight;
    if (!cw || !ch) return;
    const k = Math.min(devicePixelRatio || 1, 1050 / Math.max(cw, ch)),
      W = Math.round(cw * k),
      H = Math.round(ch * k);
    if (canvas.width !== W || canvas.height !== H) {
      canvas.width = W;
      canvas.height = H;
    }
    gl.viewport(0, 0, W, H);
    const t = (now - born) / 1000,
      ph = (t % 5.2) / 5.2;
    const beat = still
      ? 0
      : Math.exp(-(((ph - 0.06) / 0.035) ** 2)) + 0.7 * Math.exp(-(((ph - 0.2) / 0.04) ** 2));
    const ang = t * 0.026,
      tilt = 0.32;
    const N = mmul(
      [
        [1, 0, 0],
        [0, Math.cos(tilt), -Math.sin(tilt)],
        [0, Math.sin(tilt), Math.cos(tilt)],
      ],
      [
        [Math.cos(ang), 0, Math.sin(ang)],
        [0, 1, 0],
        [-Math.sin(ang), 0, Math.cos(ang)],
      ],
    );
    const { x, y, size } = at(),
      C = [x * k, H - y * k],
      U = size * k;
    gl.disable(gl.BLEND);
    gl.useProgram(neb.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    const v = neb.at('v');
    gl.enableVertexAttribArray(v);
    gl.vertexAttribPointer(v, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(neb.u.R, W, H);
    gl.uniform2f(neb.u.C, C[0], C[1]);
    gl.uniform1f(neb.u.U, U);
    gl.uniform1f(neb.u.T, t);
    gl.uniform1f(neb.u.B, beat);
    gl.uniformMatrix3fv(neb.u.M, false, colMajor(tr(N)));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disableVertexAttribArray(v);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    gl.useProgram(lines.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, lineBuf);
    const L = [
      ['a', 3, 0],
      ['b', 3, 12],
      ['q', 4, 24],
      ['w', 2, 40],
    ].map(([n, sz, off]) => {
      const loc = lines.at(n);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, sz, gl.FLOAT, false, 48, off);
      return loc;
    });
    gl.uniform2f(lines.u.R, W, H);
    gl.uniform2f(lines.u.C, C[0], C[1]);
    gl.uniform1f(lines.u.U, U);
    gl.uniform1f(lines.u.K, k);
    gl.uniform1f(lines.u.T, t);
    gl.uniform1f(lines.u.B, beat);
    gl.uniformMatrix3fv(lines.u.N, false, colMajor(N));
    gl.drawArrays(gl.TRIANGLES, 0, segs.length * 6);
    L.forEach((loc) => gl.disableVertexAttribArray(loc));
    gl.useProgram(cells.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, somaBuf);
    const P = cells.at('p'),
      S = cells.at('s');
    gl.enableVertexAttribArray(P);
    gl.enableVertexAttribArray(S);
    gl.vertexAttribPointer(P, 3, gl.FLOAT, false, 20, 0);
    gl.vertexAttribPointer(S, 2, gl.FLOAT, false, 20, 12);
    gl.uniform2f(cells.u.R, W, H);
    gl.uniform2f(cells.u.C, C[0], C[1]);
    gl.uniform1f(cells.u.U, U);
    gl.uniform1f(cells.u.K, k);
    gl.uniform1f(cells.u.T, t);
    gl.uniform1f(cells.u.B, beat);
    gl.uniformMatrix3fv(cells.u.N, false, colMajor(N));
    gl.drawArrays(gl.POINTS, 0, somas.length);
    gl.disableVertexAttribArray(P);
    gl.disableVertexAttribArray(S);
  };
  let running = false;
  const loop = (now) => {
    if (!alive()) {
      running = false;
      return;
    }
    if (now - last > 15) {
      last = now;
      draw(now);
    }
    requestAnimationFrame(loop);
  };
  const wake = () => {
    if (still) draw(performance.now());
    else if (!running) {
      running = true;
      requestAnimationFrame(loop);
    }
  };
  if (still) addEventListener('resize', () => alive() && draw(performance.now()));
  wake();
  return wake;
}

export { startSky };
