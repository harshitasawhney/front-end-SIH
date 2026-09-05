import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

const radiusFromPercent = (w, h, pct) =>
  (Math.min(w, h) / 2) * (Math.max(0, Math.min(100, pct)) / 100);

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const BLUR = 20;
const TINT = 0.16;
const STROKE_BRIGHTNESS = 140;
const LIGHT_FADE = 0.6;
const AIM_BLEND = 0.18;

const LIGHT_FALLOFF = [
  [0, 1],
  [0.08, 0.95],
  [0.18, 0.85],
  [0.3, 0.7],
  [0.42, 0.54],
  [0.55, 0.38],
  [0.68, 0.24],
  [0.8, 0.13],
  [0.9, 0.06],
  [0.96, 0.02],
  [1, 0],
];

const lightRadius = (w, h, pct) =>
  Math.max(w, h) * (Math.max(0, Math.min(100, pct)) / 100);

function parseColor(input) {
  if (!input) return { r: 255, g: 255, b: 255, a: 1 };
  let c = String(input).trim();
  if (c[0] === "#") {
    let h = c.slice(1);
    if (h.length === 3 || h.length === 4)
      h = h.split("").map((ch) => ch + ch).join("");
    if (h.length !== 6 && h.length !== 8) return { r: 255, g: 255, b: 255, a: 1 };
    const n = parseInt(h, 16);
    return h.length === 6
      ? { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: 1 }
      : { r: (n >>> 24) & 255, g: (n >>> 16) & 255, b: (n >>> 8) & 255, a: (n & 255) / 255 };
  }
  return { r: 255, g: 255, b: 255, a: 1 };
}

const rgba = (c, a) =>
  `rgba(${Math.round(c.r)}, ${Math.round(c.g)}, ${Math.round(c.b)}, ${Math.max(0, Math.min(1, a))})`;

const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

const RING_MASK = {
  maskImage: "linear-gradient(#000 0 0), linear-gradient(#000 0 0)",
  maskClip: "border-box, content-box",
  maskComposite: "exclude",
  WebkitMaskImage: "linear-gradient(#000 0 0), linear-gradient(#000 0 0)",
  WebkitMaskClip: "border-box, content-box",
  WebkitMaskComposite: "xor",
};

export default function LiquidGlassButton(props) {
  const {
    label = "GLASS BUTTON",
    font = { fontFamily: "inherit", fontWeight: 600, fontSize: "14px" },
    showText = true,
    padding = "14px 28px",
    rounded = 30,
    fill = "#8B5CF6",
    textColor = "#FFFFFF",
    strokeWidth = 2,
    strokeColorA = "rgba(167, 139, 250, 0.6)",
    strokeColorB = "rgba(124, 58, 237, 0.2)",
    strokeAngle = 180,
    lightColor = "rgba(255, 255, 255, 0.7)",
    lightSize = 40,
    lightIntensity = 100,
    smoothness = 65,
    icon,
    onClick,
    isSelected = false,
    style,
  } = props;

  const scope = useRef(null);
  const [radiusBox, setRadiusBox] = useState({ w: 0, h: 0 });

  useIsoLayoutEffect(() => {
    const el = scope.current;
    if (!el) return;
    const read = () =>
      setRadiusBox((prev) =>
        prev.w === el.offsetWidth && prev.h === el.offsetHeight
          ? prev
          : { w: el.offsetWidth, h: el.offsetHeight }
      );
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, [scope]);

  const radiusPx = radiusFromPercent(radiusBox.w, radiusBox.h, rounded);
  const glassRef = useRef(null);
  const lightRef = useRef(null);
  const strokeRef = useRef(null);

  const tgt = useRef({ x: 0.5, y: 0.5, on: 0 });
  const cur = useRef({ x: 0.5, y: 0.5, on: 0 });
  const raf = useRef(null);
  const last = useRef(0);
  const live = useRef({ smoothness, lightIntensity, lightSize });
  live.current = { smoothness, lightIntensity, lightSize };
  const box = useRef({ w: 0, h: 0 });

  useEffect(() => {
    const el = glassRef.current;
    const root = scope.current;
    if (!el || !root) return;
    const write = () => {
      const r = el.getBoundingClientRect();
      box.current = { w: r.width, h: r.height };
      const R = lightRadius(r.width, r.height, live.current.lightSize);
      root.style.setProperty("--lr", `${R.toFixed(1)}px`);
    };
    write();
    const ro = new ResizeObserver(write);
    ro.observe(el);
    return () => ro.disconnect();
  }, [lightSize]);

  const paint = () => {
    const root = scope.current;
    const c = cur.current;
    if (root) {
      root.style.setProperty("--mx", `${(c.x * 100).toFixed(2)}%`);
      root.style.setProperty("--my", `${(c.y * 100).toFixed(2)}%`);
    }
    const amt = Math.max(0, Math.min(100, live.current.lightIntensity)) / 100;
    if (lightRef.current) lightRef.current.style.opacity = (c.on * amt).toFixed(3);

    const el = strokeRef.current;
    if (el) {
      const w = box.current.w;
      const h = box.current.h;
      const d = clamp01(Math.max(Math.abs(c.x - 0.5), Math.abs(c.y - 0.5)) * 2);

      let ang = 0;
      let half = 30;
      if (w > 0 && h > 0) {
        const px = c.x * w;
        const py = c.y * h;
        const s = Math.max(1, Math.min(w, h) * AIM_BLEND);
        const sides = [
          [px, 0, py],
          [w - px, w, py],
          [py, px, 0],
          [h - py, px, h],
        ];
        const near = Math.min(...sides.map((v) => v[0]));
        let wt = 0;
        let ax = 0;
        let ay = 0;
        for (const [dist, sx, sy] of sides) {
          const k = Math.exp(-(dist - near) / s);
          wt += k;
          ax += k * sx;
          ay += k * sy;
        }
        const ex = ax / wt - w / 2;
        const ey = ay / wt - h / 2;
        ang = (Math.atan2(ey, ex) * 180) / Math.PI + 90;
        const L = Math.max(1, Math.hypot(ex, ey));
        const reach = lightRadius(w, h, live.current.lightSize) * LIGHT_FADE;
        half = (Math.atan(reach / L) * 180) / Math.PI;
      }

      el.style.setProperty("--la", ang.toFixed(1));
      el.style.setProperty("--lw", Math.max(3, Math.min(70, half)).toFixed(1));
      el.style.opacity = clamp01(c.on * d * d * amt).toFixed(3);
    }
  };

  const tick = (t) => {
    const c = cur.current;
    const g = tgt.current;
    const dt = last.current ? Math.min(0.05, (t - last.current) / 1000) : 1 / 60;
    last.current = t;
    const s = Math.max(0, Math.min(100, live.current.smoothness)) / 100;
    const per = 0.5 - s * 0.46;
    const k = 1 - Math.pow(1 - per, dt * 60);

    c.x += (g.x - c.x) * k;
    c.y += (g.y - c.y) * k;
    c.on += (g.on - c.on) * k;
    paint();

    const settled =
      Math.abs(g.x - c.x) < 0.001 &&
      Math.abs(g.y - c.y) < 0.001 &&
      Math.abs(g.on - c.on) < 0.002;
    if (settled && g.on === 0) {
      c.x = g.x;
      c.y = g.y;
      c.on = 0;
      paint();
      raf.current = null;
      last.current = 0;
      return;
    }
    raf.current = requestAnimationFrame(tick);
  };

  const kick = () => {
    if (raf.current == null) {
      last.current = 0;
      raf.current = requestAnimationFrame(tick);
    }
  };

  const trackPointer = (e) => {
    const el = glassRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) return;
    tgt.current.x = (e.clientX - r.left) / r.width;
    tgt.current.y = (e.clientY - r.top) / r.height;
    kick();
  };

  const onEnter = (e) => {
    const el = glassRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      if (r.width && r.height) {
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        tgt.current.x = x;
        tgt.current.y = y;
        if (cur.current.on === 0) {
          cur.current.x = x;
          cur.current.y = y;
        }
      }
    }
    tgt.current.on = 1;
    kick();
  };

  const onLeave = (e) => {
    trackPointer(e);
    tgt.current.on = 0;
    kick();
  };

  const glassRGB = parseColor(fill);
  const glassBackground = rgba(glassRGB, isSelected ? 0.35 : TINT);
  const lightRGB = parseColor(lightColor);
  const lightClear = rgba(lightRGB, 0);

  const softStops = (peak) =>
    LIGHT_FALLOFF.map(([at, k]) => `${rgba(lightRGB, peak * k)} ${Math.round(at * 100)}%`).join(", ");

  const lightGradient = [
    `radial-gradient(circle var(--lr, 0px) at var(--mx) var(--my), ${softStops(lightRGB.a)})`,
    `radial-gradient(circle calc(var(--lr, 0px) * 1.9) at var(--mx) var(--my), ${softStops(lightRGB.a * 0.34)})`,
  ].join(", ");

  const strokePx = Math.max(0, Math.round(strokeWidth));
  const strokeBase = `linear-gradient(${Math.round(strokeAngle)}deg, ${strokeColorA}, ${strokeColorB})`;
  const lightOpaque = rgba(lightRGB, 1);
  const strokeLightGradient = `conic-gradient(from calc((var(--la, 0) - var(--lw, 30)) * 1deg), ${lightClear} 0deg, ${lightOpaque} calc(var(--lw, 30) * 1deg), ${lightClear} calc(var(--lw, 30) * 2deg))`;

  return (
    <div
      ref={scope}
      style={{
        display: "inline-flex",
        minWidth: 80,
        minHeight: 40,
        position: "relative",
        borderRadius: radiusPx,
        boxShadow: isSelected
          ? "0 0 25px rgba(139, 92, 246, 0.5)"
          : "0 8px 24px rgba(0,0,0,0.3)",
        "--mx": "50%",
        "--my": "50%",
        ...style,
      }}
    >
      <button
        type="button"
        ref={glassRef}
        onClick={onClick}
        onPointerMove={trackPointer}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        style={{
          boxSizing: "border-box",
          flex: "1 1 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "10px",
          padding,
          border: "none",
          borderRadius: radiusPx,
          cursor: "pointer",
          position: "relative",
          zIndex: 1,
          overflow: "hidden",
          whiteSpace: "nowrap",
          userSelect: "none",
          color: textColor,
          background: glassBackground,
          backdropFilter: `blur(${BLUR}px) saturate(180%) brightness(108%)`,
          WebkitBackdropFilter: `blur(${BLUR}px) saturate(180%) brightness(108%)`,
        }}
      >
        <span
          ref={lightRef}
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 0,
            opacity: 0,
            pointerEvents: "none",
            borderRadius: radiusPx,
            background: lightGradient,
            mixBlendMode: "screen",
          }}
        />
        <span
          style={{
            position: "relative",
            zIndex: 1,
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {icon}
          {showText && <span style={{ ...font }}>{label}</span>}
        </span>
      </button>

      {strokePx > 0 && (
        <span
          aria-hidden
          style={{
            position: "absolute",
            inset: -strokePx,
            borderRadius: radiusPx + strokePx,
            padding: strokePx,
            background: isSelected ? "#A78BFA" : strokeBase,
            backdropFilter: `saturate(220%) brightness(${STROKE_BRIGHTNESS}%)`,
            WebkitBackdropFilter: `saturate(220%) brightness(${STROKE_BRIGHTNESS}%)`,
            pointerEvents: "none",
            zIndex: 3,
            ...RING_MASK,
          }}
        />
      )}

      {strokePx > 0 && (
        <span
          ref={strokeRef}
          aria-hidden
          style={{
            position: "absolute",
            inset: -strokePx,
            borderRadius: radiusPx + strokePx,
            padding: strokePx,
            background: strokeLightGradient,
            opacity: 0,
            mixBlendMode: "screen",
            pointerEvents: "none",
            zIndex: 4,
            "--la": "0",
            "--lw": "30",
            ...RING_MASK,
          }}
        />
      )}
    </div>
  );
}