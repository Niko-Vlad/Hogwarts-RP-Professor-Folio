import { useVisualEffectsActive } from '../hooks/useVisualEffectsActive';
import { createAnimationLoop } from '../utils/animationLoop';
import { useEffect, useRef } from 'react';
import type { SurfaceMode } from '../types/curriculum';

export interface CandleSpellCommand {
  id: number;
  type: 'incendio' | 'aguamenti' | 'peeves' | 'calm';
}

interface CandlesCanvasProps {
  enabled: boolean;
  surfaceMode?: SurfaceMode;
  windActive?: boolean;
  leviosaActive?: boolean;
  candleCommand?: CandleSpellCommand | null;
  onCandleToast?: (message: string) => void;
}

interface CandleDrip {
  offsetX: number;
  length: number;
  width: number;
}

interface CandleEntity {
  id: number;
  xRatio: number;
  yRatio: number;
  band: 'left' | 'right' | 'vault';
  depth: 0 | 1 | 2;
  h: number;
  w: number;
  phase: number;
  speed: number;
  amp: number;
  tilt: number;
  tiltVel: number;
  bobOffset: number;
  bobVel: number;
  lit: boolean;
  flare: number;
  upsideDown: boolean;
  flipProgress: number; // 0 = upright, 1 = inverted
  drips: CandleDrip[];
  wickCurve: number;
}

interface EmberMote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  twinklePhase: number;
}

interface SmokePuff {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  tint: 'smoke' | 'spark' | 'mist';
}

export function CandlesCanvas({
  enabled,
  surfaceMode = 'dark',
  windActive = false,
  leviosaActive = false,
  candleCommand = null,
  onCandleToast,
}: CandlesCanvasProps) {
  const animationActive = useVisualEffectsActive(enabled);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const enabledRef = useRef(enabled);
  const surfaceRef = useRef(surfaceMode);
  const windRef = useRef(windActive);
  const leviosaRef = useRef(leviosaActive);
  const toastRef = useRef(onCandleToast);
  const candlesRef = useRef<CandleEntity[]>([]);
  const puffsRef = useRef<SmokePuff[]>([]);
  const lastCommandIdRef = useRef<number>(0);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  useEffect(() => {
    surfaceRef.current = surfaceMode;
  }, [surfaceMode]);

  useEffect(() => {
    windRef.current = windActive;
  }, [windActive]);

  useEffect(() => {
    leviosaRef.current = leviosaActive;
  }, [leviosaActive]);

  useEffect(() => {
    toastRef.current = onCandleToast;
  }, [onCandleToast]);

  // Apply external spell commands to live candle simulation
  useEffect(() => {
    if (!animationActive || !candleCommand || candleCommand.id === lastCommandIdRef.current) return;
    lastCommandIdRef.current = candleCommand.id;
    const candles = candlesRef.current;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const getPos = (c: CandleEntity) => ({
      x: c.xRatio * vw,
      y: c.yRatio * vh,
    });

    if (candleCommand.type === 'incendio') {
      candles.forEach((c) => {
        c.lit = true;
        c.flare = 1.65;
        const { x, y } = getPos(c);
        for (let i = 0; i < 6; i++) {
          puffsRef.current.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y - 6,
            vx: (Math.random() - 0.5) * 1.4,
            vy: -0.9 - Math.random() * 1.3,
            r: 1.5 + Math.random() * 1.8,
            life: 0,
            maxLife: 28 + Math.random() * 18,
            tint: 'spark',
          });
        }
      });
    } else if (candleCommand.type === 'aguamenti') {
      candles.forEach((c, idx) => {
        if (idx % 3 !== 2) {
          c.lit = false;
          const { x, y } = getPos(c);
          for (let i = 0; i < 5; i++) {
            puffsRef.current.push({
              x: x + (Math.random() - 0.5) * 6,
              y: y - 4,
              vx: (Math.random() - 0.5) * 0.9,
              vy: -0.5 - Math.random() * 0.9,
              r: 2.5 + Math.random() * 3,
              life: 0,
              maxLife: 42 + Math.random() * 20,
              tint: 'mist',
            });
          }
        }
      });
    } else if (candleCommand.type === 'peeves') {
      const target =
        candles.find((c) => c.depth === 2 && c.band === 'right') ??
        candles.find((c) => c.depth >= 1) ??
        candles[0];
      if (target) {
        target.upsideDown = true;
        target.lit = true;
        target.flare = 1.3;
        target.tiltVel += 0.14;
      }
    } else if (candleCommand.type === 'calm') {
      candles.forEach((c) => {
        c.upsideDown = false;
        c.lit = true;
      });
    }
  }, [candleCommand, animationActive]);

  useEffect(() => {
    if (!animationActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let tick = 0;
    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const pointer = { x: -9999, y: -9999, active: false };
    let motes: EmberMote[] = [];

    const buildScene = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Drifting ember & golden dust motes along left & right outer borders
      motes = Array.from({ length: 34 }, () => {
        const onLeft = Math.random() < 0.42;
        const x = onLeft
          ? Math.random() * Math.max(90, vw * 0.17)
          : vw - Math.random() * Math.max(100, vw * 0.18);
        return {
          x,
          y: Math.random() * vh,
          r: Math.random() * 1.5 + 0.55,
          vx: (Math.random() - 0.5) * 0.14,
          vy: -Math.random() * 0.2 - 0.05,
          alpha: Math.random() * 0.38 + 0.14,
          twinklePhase: Math.random() * Math.PI * 2,
        };
      });

      const count = vw < 900 ? 8 : Math.min(18, Math.max(12, Math.floor(vw / 95)));
      candlesRef.current = Array.from({ length: count }, (_, i) => {
        const depth: 0 | 1 | 2 = i % 4 === 0 ? 0 : i % 3 === 0 ? 2 : 1;
        const band: 'left' | 'right' | 'vault' =
          i % 5 === 4 ? 'vault' : i % 2 === 0 ? 'left' : 'right';

        let x = 60;
        let baseY = 120;
        if (band === 'left') {
          const maxLeft = vw < 900 ? 48 : Math.min(205, vw * 0.155);
          x = 24 + Math.random() * Math.max(24, maxLeft - 24);
          baseY = 92 + ((i * 83) % Math.max(220, vh * 0.62));
        } else if (band === 'right') {
          const maxRight = vw < 900 ? 52 : Math.min(215, vw * 0.16);
          x = vw - 26 - Math.random() * Math.max(24, maxRight - 24);
          baseY = 88 + ((i * 97) % Math.max(220, vh * 0.62));
        } else {
          // Upper vault margin near header edges
          x = vw * 0.24 + Math.random() * (vw * 0.52);
          baseY = 66 + Math.random() * 34;
        }

        const scale = depth === 2 ? 1.12 : depth === 1 ? 0.85 : 0.62;
        const w = (6.4 + Math.random() * 2.6) * scale;
        const h = (26 + Math.random() * 16) * scale;

        const drips: CandleDrip[] = Array.from(
          { length: depth === 2 ? 3 : depth === 1 ? 2 : 0 },
          (_, dIdx) => ({
            offsetX: (dIdx - 0.8) * (w * 0.34),
            length: 4 + Math.random() * (h * 0.42),
            width: 1.4 + Math.random() * 1.1,
          })
        );

        return {
          id: i,
          xRatio: Math.max(0.02, Math.min(0.98, x / Math.max(1, vw))),
          yRatio: Math.max(0.08, Math.min(0.84, baseY / Math.max(1, vh))),
          band,
          depth,
          h,
          w,
          phase: Math.random() * Math.PI * 2,
          speed: (0.007 + Math.random() * 0.007) * (depth === 2 ? 1 : 0.8),
          amp: (3.2 + Math.random() * 4.5) * (depth === 2 ? 1.15 : 0.8),
          tilt: 0,
          tiltVel: 0,
          bobOffset: 0,
          bobVel: 0,
          lit: true,
          flare: 1,
          upsideDown: false,
          flipProgress: 0,
          drips,
          wickCurve: (Math.random() - 0.5) * 2.2,
        };
      });
    };

    const onMouseMove = (e: MouseEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onClick = (e: MouseEvent) => {
      if (!enabledRef.current) return;
      const target = e.target as HTMLElement | null;
      if (
        target?.closest(
          'button, a, input, textarea, select, [role="dialog"], [role="menu"], [data-no-candle-click]'
        )
      ) {
        return;
      }

      const clickX = e.clientX;
      const clickY = e.clientY;

      for (const c of candlesRef.current) {
        if (c.depth === 0) continue;
        const cx = c.xRatio * vw;
        const cy =
          c.yRatio * vh +
          Math.sin(tick * c.speed + c.phase) * c.amp * (leviosaRef.current ? 1.8 : 1) +
          c.bobOffset;
        if (Math.abs(clickX - cx) <= c.w + 15 && clickY >= cy - 24 && clickY <= cy + c.h + 14) {
          c.lit = !c.lit;
          c.upsideDown = false;
          c.bobVel += c.lit ? -1.4 : 1.1;

          for (let s = 0; s < 6; s++) {
            puffsRef.current.push({
              x: cx + (Math.random() - 0.5) * 5,
              y: cy - 5,
              vx: (Math.random() - 0.5) * 0.9,
              vy: -0.6 - Math.random() * 0.9,
              r: c.lit ? 1.4 + Math.random() * 1.4 : 2.2 + Math.random() * 2.6,
              life: 0,
              maxLife: c.lit ? 22 + Math.random() * 12 : 40 + Math.random() * 18,
              tint: c.lit ? 'spark' : 'smoke',
            });
          }

          toastRef.current?.(
            c.lit
              ? 'Warm spark relights the floating candle.'
              : 'Candle snuffed into smoke — click again to relight.'
          );
          break;
        }
      }
    };

    const drawCandle = (c: CandleEntity) => {
      const isParchment = surfaceRef.current === 'parchment';
      const levMult = leviosaRef.current ? 1.85 : 1;
      const cx = c.xRatio * vw;
      const cy =
        c.yRatio * vh +
        Math.sin(tick * c.speed + c.phase) * c.amp * levMult +
        c.bobOffset;

      // Cursor breeze proximity physics
      if (pointer.active) {
        const dx = cx - pointer.x;
        const dy = cy - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          const strength = (1 - dist / 120) * 0.045;
          c.tiltVel += (dx >= 0 ? 1 : -1) * strength;
          if (dist < 42) c.bobVel += Math.sin(tick * 0.25) * 0.04;
        }
      }

      // Wind breeze & spring physics
      const baseWindTilt = windRef.current
        ? 0.26 + Math.sin(tick * 0.03 + c.phase) * 0.14
        : Math.sin(tick * 0.045 + c.phase * 2) * 0.04;
      c.tiltVel += (baseWindTilt - c.tilt) * 0.06;
      c.tiltVel *= 0.86;
      c.tilt = Math.max(-0.7, Math.min(0.7, c.tilt + c.tiltVel));

      c.bobVel += -c.bobOffset * 0.05;
      c.bobVel *= 0.88;
      c.bobOffset += c.bobVel;

      c.flare += (1 - c.flare) * 0.04;
      c.flipProgress += ((c.upsideDown ? 1 : 0) - c.flipProgress) * 0.1;

      const flicker =
        (0.9 + Math.sin(tick * 0.16 + c.phase * 3.1) * 0.08 + Math.cos(tick * 0.29 + c.phase) * 0.05) *
        c.flare;

      const depthAlpha = c.depth === 0 ? (isParchment ? 0.26 : 0.34) : c.depth === 1 ? (isParchment ? 0.56 : 0.68) : isParchment ? 0.78 : 0.92;

      ctx.save();
      ctx.globalAlpha = depthAlpha;

      // Far bokeh depth layer renders softly out-of-focus glow + soft body
      if (c.depth === 0) {
        if (c.lit) {
          const farHalo = ctx.createRadialGradient(cx, cy - 4, 1, cx, cy - 4, 24 * flicker);
          farHalo.addColorStop(0, isParchment ? 'rgba(218, 146, 48, 0.32)' : 'rgba(255, 212, 128, 0.44)');
          farHalo.addColorStop(0.55, 'rgba(222, 145, 45, 0.12)');
          farHalo.addColorStop(1, 'rgba(222, 145, 45, 0)');
          ctx.fillStyle = farHalo;
          ctx.beginPath();
          ctx.arc(cx, cy - 4, 24 * flicker, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = isParchment ? 'rgba(176, 134, 82, 0.26)' : 'rgba(232, 212, 174, 0.22)';
        ctx.fillRect(cx - c.w / 2, cy, c.w, c.h);
        ctx.restore();
        return;
      }

      // Peeves upside-down pivot around candle body center
      if (c.flipProgress > 0.01) {
        const pivotY = cy + c.h * 0.5;
        ctx.translate(cx, pivotY);
        ctx.rotate(c.flipProgress * Math.PI);
        ctx.translate(-cx, -pivotY);
      }

      // 1. Warm Halo Glow
      if (c.lit) {
        const haloR = (c.depth === 2 ? 38 : 28) * flicker;
        const halo = ctx.createRadialGradient(cx, cy - 7, 1.5, cx, cy - 7, haloR);
        halo.addColorStop(0, isParchment ? 'rgba(246, 178, 62, 0.28)' : 'rgba(255, 218, 135, 0.36)');
        halo.addColorStop(0.35, isParchment ? 'rgba(224, 140, 42, 0.11)' : 'rgba(232, 156, 52, 0.14)');
        halo.addColorStop(1, 'rgba(224, 140, 42, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy - 7, haloR, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Shaded 3D Beeswax Cylinder Body
      const left = cx - c.w / 2;
      const waxGrad = ctx.createLinearGradient(left, cy, left + c.w, cy);
      if (isParchment) {
        waxGrad.addColorStop(0, '#c89e64');
        waxGrad.addColorStop(0.3, '#f7ebd2');
        waxGrad.addColorStop(0.7, '#dfb97f');
        waxGrad.addColorStop(1, '#926735');
      } else {
        waxGrad.addColorStop(0, '#8d7350');
        waxGrad.addColorStop(0.3, '#fbf1da');
        waxGrad.addColorStop(0.7, '#dec598');
        waxGrad.addColorStop(1, '#684e30');
      }

      ctx.beginPath();
      ctx.moveTo(left, cy + 1.5);
      ctx.lineTo(left + c.w, cy + 1.5);
      ctx.lineTo(left + c.w - 0.4, cy + c.h);
      ctx.quadraticCurveTo(cx, cy + c.h + 2.2, left + 0.4, cy + c.h);
      ctx.closePath();
      ctx.fillStyle = waxGrad;
      ctx.fill();

      // Gentle contour stroke for crispness against Parchment
      ctx.strokeStyle = isParchment ? 'rgba(92, 62, 28, 0.32)' : 'rgba(255, 232, 185, 0.16)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // Warm subsurface glow near candle crown when lit
      if (c.lit) {
        const crownGlow = ctx.createLinearGradient(cx, cy, cx, cy + 12);
        crownGlow.addColorStop(0, 'rgba(255, 212, 118, 0.55)');
        crownGlow.addColorStop(1, 'rgba(255, 212, 118, 0)');
        ctx.fillStyle = crownGlow;
        ctx.fillRect(left + 0.5, cy + 1, c.w - 1, 11);
      }

      // 3. Melted Wax Crown Dish
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1.2, c.w / 2, 1.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = c.lit ? '#fff4d4' : isParchment ? '#d4b27d' : '#a9916b';
      ctx.fill();

      // 4. Organic Melted Wax Drips
      for (const drip of c.drips) {
        const dx = cx + drip.offsetX;
        ctx.beginPath();
        ctx.moveTo(dx - drip.width * 0.5, cy + 1.5);
        ctx.lineTo(dx + drip.width * 0.5, cy + 1.5);
        ctx.lineTo(dx + drip.width * 0.35, cy + 1.5 + drip.length);
        ctx.arc(dx, cy + 1.5 + drip.length, drip.width * 0.45, 0, Math.PI);
        ctx.closePath();
        ctx.fillStyle = isParchment ? 'rgba(242, 224, 186, 0.85)' : 'rgba(248, 234, 204, 0.78)';
        ctx.fill();
      }

      // 5. Curved Charred Wick
      ctx.beginPath();
      ctx.moveTo(cx, cy + 1);
      ctx.quadraticCurveTo(cx + c.wickCurve, cy - 2.2, cx + c.tilt * 2.2, cy - 4.2);
      ctx.strokeStyle = '#241811';
      ctx.lineWidth = 1.05;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Glowing ember at wick tip right when snuffed
      if (!c.lit) {
        ctx.beginPath();
        ctx.arc(cx + c.tilt * 2.2, cy - 4.2, 1.1, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(232, 108, 42, 0.5)';
        ctx.fill();
        ctx.restore();
        return;
      }

      // 6. Three-Layer Painterly Teardrop Flame with Physics Tilt
      const fx = cx + c.tilt * 2.2;
      const fy = cy - 4;
      const flameH = (c.depth === 2 ? 12.5 : 9.8) * flicker;
      const flameW = (c.depth === 2 ? 3.8 : 3.0) * (0.94 + 0.06 * flicker);
      const tipX = fx + c.tilt * flameH * 0.92;
      const tipY = fy - flameH;

      // Outer Amber-Gold Teardrop
      ctx.beginPath();
      ctx.moveTo(fx, fy + 1);
      ctx.bezierCurveTo(
        fx - flameW,
        fy - flameH * 0.25,
        fx - flameW * 0.55 + c.tilt * 3,
        fy - flameH * 0.72,
        tipX,
        tipY
      );
      ctx.bezierCurveTo(
        fx + flameW * 0.55 + c.tilt * 3,
        fy - flameH * 0.72,
        fx + flameW,
        fy - flameH * 0.25,
        fx,
        fy + 1
      );
      ctx.closePath();
      const outerGrad = ctx.createLinearGradient(fx, fy + 1, tipX, tipY);
      outerGrad.addColorStop(0, 'rgba(255, 166, 48, 0.95)');
      outerGrad.addColorStop(0.55, 'rgba(255, 212, 92, 0.92)');
      outerGrad.addColorStop(1, 'rgba(255, 128, 36, 0.72)');
      ctx.fillStyle = outerGrad;
      ctx.fill();

      // Inner Incandescent Core
      const innerH = flameH * 0.62;
      const innerW = flameW * 0.52;
      const innerTipX = fx + c.tilt * innerH * 0.85;
      const innerTipY = fy - innerH;
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.bezierCurveTo(
        fx - innerW,
        fy - innerH * 0.3,
        fx - innerW * 0.4 + c.tilt * 1.5,
        fy - innerH * 0.75,
        innerTipX,
        innerTipY
      );
      ctx.bezierCurveTo(
        fx + innerW * 0.4 + c.tilt * 1.5,
        fy - innerH * 0.75,
        fx + innerW,
        fy - innerH * 0.3,
        fx,
        fy
      );
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 250, 224, 0.95)';
      ctx.fill();

      // Subtle Cobalt-Blue Flame Base
      ctx.beginPath();
      ctx.ellipse(fx, fy - 1.1, flameW * 0.42, 1.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(90, 168, 255, 0.52)';
      ctx.fill();

      ctx.restore();
    };

    const animate = () => {
      tick++;
      ctx.clearRect(0, 0, vw, vh);

      if (enabledRef.current) {
        const candles = candlesRef.current;
        // Draw back-to-front by parallax depth layer
        for (const layer of [0, 1, 2] as const) {
          for (const c of candles) {
            if (c.depth === layer) drawCandle(c);
          }
        }

        // Floating golden dust motes
        const isParchment = surfaceRef.current === 'parchment';
        const windDrift = windRef.current ? 0.35 : 0;
        for (const m of motes) {
          m.x += m.vx + windDrift;
          m.y += m.vy;
          if (m.y < -6) m.y = vh + 6;
          if (m.x < -6) m.x = vw + 6;
          if (m.x > vw + 6) m.x = -6;
          const tw = 0.6 + 0.4 * Math.sin(tick * 0.04 + m.twinklePhase);
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fillStyle = isParchment
            ? `rgba(176, 126, 42, ${m.alpha * tw * 0.65})`
            : `rgba(244, 206, 124, ${m.alpha * tw})`;
          ctx.fill();
        }

        // Ephemeral smoke curls, sparks, & Aguamenti mist
        const puffs = puffsRef.current;
        for (let i = puffs.length - 1; i >= 0; i--) {
          const p = puffs[i];
          p.x += p.vx + (windRef.current ? 0.28 : Math.sin(tick * 0.08 + i) * 0.14);
          p.y += p.vy;
          p.r += p.tint === 'spark' ? -0.02 : 0.08;
          p.life++;
          const a = Math.max(0, 1 - p.life / p.maxLife);
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.4, p.r), 0, Math.PI * 2);
          if (p.tint === 'spark') {
            ctx.fillStyle = `rgba(255, 214, 112, ${a * 0.9})`;
          } else if (p.tint === 'mist') {
            ctx.fillStyle = `rgba(148, 206, 245, ${a * 0.45})`;
          } else {
            ctx.fillStyle = `rgba(182, 174, 162, ${a * 0.38})`;
          }
          ctx.fill();
          if (p.life >= p.maxLife) puffs.splice(i, 1);
        }
      }

    };

    const loop = createAnimationLoop(animate);
    window.addEventListener('resize', buildScene);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('click', onClick);
    buildScene();
    loop.start();

    return () => {
      window.removeEventListener('resize', buildScene);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('click', onClick);
      loop.stop();
      ctx.clearRect(0, 0, vw, vh);
      puffsRef.current = [];
    };
  }, [animationActive]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`no-print fixed inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-300 ${
        enabled ? 'opacity-95' : 'opacity-0'
      }`}
    />
  );
}
