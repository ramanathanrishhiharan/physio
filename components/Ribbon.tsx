"use client";

import { useEffect, useRef } from "react";

// Smooth sine-like wave: crests near x=257 and x=1247, trough near x=752.
const wave = "M-238 235 C -40 235 59 60 257 60 S 554 235 752 235 S 1049 60 1247 60 S 1544 235 1742 235";
const SPEED = 60; // wave units per second
const WIDTH = 1440;
const HEIGHT = 296;
const GAP = "\u00a0\u00a0\u00a0•\u00a0\u00a0\u00a0";

export default function Ribbon({ items }: { items: string[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(canvas);
    const mint = css.getPropertyValue("--color-mint-400").trim();
    const dark = css.getPropertyValue("--color-forest-950").trim();
    const font = `600 24px ${css.fontFamily}`;

    // Sample the curve once, one point per unit of length
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", wave);
    const total = Math.floor(path.getTotalLength());
    const points = Array.from({ length: total + 1 }, (_, i) => path.getPointAtLength(i));
    const shape = new Path2D(wave);

    let glyphs: { char: string; x: number; width: number; color: string }[] = [];
    let loop = 0; // length of one copy of the text
    let middle = 0; // shifts the text to the vertical centre of the ribbon
    let scale = 1;
    let frame = 0;
    let visible = true;
    let disposed = false;

    const measure = () => {
      ctx.font = font;
      glyphs = [];
      loop = 0;
      for (const item of items) {
        for (const [text, color] of [[item, dark], [GAP, "#fff"]]) {
          for (const char of Array.from(text)) {
            const width = ctx.measureText(char).width;
            glyphs.push({ char, x: loop, width, color });
            loop += width;
          }
        }
      }
      middle = ctx.measureText("x").actualBoundingBoxAscent / 2;
    };

    const draw = (time: number) => {
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, WIDTH, HEIGHT);
      ctx.strokeStyle = mint;
      ctx.lineWidth = 66;
      ctx.stroke(shape);
      if (!loop) return;

      ctx.font = font;
      const offset = still ? 0 : -(((time / 1000) * SPEED) % loop);
      for (let start = offset; start < total; start += loop) {
        for (const g of glyphs) {
          const s = start + g.x + g.width / 2;
          if (s < 0 || s > total) continue;
          const i = Math.min(Math.floor(s), total - 1);
          const a = points[i];
          const b = points[i + 1];
          const t = s - i;
          const angle = Math.atan2(b.y - a.y, b.x - a.x);
          const cos = Math.cos(angle) * scale;
          const sin = Math.sin(angle) * scale;
          ctx.setTransform(cos, sin, -sin, cos, (a.x + (b.x - a.x) * t) * scale, (a.y + (b.y - a.y) * t) * scale);
          ctx.fillStyle = g.color;
          ctx.fillText(g.char, -g.width / 2, middle);
        }
      }
    };

    const tick = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(tick);
    };

    const play = () => {
      cancelAnimationFrame(frame);
      if (still) draw(0);
      else if (visible) frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round((canvas.width * HEIGHT) / WIDTH);
      scale = canvas.width / WIDTH;
      play();
    };

    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    const views = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      play();
    });
    views.observe(canvas);

    // Measure after the web font has loaded, so the letter spacing is right
    document.fonts.load(font).finally(() => {
      if (disposed) return;
      measure();
      play();
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      views.disconnect();
    };
  }, [items]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="relative left-1/2 -mt-8 -mb-5 block aspect-[1440/296] w-full min-w-[60rem] -translate-x-1/2 sm:mt-4 md:mt-12 md:mb-0"
    />
  );
}