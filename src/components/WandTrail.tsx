import { useVisualEffectsActive } from '../hooks/useVisualEffectsActive';
import { createAnimationLoop } from '../utils/animationLoop';
import { useEffect, useRef } from 'react';

interface WandTrailProps {
  enabled: boolean;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  color: string;
}

const COLORS = ['#ebd089', '#fff4cc', '#d4a024', '#fbbf24'];

export function WandTrail({ enabled }: WandTrailProps) {
  const animationActive = useVisualEffectsActive(enabled);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!animationActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const sparks: Spark[] = [];
    let lastSpawn = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const spawn = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        sparks.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: (Math.random() - 0.5) * 1.3,
          vy: (Math.random() - 0.8) * 1.3,
          r: Math.random() * 2.1 + 0.8,
          life: 0,
          maxLife: 24 + Math.random() * 16,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
        });
      }
      if (sparks.length > 140) sparks.splice(0, sparks.length - 140);
      loop.start();
    };

    const onMouseMove = (e: MouseEvent) => {
      const now = performance.now();
      if (now - lastSpawn < 24) return;
      lastSpawn = now;
      spawn(e.clientX, e.clientY, 2);
    };

    const onClick = (e: MouseEvent) => {
      spawn(e.clientX, e.clientY, 7);
    };

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.025;
        s.life++;
        const alpha = Math.max(0, 1 - s.life / s.maxLife);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (0.4 + 0.6 * alpha), 0, Math.PI * 2);
        ctx.fill();
        if (s.life >= s.maxLife) sparks.splice(i, 1);
      }
      ctx.globalAlpha = 1;
      return sparks.length > 0;
    };

    const loop = createAnimationLoop(tick);
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      loop.stop();
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [animationActive]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="no-print fixed inset-0 w-full h-full pointer-events-none z-50"
    />
  );
}
