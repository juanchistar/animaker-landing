import { useEffect, useRef, useState } from 'react';

const CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ#$%*+=-:';
const CELL = 22;

const PALETTE: [number, number, number][] = [
  [95, 227, 255],
  [125, 200, 255],
  [167, 139, 250],
  [210, 152, 232],
  [247, 168, 216],
  [246, 184, 162],
  [245, 199, 107],
  [95, 227, 255],
];

/**
 * Isolated /promo-video view for recording a 4–5s social clip:
 * pure #000000 Matrix Trail canvas with an automatic left-to-right "ANIMAKER" reveal.
 */
export function PromoVideoView() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startRef = useRef<number>(performance.now());
  const [btnHidden, setBtnHidden] = useState(false);
  const [recording, setRecording] = useState(false);

  const restart = () => {
    startRef.current = performance.now();
    setBtnHidden(true);
  };

  const downloadVideo = () => {
    const canvas = canvasRef.current;
    if (!canvas || recording) return;

    const types = [
      'video/mp4;codecs=avc1.42E01E',
      'video/mp4;codecs=avc1',
      'video/mp4',
      'video/webm;codecs=vp9',
      'video/webm',
    ];
    const mimeType = types.find((t) => MediaRecorder.isTypeSupported(t)) || '';
    const isMp4 = mimeType.includes('mp4');

    const stream = canvas.captureStream(60);
    const recorder = new MediaRecorder(stream, mimeType ? { mimeType, videoBitsPerSecond: 12_000_000 } : undefined);
    const chunks: BlobPart[] = [];

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data);
    };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = isMp4 ? 'animaker-promo.mp4' : 'animaker-promo.webm';
      a.click();
      URL.revokeObjectURL(url);
      setRecording(false);
      setBtnHidden(false);
    };

    setRecording(true);
    setBtnHidden(true);
    startRef.current = performance.now();
    recorder.start();
    window.setTimeout(() => {
      if (recorder.state === 'recording') recorder.stop();
    }, 4600);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        e.preventDefault();
        restart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let cols = 0;
    let rows = 0;
    let grid = new Float32Array(0);
    let chars = new Uint8Array(0);
    let raf = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      cols = Math.ceil(w / CELL);
      rows = Math.ceil(h / CELL);
      const total = cols * rows;
      grid = new Float32Array(total);
      chars = new Uint8Array(total);
      for (let i = 0; i < total; i++) {
        chars[i] = Math.floor(Math.random() * CHARS.length);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const lightAt = (x: number, y: number, radius = 3.5) => {
      const cx = Math.floor(x / CELL);
      const cy = Math.floor(y / CELL);
      const rInt = Math.ceil(radius);
      for (let dy = -rInt; dy <= rInt; dy++) {
        for (let dx = -rInt; dx <= rInt; dx++) {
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

    let frame = 0;
    const draw = () => {
      frame++;
      if (!document.hidden) {
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;
        const elapsed = (performance.now() - startRef.current) / 1000;

        // Timeline: 0.0–0.5s delay | 0.5–3.0s sweep (2.5s) | 3.0–4.5s+ illuminated hold
        const fontSize = Math.min(112, Math.max(46, Math.round(w * 0.08)));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, w, h);

        ctx.font = `800 ${fontSize}px "Orbitron", system-ui, sans-serif`;
        const word = 'ANIMAKER';
        const widths = Array.from(word, (ch) => ctx.measureText(ch).width);
        const totalW = widths.reduce((a, b) => a + b, 0);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const startX = cx - totalW * 0.5 - 90;
        const endX = cx + totalW * 0.5 + 90;

        let sweepX = -9999;
        let sweepProgress = 0;
        if (elapsed >= 0.5 && elapsed <= 3.0) {
          const raw = (elapsed - 0.5) / 2.5;
          // Smooth easeInOutCubic
          sweepProgress = raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
          sweepX = startX + (endX - startX) * sweepProgress;
          lightAt(sweepX, cy, 3.6);
        } else if (elapsed > 3.0) {
          sweepProgress = 1;
        }

        // 1. Matrix Trail character field
        ctx.font = '600 13px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const idx = r * cols + c;
            let energy = grid[idx];
            if (energy > 0.005) {
              energy *= 0.94;
              grid[idx] = energy < 0.005 ? 0 : energy;
            } else if (frame % 16 === 0 && Math.random() < 0.004) {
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

        // 2. Left-to-right "ANIMAKER" reveal + 1.5s illuminated hold
        if (elapsed >= 0.5) {
          ctx.save();
          ctx.font = `800 ${fontSize}px "Orbitron", system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          let cursorX = cx - totalW * 0.5;
          for (let i = 0; i < word.length; i++) {
            const lw = widths[i];
            const px = cursorX + lw * 0.5;
            cursorX += lw;

            let alpha = 0;
            if (elapsed >= 3.0) {
              alpha = 1;
            } else {
              // Reveal smoothly as the virtual cursor reaches/passes each letter
              const delta = sweepX - px;
              if (delta > -110) {
                alpha = Math.min(1, Math.max(0, (delta + 110) / 150));
              }
            }
            if (alpha <= 0.01) continue;

            const [cr, cg, cb] = PALETTE[i];
            ctx.shadowColor = `rgba(${cr}, ${cg}, ${cb}, ${alpha * 0.85})`;
            ctx.shadowBlur = 22;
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
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-black select-none">
      <canvas ref={canvasRef} className="block h-full w-full" />
      {!btnHidden && (
        <div className="fixed bottom-5 right-5 z-20 flex items-center gap-2">
          <button
            type="button"
            onClick={downloadVideo}
            className="rounded-lg border border-cyan-glow/40 bg-cyan-glow/10 px-3 py-1.5 text-xs font-medium text-cyan-glow backdrop-blur-sm transition hover:bg-cyan-glow/20 hover:text-white"
          >
            ⬇ Descargar Video (4.6s)
          </button>
          <button
            type="button"
            onClick={restart}
            className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 backdrop-blur-sm transition hover:border-cyan-glow/50 hover:text-white"
          >
            ↻ Replay (Space)
          </button>
        </div>
      )}
    </div>
  );
}
