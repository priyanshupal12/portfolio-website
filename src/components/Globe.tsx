"use client";

import { useEffect, useRef } from "react";
import { globeDots } from "@/data/globeDots";
import { GLOBE_PLACES } from "@/data/globePlaces";


type Key = keyof typeof GLOBE_PLACES;
const D = Math.PI / 180;

// Land dots, precomputed once: longitude in radians, plus sin and cos of latitude.
const DOT_COUNT = globeDots.length / 2;
const dotLon = new Float32Array(DOT_COUNT);
const sinLat = new Float32Array(DOT_COUNT);
const cosLat = new Float32Array(DOT_COUNT);
for (let i = 0; i < DOT_COUNT; i++) {
  dotLon[i] = globeDots[i * 2] * D;
  sinLat[i] = Math.sin(globeDots[i * 2 + 1] * D);
  cosLat[i] = Math.cos(globeDots[i * 2 + 1] * D);
}
const BUCKETS = 6;

type Props = {
  pins: readonly string[];
  /** Fraction of the canvas the globe's diameter takes (1 = touches the edges). */
  scale?: number;
  /** Vertical position of the globe centre, as a fraction of canvas height. */
  centerY?: number;
  /** Latitude the camera looks at. */
  tilt?: number;
  /** Degrees per second of auto spin. */
  speed?: number;
  /** Draw the hard ink shadow behind the sphere (neo-brutalist look). */
  shadow?: boolean;
  labels?: boolean;
  /** For a horizon crop: where the globe's top edge sits, as a fraction of canvas height. Overrides centerY. */
  top?: number;
  /** "contain" sizes the globe to the shorter side; "width" to the width (for a horizon crop). */
  fit?: "contain" | "width";
  className?: string;
  ariaLabel: string;
};

/**
 * A dotted globe on <canvas>: orthographic projection done by hand, so no map library ships.
 * Spins on its own, can be dragged, pauses off-screen, and holds still for reduced motion.
 */
export function Globe({
  pins,
  scale = 0.86,
  centerY = 0.5,
  tilt = 18,
  speed = 9,
  shadow = true,
  labels = true,
  fit = "contain",
  top,
  className = "",
  ariaLabel,
}: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dark = window.matchMedia("(prefers-color-scheme: dark)");
    let colors = readColors();
    let font = getComputedStyle(document.body).fontFamily;
    const onScheme = () => {
      colors = readColors();
      font = getComputedStyle(document.body).fontFamily;
      draw();
    };
    dark.addEventListener("change", onScheme);

    // Camera: start with Mumbai a little right of centre so Europe and Africa show too.
    let lon0 = 50;
    const lat0 = tilt;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5); // sharp enough for dots, and far less to fill
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    const home = GLOBE_PLACES.home.lonlat;
    const targets = pins.filter((k): k is Key => k in GLOBE_PLACES && k !== "home");

    // Precompute each arc as points along the great circle, lifted off the surface in the middle.
    const arcs = targets.map((k) => greatArc(home, GLOBE_PLACES[k].lonlat));

    function project(lon: number, lat: number, alt = 0) {
      const l = (lon - lon0) * D;
      const p = lat * D;
      const t = lat0 * D;
      const x = Math.cos(p) * Math.sin(l);
      const y = Math.cos(t) * Math.sin(p) - Math.sin(t) * Math.cos(p) * Math.cos(l);
      const z = Math.sin(t) * Math.sin(p) + Math.cos(t) * Math.cos(p) * Math.cos(l);
      const k = 1 + alt;
      const visible = z > 0 || (x * x + y * y) * k * k > 1;
      return { x: x * k, y: y * k, z, visible };
    }

    function draw() {
      if (!ctx || !w) return;
      const r = ((fit === "width" ? w : Math.min(w, h)) * scale) / 2;
      const cx = w / 2;
      const cy = top === undefined ? h * centerY : h * top + r;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      if (shadow) {
        ctx.beginPath();
        ctx.arc(cx + 9, cy + 9, r, 0, Math.PI * 2);
        ctx.fillStyle = colors.ink;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = colors.sphere;
      ctx.fill();

      // Land dots, fading toward the rim for a bit of depth. Dots are grouped into a few
      // opacity buckets so each frame is a handful of fills instead of thousands.
      const dot = Math.min(3.6, Math.max(1.1, r / 140));
      const st = Math.sin(lat0 * D);
      const ct = Math.cos(lat0 * D);
      const buckets: Path2D[] = Array.from({ length: BUCKETS }, () => new Path2D());
      for (let i = 0; i < DOT_COUNT; i++) {
        const l = dotLon[i] - lon0 * D;
        const cl = Math.cos(l);
        const z = st * sinLat[i] + ct * cosLat[i] * cl;
        if (z <= 0) continue;
        const X = cx + cosLat[i] * Math.sin(l) * r;
        const Y = cy - (ct * sinLat[i] - st * cosLat[i] * cl) * r;
        if (Y > h + dot || Y < -dot || X < -dot || X > w + dot) continue;
        const path = buckets[Math.min(BUCKETS - 1, Math.floor(z * BUCKETS))];
        path.moveTo(X + dot, Y);
        path.arc(X, Y, dot, 0, Math.PI * 2);
      }
      ctx.fillStyle = colors.ink;
      buckets.forEach((path, b) => {
        ctx.globalAlpha = 0.12 + ((b + 0.5) / BUCKETS) * 0.42;
        ctx.fill(path);
      });
      ctx.globalAlpha = 1;

      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.lineWidth = 3;
      ctx.strokeStyle = colors.ink;
      ctx.stroke();

      // Arcs from Mumbai, dashed and marching outward.
      const t = performance.now() / 1000;
      ctx.lineWidth = Math.max(1.6, r / 130);
      ctx.strokeStyle = colors.cobalt;
      ctx.setLineDash([7, 6]);
      ctx.lineDashOffset = reduce.matches ? 0 : -t * 18;
      ctx.lineCap = "round";
      for (const arc of arcs) {
        ctx.beginPath();
        let pen = false;
        for (const [lo, la, alt] of arc) {
          const p = project(lo, la, alt);
          const X = cx + p.x * r;
          const Y = cy - p.y * r;
          if (!p.visible) {
            pen = false;
            continue;
          }
          if (pen) ctx.lineTo(X, Y);
          else ctx.moveTo(X, Y);
          pen = true;
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Pins and their sticker labels.
      const pinR = Math.max(5, r / 34);
      const drawn: { x: number; y: number; label: string; z: number; home?: boolean }[] = [];
      for (const k of targets) {
        const [lo, la] = GLOBE_PLACES[k].lonlat;
        const p = project(lo, la);
        if (p.z <= 0.05) continue;
        const X = cx + p.x * r;
        const Y = cy - p.y * r;
        if (!reduce.matches) {
          const ping = (t * 0.8 + targets.indexOf(k) * 0.17) % 1;
          ctx.globalAlpha = (1 - ping) * 0.45 * p.z;
          ctx.beginPath();
          ctx.arc(X, Y, pinR * (1 + ping * 1.8), 0, Math.PI * 2);
          ctx.fillStyle = colors.cobalt;
          ctx.fill();
          ctx.globalAlpha = 1;
        }
        ctx.beginPath();
        ctx.arc(X, Y, pinR, 0, Math.PI * 2);
        ctx.fillStyle = colors.cobalt;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = colors.ink;
        ctx.stroke();
        drawn.push({ x: X, y: Y, label: GLOBE_PLACES[k].label, z: p.z });
      }
      const hp = project(home[0], home[1]);
      if (hp.z > 0.05) {
        const X = cx + hp.x * r;
        const Y = cy - hp.y * r;
        ctx.beginPath();
        ctx.arc(X, Y, pinR * 1.2, 0, Math.PI * 2);
        ctx.fillStyle = colors.peach;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = colors.ink;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(X, Y, pinR * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = colors.ink;
        ctx.fill();
        drawn.push({ x: X, y: Y, label: "Built here: Mumbai", z: hp.z, home: true });
      }

      if (labels) {
        const size = Math.max(11, Math.min(14, r / 18));
        ctx.font = `800 ${size}px ${font}`;
        ctx.textBaseline = "middle";
        for (const d of drawn.sort((a, b) => a.z - b.z)) {
          if (d.z < 0.3) continue;
          ctx.globalAlpha = Math.min(1, (d.z - 0.3) * 7);
          const tw = ctx.measureText(d.label).width;
          const pw = tw + size * 1.4;
          const ph = size * 1.9;
          const lx = d.x - pw / 2;
          const ly = d.y + pinR + 6;
          pill(ctx, lx + 3, ly + 3, pw, ph, colors.ink, colors.ink);
          pill(ctx, lx, ly, pw, ph, d.home ? colors.ink : colors.card, colors.ink);
          ctx.fillStyle = d.home ? colors.paper : colors.ink;
          ctx.fillText(d.label, lx + size * 0.7, ly + ph / 2 + 0.5);
        }
        ctx.globalAlpha = 1;
      }
    }

    // Spin loop: only while visible and motion is allowed.
    let raf = 0;
    let last = 0;
    let onScreen = true;
    let dragging = false;
    const loop = (now: number) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      if (!dragging) lon0 -= speed * dt;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (raf || reduce.matches || !onScreen) return;
      last = 0;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const onReduce = () => (reduce.matches ? (stop(), draw()) : start());
    reduce.addEventListener("change", onReduce);

    // Drag to spin.
    let px = 0;
    const down = (e: PointerEvent) => {
      dragging = true;
      px = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!dragging) return;
      lon0 -= (e.clientX - px) * 0.35;
      px = e.clientX;
      if (!raf) draw();
    };
    const up = () => (dragging = false);
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);

    resize();
    start();
    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      dark.removeEventListener("change", onScheme);
      reduce.removeEventListener("change", onReduce);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [pins, scale, centerY, tilt, speed, shadow, labels, fit, top]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={ariaLabel}
      className={`block cursor-grab touch-pan-y active:cursor-grabbing ${className}`}
    />
  );
}

function readColors() {
  const s = getComputedStyle(document.documentElement);
  const v = (n: string) => s.getPropertyValue(n).trim();
  return {
    ink: v("--ink"),
    paper: v("--paper"),
    card: v("--card") || v("--paper"),
    cobalt: v("--cobalt"),
    peach: v("--peach"),
    sphere: v("--sky"),
  };
}

function pill(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, fill: string, stroke: string) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, h / 2);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = stroke;
  ctx.stroke();
}

/** Points along the great circle from a to b, as [lon, lat, altitude], arching up in the middle. */
function greatArc(a: readonly number[], b: readonly number[], steps = 64) {
  const va = vec(a);
  const vb = vec(b);
  const dot = Math.min(1, Math.max(-1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const ang = Math.acos(dot);
  const lift = 0.03 + ang * 0.05;
  const out: [number, number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const s1 = Math.sin((1 - t) * ang) / Math.sin(ang);
    const s2 = Math.sin(t * ang) / Math.sin(ang);
    const x = va[0] * s1 + vb[0] * s2;
    const y = va[1] * s1 + vb[1] * s2;
    const z = va[2] * s1 + vb[2] * s2;
    out.push([Math.atan2(y, x) / D, Math.asin(z) / D, Math.sin(Math.PI * t) * lift]);
  }
  return out;
}

function vec([lon, lat]: readonly number[]) {
  return [Math.cos(lat * D) * Math.cos(lon * D), Math.cos(lat * D) * Math.sin(lon * D), Math.sin(lat * D)];
}
