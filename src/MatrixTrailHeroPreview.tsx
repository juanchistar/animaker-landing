import { useEffect, useRef } from 'react';
import { useLang } from './i18n';

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%*+=-:';
const CELL = 22;

/**
 * Isolated preview of the Hero with an Aceternity-style Matrix Trail canvas background
 * and a cursor-revealed "ANIMAKER" wordmark rendered directly on the canvas (zero boxes/masks).
 */
export function MatrixTrailHeroPreview() {
  const { lang } = useLang();
  const copy =
    lang === 'es'
      ? {
          title1: 'Creá tu personaje.',
          title2: 'Jugá, minteá e imprimí.',
          sub: 'Importá tu personaje, personalizalo a tu estilo, jugá y divertite. Minteá tu creación en Soneium y exportala lista para imprimir en 3D en STL o 3MF.',
        }
      : {
          title1: 'Create Your Character.',
          title2: 'Play, Mint & Print.',
          sub: 'Import your character, customize every detail, play and have fun. Mint your creation on Soneium and export it ready to 3D print in STL or 3MF.',
        };
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const anchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cols = 0;
    let rows = 0;
    let grid = new Float32Array(0);
    let chars = new Uint8Array(0);
    let raf = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    let mouseX = -9999;
    let mouseY = -9999;
    let pointerInside = false;
    let revealAlpha = 0;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      cols = Math.ceil(rect.width / CELL);
      rows = Math.ceil(rect.height / CELL);
      const total = cols * rows;
      grid = new Float32Array(total);
      chars = new Uint8Array(total);
      for (let i = 0; i < total; i++) {
        chars[i] = Math.floor(Math.random() * CHARS.length);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(section);

    const lightAt = (x: number, y: number) => {
      const cx = Math.floor(x / CELL);
      const cy = Math.floor(y / CELL);
      const radius = 3;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
          const dist = Math.hypot(dx, dy);
          if (dist > radius) continue;
          const idx = ny * cols + nx;
          const boost = 1 - dist / (radius + 0.4);
          if (boost > grid[idx]) {
            grid[idx] = boost;
            if (Math.random() < 0.45) {
              chars[idx] = Math.floor(Math.random() * CHARS.length);
            }
          }
        }
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
      pointerInside = true;
      lightAt(mouseX, mouseY);
    };

    const onPointerLeave = () => {
      pointerInside = false;
    };

    section.addEventListener('pointermove', onPointerMove, { passive: true });
    section.addEventListener('pointerleave', onPointerLeave);

    let frame = 0;
    const draw = () => {
      frame++;
      if (!document.hidden) {
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);

        // 1. Matrix Trail character field
        ctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            let energy = grid[idx];
            if (energy > 0.005) {
              energy *= 0.935;
              grid[idx] = energy < 0.005 ? 0 : energy;
            } else if (frame % 18 === 0 && Math.random() < 0.004) {
              chars[idx] = Math.floor(Math.random() * CHARS.length);
            }

            const ch = CHARS[chars[idx]];
            const px = c * CELL + CELL * 0.5;
            const py = r * CELL + CELL * 0.5;

            if (energy > 0.02) {
              if (energy > 0.55) {
                ctx.fillStyle = `rgba(95, 227, 255, ${Math.min(0.95, 0.25 + energy * 0.75)})`;
              } else if (energy > 0.25) {
                ctx.fillStyle = `rgba(167, 139, 250, ${0.18 + energy * 0.65})`;
              } else {
                ctx.fillStyle = `rgba(247, 168, 216, ${0.12 + energy * 0.55})`;
              }
            } else {
              ctx.fillStyle = 'rgba(148, 163, 184, 0.11)';
            }
            ctx.fillText(ch, px, py);
          }
        }

        // 2. Smoothly reveal "ANIMAKER" glyphs directly on canvas under the cursor
        const target = pointerInside ? 1 : 0;
        revealAlpha += (target - revealAlpha) * 0.12;
        if (revealAlpha > 0.01 && anchorRef.current) {
          const sRect = section.getBoundingClientRect();
          const aRect = anchorRef.current.getBoundingClientRect();
          const cx = aRect.left - sRect.left + aRect.width * 0.5;
          const cy = aRect.top - sRect.top + aRect.height * 0.5;

          const fontSize = Math.min(96, Math.max(44, Math.round(w * 0.075)));
          const R = 240;

          ctx.save();
          ctx.font = `800 ${fontSize}px "Orbitron", system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          const word = 'ANIMAKER';
          const palette = [
            [95, 227, 255],
            [125, 200, 255],
            [167, 139, 250],
            [210, 152, 232],
            [247, 168, 216],
            [246, 184, 162],
            [245, 199, 107],
            [95, 227, 255],
          ];
          const widths = Array.from(word, (ch) => ctx.measureText(ch).width);
          const totalW = widths.reduce((a, b) => a + b, 0);
          let cursorX = cx - totalW * 0.5;

          for (let i = 0; i < word.length; i++) {
            const lw = widths[i];
            const px = cursorX + lw * 0.5;
            cursorX += lw;

            const dist = Math.hypot(px - mouseX, cy - mouseY);
            const tVis = Math.max(0, 1 - dist / R);
            const alpha = revealAlpha * Math.pow(tVis, 1.35);
            if (alpha <= 0.01) continue;

            const [cr, cg, cb] = palette[i];
            ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, ${alpha * 0.8})`;
            ctx.shadowBlur = 18;
            ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha})`;
            ctx.fillText(word[i], px, cy);
          }

          ctx.restore();
        }
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[calc(100vh-12rem)] flex-col justify-center overflow-hidden bg-black py-16 text-center sm:py-24"
    >
      {/* Lightweight Matrix Trail canvas covering the full hero */}
      <canvas
        ref={canvasRef}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      <div className="container-x relative z-10 flex flex-col items-center">
        {/* Empty anchor space where ANIMAKER reveals directly on the canvas */}
        <div ref={anchorRef} aria-label="AniMaker" className="my-4 h-20 w-full select-none sm:my-6 sm:h-28 lg:h-32" />

        <h1 className="mt-2 max-w-4xl font-display text-3xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl">
          {copy.title1} <span className="block text-grad">{copy.title2}</span>
        </h1>

        <p className="mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">{copy.sub}</p>
      </div>
    </section>
  );
}
