import { useEffect, useRef } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

interface Snowflake {
  x: number;
  y: number;
  size: number;
  depth: number; // 0.35 (far) .. 1.0 (near)
  speedY: number;
  windBase: number;
  swayAmp: number;
  swayFreq: number;
  swayPhase: number;
  rotation: number;
  rotationSpeed: number;
  opacity: number;
  isCrystal: boolean;
}

function createSoftFlakeSprite(colorRgb: string): HTMLCanvasElement {
  const size = 32;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d');
  if (!ctx) return off;
  const half = size / 2;
  const grad = ctx.createRadialGradient(half, half, 0, half, half, half);
  grad.addColorStop(0, `rgba(${colorRgb}, 1)`);
  grad.addColorStop(0.45, `rgba(${colorRgb}, 0.65)`);
  grad.addColorStop(1, `rgba(${colorRgb}, 0)`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return off;
}

function createCrystalSprite(colorRgb: string): HTMLCanvasElement {
  const size = 48;
  const off = document.createElement('canvas');
  off.width = size;
  off.height = size;
  const ctx = off.getContext('2d');
  if (!ctx) return off;

  const half = size / 2;
  ctx.translate(half, half);
  ctx.strokeStyle = `rgba(${colorRgb}, 0.92)`;
  ctx.lineCap = 'round';
  ctx.lineWidth = 1.6;

  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    // Main branch
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -18);
    ctx.stroke();
    // Side crystalline barbs
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.lineTo(-4.5, -13);
    ctx.moveTo(0, -9);
    ctx.lineTo(4.5, -13);
    ctx.moveTo(0, -13.5);
    ctx.lineTo(-3, -16.5);
    ctx.moveTo(0, -13.5);
    ctx.lineTo(3, -16.5);
    ctx.stroke();
    ctx.restore();
  }

  return off;
}

export function ChristmasSnowfall({ enabled = true }: { enabled?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { isDark } = useTheme();

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colorRgb = isDark ? '240, 249, 255' : '125, 211, 252';
    const softSprite = createSoftFlakeSprite(colorRgb);
    const crystalSprite = createCrystalSprite(colorRgb);

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const flakeCount = width < 640 ? 48 : 85;
    const spawnFlake = (randomY: boolean): Snowflake => {
      const depth = 0.35 + Math.random() * 0.65;
      const isCrystal = depth > 0.68 && Math.random() < 0.35;
      const size = isCrystal
        ? 10 + depth * 10
        : 3.5 + depth * 6.5;

      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -size - Math.random() * 30,
        size,
        depth,
        speedY: 18 + depth * 38, // pixels per second (gentle, floaty)
        windBase: 6 + depth * 12, // subtle rightward winter breeze
        swayAmp: 10 + depth * 18,
        swayFreq: 0.45 + Math.random() * 0.6,
        swayPhase: Math.random() * Math.PI * 2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.6,
        opacity: (0.25 + depth * 0.55) * (isDark ? 1 : 0.85),
        isCrystal,
      };
    };

    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () =>
      spawnFlake(true),
    );

    let lastTime = performance.now();

    const render = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!document.hidden) {
        ctx.clearRect(0, 0, width, height);

        const globalGust = Math.sin(now * 0.00035) * 8;

        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          f.swayPhase += f.swayFreq * dt;
          f.y += f.speedY * dt;
          f.x +=
            (f.windBase + globalGust * f.depth + Math.cos(f.swayPhase) * f.swayAmp) *
            dt;
          f.rotation += f.rotationSpeed * dt;

          if (f.y > height + f.size) {
            flakes[i] = spawnFlake(false);
            continue;
          }
          if (f.x > width + f.size) f.x = -f.size;
          if (f.x < -f.size) f.x = width + f.size;

          ctx.globalAlpha = f.opacity;

          if (f.isCrystal) {
            ctx.save();
            ctx.translate(f.x, f.y);
            ctx.rotate(f.rotation);
            ctx.drawImage(crystalSprite, -f.size / 2, -f.size / 2, f.size, f.size);
            ctx.restore();
          } else {
            ctx.drawImage(
              softSprite,
              f.x - f.size / 2,
              f.y - f.size / 2,
              f.size,
              f.size,
            );
          }
        }

        ctx.globalAlpha = 1;
      }

      animationFrameId = window.requestAnimationFrame(render);
    };

    animationFrameId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled, isDark]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}
