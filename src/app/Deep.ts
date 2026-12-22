type C = CanvasRenderingContext2D;
const { cos, sin, PI, abs, pow } = Math;
const tau = PI * 2;
const noise = (i: number) => 0.5 + 0.5 * sin(i * 237.12 + sin(i) * 987);
function stroke(c: C, col: string, w = 1) {
  c.lineWidth = w;
  c.strokeStyle = col;
  c.stroke();
}
function dot(c: C, x: number, y: number, r: number, color: string) {
  c.fillStyle = color;
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fill();
}
function glow(c: C, x: number, y: number, r: number, color: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "transparent");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, 2 * r, 2 * r);
}
function fish(
  c: C,
  x: number,
  y: number,
  size: number,
  angle: number,
  t: number,
) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);
  c.scale(size, size);
  c.beginPath();
  c.moveTo(1, 0);
  c.quadraticCurveTo(0.22, -0.52, -0.68, 0);
  c.quadraticCurveTo(0.25, 0.46, 1, 0);
  const tail = -1.18 + 0.15 * sin(t * 7);
  c.lineTo(-0.64, 0);
  c.lineTo(tail, -0.34);
  c.lineTo(tail, 0.34);
  c.lineTo(-0.64, 0);
  c.fillStyle = "#72e7f883";
  c.fill();
  c.restore();
}
// Each wing cross-section follows a delayed travelling wave from the spine.
function manta(c: C, t: number, p: number) {
  c.rotate(0.45 + 0.24 * sin(t * 0.55) + p * 0.38);
  glow(c, 0, 0, 250, "#127d9d66");
  c.beginPath();
  c.moveTo(0, 32);
  c.bezierCurveTo(-12, 120, 80 * sin(t), 145, -27 + 50 * sin(t - 0.7), 240);
  stroke(c, "#91ffffad", 1.5);
  for (const side of [-1, 1]) {
    function wing(u: number, v: number) {
      const phase = t * 1.8 - 3 * u + v * (1 - u);
      const lift = sin(phase) * pow(u, 1.65);
      const x = side * (u * 195 - abs(lift) * 33);
      const lead = -72 + 125 * pow(u, 0.8) - 23 * sin(PI * u);
      const y = lead + (1 - u) * v * (135 - 32 * sin(PI * u * 2)) + lift * 66;
      return [x, y] as const;
    }
    for (let i = 0; i <= 62; i++) {
      c.beginPath();
      for (let j = 0; j <= 64; j++) c.lineTo(...wing(j / 64, i / 62));
      stroke(
        c,
        i === 0 || i === 62 ? "#91fff7" : "#29d8ed38",
        i === 0 ? 2.4 : 1,
      );
    }
    for (let i = 1; i <= 45; i++) {
      c.beginPath();
      for (let j = 0; j <= 30; j++) c.lineTo(...wing(i / 45, j / 30));
      stroke(c, "#7294ff58", 0.85);
    }
    for (let j = 0; j < 260; j++) {
      const u = noise(j + 2) * 0.92,
        v = noise(j * 4) * 0.94;
      dot(c, ...wing(u, v), 0.45 + noise(j + 14) * 1.25, "#84f8ff99");
    }
    for (let j = 0; j < 13; j++) {
      c.beginPath();
      c.moveTo(side * (31 - j), -46);
      c.quadraticCurveTo(side * (25 - j), -82, side * 32, -92);
      stroke(c, "#6cfafa65");
    }
    dot(c, side * 30, -55, 3, "#efffff");
    glow(c, side * 30, -55, 20, "#39ffffce");
  }
  glow(c, 0, -32, 68, "#65ccff77");
}
function shell(c: C, t: number, p: number) {
  c.rotate(-0.4 + p * 0.95 + 0.1 * sin(t));
  glow(c, 0, 0, 235, "#7a42ec66");
  // Chambers on a logarithmic spiral
  for (let i = 0; i < 490; i++) {
    const u = i / 490,
      a = 14 * u,
      r = 152 * Math.exp((u - 1) * 3.7);
    c.beginPath();
    for (let j = 0; j <= 24; j++) {
      const v = j / 24,
        b = a + 0.24 * sin(v * PI),
        d = r * (1 - 0.81 * v);
      c.lineTo(d * cos(b), d * sin(b));
    }
    stroke(
      c,
      i % 13 === 0 ? "#ffd4ffce" : "#9769ff3b",
      i % 13 === 0 ? 1.6 : 0.9,
    );
    dot(c, r * cos(a), r * sin(a), 1.6, "#eddaff");
    if (i % 13 === 0) glow(c, r * cos(a), r * sin(a), 12, "#a693ffbd");
  }
  for (let i = 0; i < 38; i++) {
    c.beginPath();
    for (let j = 0; j <= 72; j++) {
      const v = j / 72;
      c.lineTo(
        25 - v * (110 + noise(i) * 115),
        60 +
          noise(i) * 80 +
          sin(6 * v - t * 1.7 + i * 0.45) * v * 32 -
          80 * v * v,
      );
    }
    stroke(c, "#ed94ff6c", 0.9);
  }
  glow(c, 12, 101, 61, "#fe93ff99");
  for (let j = 0; j < 40; j++) {
    const a = t * 0.5 + j * 2.4,
      r = 172 + noise(j) * 58;
    fish(c, r * cos(a), r * sin(a), 3 + noise(j) * 5, a + PI / 2, t + j);
  }
}
function lantern(c: C, t: number) {
  c.rotate(-0.14 + 0.11 * sin(t));
  glow(c, 0, 0, 200, "#1946a866");
  for (let j = 0; j <= 65; j++) {
    const v = j / 65;
    c.beginPath();
    for (let i = 0; i <= 90; i++) {
      const u = i / 90,
        tail = Math.max(0, (u - 0.75) * 4),
        h = sin(PI * u) * 90 * (1 - u * 0.6) + pow(tail, 3) * 45;
      c.lineTo(
        93 - u * 283 + 12 * tail * sin(t * 3),
        h * (2 * v - 1) + u * u * 18 * sin(6 * u - t * 2) - 19 * sin(PI * u),
      );
    }
    stroke(c, j % 9 === 0 ? "#85b7ff99" : "#686fff50", 1);
  }
  for (let i = 0; i < 200; i++) {
    const a = noise(i) * tau,
      r = noise(5 * i);
    dot(
      c,
      -15 + 88 * r * cos(a),
      -13 + 51 * r * sin(a),
      noise(i) * 2,
      "#918affbc",
    );
  }
  dot(c, 37, -32, 13, "#68f8ff");
  dot(c, 41, -34, 8, "#051422");
  const lx = 148 + 12 * sin(t * 1.6),
    ly = -54 + 18 * cos(t);
  c.beginPath();
  c.moveTo(-14, -75);
  c.bezierCurveTo(39, -171, 126, -143, lx, ly);
  stroke(c, "#90dfff", 2);
  glow(c, lx, ly, 79, "#42fff9bf");
  glow(c, lx, ly, 25, "#59ffff");
  dot(c, lx, ly, 9, "white");
  for (let i = 0; i < 10; i++)
    fish(
      c,
      lx + 17 + sin(t + i) * 28,
      ly + 37 + noise(i) * 41,
      4,
      4 + t * 0.2,
      i + t,
    );
}
function coral(c: C, t: number, w: number, h: number) {
  const scale = Math.min(w * 0.26, h * 0.34, 250);
  function branch(
    x: number,
    y: number,
    a: number,
    len: number,
    n: number,
    key: number,
  ) {
    const b = a + sin(t * 0.8 + key) * 0.073,
      xx = x + len * sin(b),
      yy = y - len * cos(b);
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(
      x + len * 0.55 * sin(a + 0.22),
      y - len * 0.55 * cos(a + 0.22),
      xx,
      yy,
    );
    stroke(c, n > 2 ? "#8447c2a0" : "#ff76c499", n * 0.85 + 0.5);
    if (n === 0) {
      dot(c, xx, yy, 1.6, "#ffb995");
      if (key % 4 === 0)
        glow(
          c,
          xx,
          yy,
          Math.min(1, w / 810) * (11 + 5 * sin(key + t)),
          "#ff458297",
        );
      return;
    }
    branch(xx, yy, b - 0.17 - 0.54 * noise(key), len * 0.76, n - 1, key * 2);
    branch(
      xx,
      yy,
      b + 0.18 + 0.48 * noise(key + 41),
      len * 0.81,
      n - 1,
      key * 2 + 1,
    );
  }
  for (let i = 0; i < 11; i++) {
    const x = (i * w) / 10,
      size =
        scale *
        (0.28 + 0.8 * pow(abs(i - 5) / 5, 3)) *
        (0.68 + 0.46 * noise(i));
    glow(c, x, h, size * 1.7, "#7235ac55");
    branch(x, h + 3, sin(i) * 0.28, size * 0.3, 6, 37 + i);
  }
}
export function diveScene(
  c: C,
  anchors: HTMLElement[],
  width: number,
  height: number,
  t: number,
  offset: number,
  still: boolean,
) {
  const [ray, spiral, light, bed] = anchors.map((el) =>
    el.getBoundingClientRect(),
  );
  const zones = [ray, spiral, light];
  c.save();
  c.globalCompositeOperation = "lighter";
  const phase = Math.min(1, Math.max(0, 1 - spiral.top / height)),
    abyss = Math.min(1, Math.max(0, 1 - light.top / height));
  c.globalAlpha =
    (1 - phase) * Math.min(1, Math.max(0, (height - ray.top) / height));
  glow(c, 0, height * 0.6, width * 0.78 + 120, "#007f9524");
  // A ribbon of light follows the outer currents between the larger creatures.
  const flow = still ? 0 : spiral.bottom * 0.0018;
  for (const side of [0, 1]) {
    const amplitude = Math.min(64, width * 0.052);
    const ink = phase > 0.5 ? "#a785ff" : "#40ede2";
    c.globalAlpha =
      Math.min(1, Math.max(0, (height - ray.top) / height)) * (1 - abyss);
    if (!c.globalAlpha) continue;
    function edge(u: number, k: number) {
      const bend = sin(u * 6 + t * 0.35 + side * PI + flow);
      const x =
        amplitude *
        (0.34 +
          bend * 0.56 +
          sin(k * 0.17 + u * 9 + t * 0.55) * 0.35 +
          k * 0.022);
      return side ? width - x : x;
    }
    for (let k = 0; k < 20; k++) {
      c.beginPath();
      for (let j = 0; j <= 70; j++)
        c.lineTo(edge(j / 70, k), (height * j) / 70);
      stroke(c, ink + "19", 0.8);
    }
    for (let j = 0; j < 34; j++) {
      const u = (((noise(9 * j) * 2 - t * 0.038 - flow * 0.12) % 1) + 1) % 1;
      const x = edge(u, j % 20);
      dot(c, x, u * height, 0.6 + noise(j) * 1.3, ink + "aa");
      if (j % 5 === 0) glow(c, x, u * height, 12, ink + "66");
    }
  }
  c.globalAlpha = phase;
  glow(c, 0, height * 0.6, width * 0.78 + 120, "#472b891a");
  if (phase) {
    c.globalAlpha = phase;
    glow(c, width, height * 0.47, width * 0.64 + 200, "#6729ab40");
  }
  if (abyss) {
    c.globalAlpha = abyss;
    glow(c, 0, height * 0.4, width * 0.64 + 180, "#164aa643");
  }
  c.globalAlpha = 1;
  zones.forEach((rect, i) => {
    if (rect.bottom < -150 || rect.top > height + 150) return;
    const p = still
      ? 0
      : (rect.top + rect.height * 0.5 - height * 0.5) / height;
    const scale = Math.min(
      rect.width / 440,
      rect.height / (i === 1 ? 392 : 330),
    );
    c.save();
    c.translate(
      rect.left + rect.width * 0.5 + offset * 19,
      rect.top + rect.height * 0.5 + scale * (9 * sin(t + i) + p * 48),
    );
    c.scale(scale, scale);
    if (i === 0) {
      for (let j = 0; j < 44; j++) {
        const x = ((t * 26 + j * 137 + noise(j + 12) * 72 + 3000) % 550) - 275;
        fish(
          c,
          x,
          93 + noise(j) * 76 + 32 * sin(x * 0.016 + t) - x * 0.22,
          3 + noise(j) * 7,
          -0.2 + 0.25 * cos(x * 0.016 + t),
          t + j,
        );
      }
      manta(c, t, p);
    } else if (i === 1) shell(c, t, p);
    else lantern(c, t);
    c.restore();
  });
  if (bed.top < height) coral(c, t, width, bed.bottom);
  c.restore();
}
