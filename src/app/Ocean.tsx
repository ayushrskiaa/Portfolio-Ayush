"use client";
import { diveScene } from "./Deep";
import { useEffect, useRef } from "react";

const { sin, cos, PI, pow } = Math;
const tau = PI * 2;
const rand = (n: number) => ((sin(n * 321.42 + 72) * 3214.21) % 1) * 0.5 + 0.5;
type Brush = CanvasRenderingContext2D;
function halo(c: Brush, x: number, y: number, r: number, color: string) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color);
  g.addColorStop(1, "transparent");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
function line(c: Brush, color: string, width: number) {
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}

// The bell is a ribbed surface of revolution, viewed slightly from below.
function jelly(
  c: Brush,
  x: number,
  y: number,
  size: number,
  tilt: number,
  t: number,
  detail: boolean,
  flavor: number,
) {
  c.save();
  c.translate(x, y);
  c.rotate(tilt);
  c.scale(size / 200, size / 200);
  const beat = sin(t * 1.85),
    squash = 1 + 0.065 * beat;
  const [a, b, d] = [
    ["69edff", "9862ff", "ff90d2"],
    ["ffbf66", "ff446c", "ffeed4"],
    ["88ffda", "1aa4ff", "9affef"],
  ][flavor];
  const glow = (x: number, y: number, r: number, col: string) =>
    halo(c, x, y, r, "#" + col);
  glow(0, -40, 361, b + "33");
  glow(0, -85, 245, a + "22");
  const n = detail ? 160 : 46;
  function rim(u: number, v: number) {
    const l = sin(v * PI * 0.54),
      folds = sin(16 * u + t * 0.65);
    const rad =
      200 * l * squash * (1 + 0.033 * folds * l + 0.009 * cos(32 * u)) +
      6 * sin(4 * u + t) * l;
    const h =
      -(155 - 11 * beat) * pow(Math.max(0, cos(v * PI * 0.5)), 0.86) +
      pow(v, 7) * (8 * folds + 5 * sin(7 * u + t));
    c.lineTo(rad * cos(u), h + rad * 0.23 * sin(u));
  }
  // Refracted light on the underside
  for (let j = 0; j < 9; j++) {
    c.beginPath();
    for (let i = 0; i <= n; i++) rim((i * tau) / n, 1 - j * 0.009);
    line(c, "#" + (j === 0 ? a : b) + (j === 0 ? "aa" : "44"), 1.6);
  }
  // Long sensory filaments and folded inner arms, travelling waves lag behind the pulse.
  const strands = detail ? 78 : 17;
  for (let k = 0; k < strands; k++) {
    const u = k * 2.4,
      inner = k < strands * 0.34,
      len = inner ? 265 + rand(k) * 195 : 310 + rand(k) * 440;
    const start = inner ? cos(u) * 68 : cos(u) * 181 * squash;
    const color = k % 4 === 0 ? d : k % 3 === 0 ? a : b;
    const path = c.createLinearGradient(0, -30, 0, len);
    path.addColorStop(0, "#" + color + "88");
    path.addColorStop(0.46, "#" + color + (inner ? "87" : "5d"));
    path.addColorStop(1, "#" + color + "00");
    const steps = detail ? 105 : 26;
    c.beginPath();
    for (let j = 0; j <= steps; j++) {
      const v = j / steps,
        h = v * len,
        w = t * 1.36 - h * 0.017;
      const drift =
        sin(w + u) * v * 55 +
        42 * sin(t * 0.65 - h * 0.012) * Math.min(1, 5 * v) +
        v * v * 72 * sin(u + 1);
      const xx =
        start * (0.58 + 0.42 * cos(5 * v)) +
        drift +
        9 * sin(u + w * 2) * sin(v * PI) +
        v * 58;
      const yy = h + sin(u) * 35 - 25;
      c.lineTo(xx, yy);
      if (k % 5 === 0 && detail && j % 3 === 0) {
        c.fillStyle = "#" + a + "75";
        c.fillRect(xx, yy, 1.5, 1.5);
      }
    }
    c.strokeStyle = path;
    c.lineWidth = inner ? 1.9 : 0.87;
    c.stroke();
  }
  if (detail)
    for (let k = 0; k < 5; k++) {
      const side = k - 2;
      const col = k % 2 ? a : d;
      for (let j = 0; j < 210; j++) {
        const v = j / 210,
          h = v * 405,
          w = h * 0.031 - t * 1.9 + k * 2.2;
        const xx =
          side * 32 * (1 - v * 0.54) +
          sin(w) * 21 +
          34 * sin(h * 0.019 - t + side) +
          56 * v;
        const yy = h - 38 + 10 * cos(w);
        c.beginPath();
        for (let m = -8; m <= 8; m++) {
          const f = m / 8,
            rad = (1 - v) * 29 * (1 + 0.45 * sin(3 * w + f * 2));
          c.lineTo(
            xx + rad * f + 5 * sin(f * 4 + w * 5),
            yy + rad * f * cos(w) + 8 * sin(w * 2 + f * 3),
          );
        }
        line(
          c,
          "#" +
            col +
            Math.floor(12 + 37 * (1 - v))
              .toString(16)
              .padStart(2, "0"),
          0.92,
        );
      }
    }
  c.save();
  c.beginPath();
  for (let i = 0; i <= n; i++) rim((PI * i) / n, 1);
  for (let i = 0; i <= 32; i++) rim(PI, 1 - i / 32);
  for (let i = 0; i <= 32; i++) rim(0, i / 32);
  c.closePath();
  const grad = c.createLinearGradient(0, -165, 0, 40);
  grad.addColorStop(0, "#" + a + "aa");
  grad.addColorStop(0.28, "#" + b + "44");
  grad.addColorStop(0.78, "#" + b + "13");
  grad.addColorStop(1, "#" + d + "66");
  c.fillStyle = grad;
  c.fill();
  c.clip();
  glow(-86, -119, 128, a + "88");
  glow(55, -55, 140, b + "56");
  glow(0, -17, 84, d + "77");
  for (let i = 0; i < n * 2; i++) {
    const u = (i * PI) / (n * 2);
    c.beginPath();
    for (let j = 0; j <= 32; j++)
      rim(u + 0.013 * sin(j * 0.52 + u * 13 + t), j / 32);
    line(
      c,
      "#" + (i % 4 === 0 ? a : b) + (i % 20 === 0 ? "9e" : "25"),
      i % 20 === 0 ? 1.65 : 0.65,
    );
  }
  if (detail)
    for (let i = 0; i < 2400; i++) {
      const u = rand(i) * tau,
        r = rand(i + 7),
        s = rand(i + 15) ** 5 * 2 + 0.42;
      c.fillStyle = "#" + (i % 2 ? a : d) + (i % 7 === 0 ? "db" : "6a");
      c.fillRect(
        206 * r * cos(u),
        -153 + 170 * r * r + 40 * sin(u) * r + 8 * sin(14 * u + t),
        s,
        s,
      );
    }
  c.restore();
  for (let j = 0; j < 13; j++) {
    c.beginPath();
    for (let i = 0; i <= n; i++) rim((PI * i) / n, 1 - j * 0.004);
    line(c, "#" + (j < 3 ? a : d) + (j === 0 ? "ff" : "46"), j === 0 ? 2 : 1);
  }
  for (const side of [0, PI]) {
    c.beginPath();
    for (let i = 0; i <= 48; i++) rim(side, i / 48);
    line(c, "#" + a + "de", 1.8);
  }
  c.restore();
}

export default function Ocean({
  mode,
  paused,
}: {
  mode: number;
  paused: boolean;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const values = useRef({ mode, paused });
  useEffect(() => {
    values.current = { mode, paused };
  }, [mode, paused]);
  useEffect(() => {
    const canvas = ref.current!,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const c = ctx;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const anchors = ["ray", "shell", "lantern", "contact"].map((id) =>
      document.getElementById(id)!,
    );
    const gauge = document.querySelector<HTMLElement>(".gauge")!;
    const readout = gauge.querySelector("span")!;
    const chapters = ["top", "experience", "work", "about", "contact"].map(
      (id) => document.getElementById(id)!,
    );
    const hero = document.getElementById("top")!;
    let width = 0,
      height = 0,
      heroH = 0,
      phone = false,
      actionY = 0;
    let tx = 0,
      ty = 0,
      dx = 0,
      dy = 0,
      frame = 0,
      t = 0,
      last = 0,
      oldMode = 0,
      flash = 0,
      dirty = true,
      oldScroll = -1;
    const waves: { x: number; y: number; age: number }[] = [];
    const sparks: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      life: number;
    }[] = [];
    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      heroH = hero.offsetHeight;
      actionY =
        hero.querySelector(".actions")!.getBoundingClientRect().bottom +
        scrollY;
      phone = matchMedia("(max-width:740px),(max-aspect-ratio:1/1)").matches;
      const scale = Math.min(
        devicePixelRatio,
        1.6,
        Math.sqrt(3200000 / (width * height)),
      );
      canvas.width = width * scale;
      canvas.height = height * scale;
      c.setTransform(scale, 0, 0, scale, 0, 0);
      dirty = true;
    }
    function point(e: PointerEvent) {
      tx = e.clientX / width - 0.5;
      ty = e.clientY / height - 0.5;
      if (reduce.matches || values.current.paused) return;
      const burst = e.type === "pointerdown";
      if (burst) {
        waves.push({ x: e.clientX, y: e.clientY, age: 0 });
        if (waves.length > 5) waves.shift();
      }
      for (let i = 0; i < (burst ? 55 : 2) && sparks.length < 180; i++) {
        const v = Math.random() * (burst ? 170 : 40),
          u = Math.random() * tau;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: cos(u) * v,
          vy: sin(u) * v - 16,
          life: 1,
        });
      }
    }
    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      const { mode, paused } = values.current;
      const still = paused || reduce.matches;
      const scroll = Math.max(0, scrollY);
      if (scroll !== oldScroll || dirty) {
        const stops = chapters.map((node) => node.offsetTop);
        stops[4] = Math.min(
          stops[4],
          document.documentElement.scrollHeight - innerHeight,
        );
        const levels = [0, 200, 1000, 4000, 6000];
        let meters = 0;
        for (let i = 1; i < 5; i++)
          meters +=
            (levels[i] - levels[i - 1]) *
            Math.max(
              0,
              Math.min(
                1,
                (scroll - stops[i - 1]) / Math.max(1, stops[i] - stops[i - 1]),
              ),
            );
        readout.textContent = Math.round(meters) + " m";
        gauge.style.setProperty("--depth", meters / 60 + "%");
        gauge.hidden = scroll < heroH * 0.66;
      }
      if (mode !== oldMode) {
        oldMode = mode;
        flash = still ? 0 : 1;
        dirty = true;
      }
      if (still && !dirty && oldScroll === scroll) {
        last = now;
        return;
      }
      if (now - last < 30 && !dirty && scroll === oldScroll) return;
      oldScroll = scroll;
      dirty = false;
      if (still) {
        sparks.length = 0;
        waves.length = 0;
      }
      const dt = still ? 0 : Math.min(0.065, (now - last) / 1000);
      last = now;
      t += dt;
      flash = Math.max(0, flash - dt * 1.2);
      dx += (tx - dx) * dt * 3;
      dy += (ty - dy) * dt * 3;
      const depth = Math.min(1, scroll / heroH),
        s = still ? 0 : scroll;
      c.globalCompositeOperation = "source-over";
      c.fillStyle = "#040915";
      c.fillRect(0, 0, width, height);
      c.globalCompositeOperation = "lighter";
      const x = width * (phone ? 0.585 : 0.742),
        y = phone ? actionY + (heroH - actionY) * 0.375 : heroH * 0.423;
      const radius = phone
        ? Math.min(width * 0.296, (heroH - actionY) * 0.295)
        : Math.min(width * 0.163, heroH * 0.25);
      const cx = x + radius * (dx * 0.27 + 0.058 * sin(0.8 * t)),
        cy = y + radius * (dy * 0.26 + 0.055 * cos(t)) - scroll * 0.62;
      c.globalAlpha = 1 - depth * 0.95;
      halo(
        c,
        width * 0.79,
        0,
        width * 0.69,
        ["#0c41689a", "#63244b99", "#075b6188"][mode],
      );
      halo(
        c,
        cx,
        cy,
        radius * 2.1,
        ["#193ebf45", "#cb43203d", "#0488b944"][mode],
      );
      // Shafts of light converge above the surface
      c.globalAlpha = 0.7 - depth * 0.52;
      for (let i = 0; i < 26; i++) {
        const a = width * (0.57 + 0.58 * rand(i)),
          w = width * (0.005 + 0.08 * rand(i + 1));
        const g = c.createLinearGradient(0, 0, 0, height * 0.94);
        g.addColorStop(0, "#64d6ff0c");
        g.addColorStop(1, "#3055ff00");
        c.fillStyle = g;
        c.beginPath();
        c.moveTo(a, 0);
        c.lineTo(a + w, 0);
        c.lineTo(a - height * 0.54 + w * 2 + sin(t * 0.28 + i) * 33, height);
        c.lineTo(a - height * 0.54, height);
        c.fill();
      }
      c.globalAlpha = 1;
      for (let i = 0; i < (phone ? 320 : 730); i++) {
        const z = rand(i + 42),
          u =
            (width * rand(i + 4) +
              sin(i + t * 0.34) * 16 +
              dx * 30 * z +
              width) %
            width;
        const v =
          (((height * rand(i + 399) - s * (0.12 + z * 0.66) - t * 12 * z) %
            height) +
            height) %
          height;
        const r = 0.25 + z ** 4 * 1.4;
        c.globalAlpha = (0.33 + 0.24 * sin(i + t)) * z;
        c.fillStyle = "#91eaff";
        c.beginPath();
        c.arc(u, v, r, 0, tau);
        c.fill();
        if (i % 13 === 0) halo(c, u, v, r * 6, "#439cff88");
      }
      c.globalAlpha = 1;
      if (depth < 1 && cy > -radius * 4) {
        c.globalAlpha = 0.35 * (1 - depth);
        jelly(
          c,
          width * 0.985,
          cy + radius * 1.25,
          radius * 0.245,
          -0.34,
          t * 0.82,
          false,
          mode,
        );
        if (!phone)
          jelly(
            c,
            width * 0.515,
            cy - radius * 0.76,
            radius * 0.17,
            0.21,
            t * 0.75,
            false,
            mode,
          );
        c.globalAlpha = 1 - depth;
        jelly(
          c,
          cx,
          cy,
          radius * (1 + depth * 0.55),
          0.36 + sin(t * 0.46) * 0.09 + dx * 0.33 + depth * 0.65,
          t,
          true,
          mode,
        );
        if (flash) halo(c, cx, cy, radius * 2 * flash, "#9bcfff88");
      }
      c.globalAlpha = 1;
      if (scroll > 0) {
        c.save();
        c.globalCompositeOperation = "source-over";
        diveScene(c, anchors, width, height, t, dx, still);
        c.restore();
      }
      for (let k = waves.length - 1; k >= 0; k--) {
        const wave = waves[k];
        wave.age += dt * 0.8;
        if (wave.age > 1) {
          waves.splice(k, 1);
          continue;
        }
        for (let j = 0; j < 7; j++) {
          c.globalAlpha = (1 - wave.age) ** 2 * 0.67;
          c.beginPath();
          for (let i = 0; i <= 130; i++) {
            const u = (tau * i) / 130,
              r =
                (180 + 7 * j) * Math.sqrt(wave.age) +
                sin(9 * u + t * 6 + j * 0.34) * 3 +
                cos(5 * u + t * 4) * 6;
            c.lineTo(wave.x + r * cos(u), wave.y + r * sin(u));
          }
          line(c, j % 2 ? "#75dfff" : "#ae91ff", 1);
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life -= dt * 0.85;
        if (p.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.965;
        p.vy -= dt * 18;
        c.globalAlpha = p.life;
        halo(c, p.x, p.y, 6 * p.life, "#45aaff99");
        c.fillStyle = "#c4faff";
        c.fillRect(p.x, p.y, 1.8, 1.8);
      }
      c.globalAlpha = 1;
    }
    const observer = new ResizeObserver(resize);
    observer.observe(hero);
    observer.observe(document.querySelector("main")!);
    observer.observe(canvas);
    resize();
    frame = requestAnimationFrame(draw);
    window.addEventListener("pointermove", point);
    window.addEventListener("pointerdown", point);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", point);
      window.removeEventListener("pointerdown", point);
    };
  }, []);
  return (
    <>
      <canvas className="ocean" aria-hidden ref={ref} />
      <div className="gauge" aria-hidden hidden>
        <span /> <i />
      </div>
    </>
  );
}
