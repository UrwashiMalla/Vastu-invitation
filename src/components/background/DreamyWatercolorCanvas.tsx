import React, { useEffect, useRef } from 'react';
import { MotionValue } from 'motion/react';

interface DreamyWatercolorCanvasProps {
  scrollProgress: MotionValue<number>;
}

interface Butterfly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  wingPhase: number;
  wingSpeed: number;
  angle: number;
  bodyColor: string;
  edgeColor: string;
  glowColor: string;
  depth: number;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  rotSpeed: number;
  flip: number;
  flipSpeed: number;
  color: string;
  alpha: number;
}

interface LightMote {
  x: number;
  y: number;
  r: number;
  alpha: number;
  pulseOffset: number;
  vx: number;
  vy: number;
  color: string;
}

interface CursorSparkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  isPetal: boolean;
  rot: number;
}

export const DreamyWatercolorCanvas: React.FC<DreamyWatercolorCanvasProps> = ({
  scrollProgress,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const nextW = window.innerWidth;
      const nextH = window.innerHeight;
      if (width > 0 && Math.abs(nextW - width) < 2 && Math.abs(nextH - height) < 90) {
        return;
      }
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = nextW;
      height = nextH;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const butterflyThemes = [
      { body: 'rgba(255, 248, 237, 0.96)', edge: 'rgba(198, 155, 80, 0.72)', glow: 'rgba(255, 240, 191, 0.78)' },
      { body: 'rgba(253, 242, 244, 0.94)', edge: 'rgba(218, 134, 154, 0.65)', glow: 'rgba(248, 221, 227, 0.78)' },
      { body: 'rgba(239, 248, 242, 0.94)', edge: 'rgba(126, 182, 147, 0.65)', glow: 'rgba(221, 239, 226, 0.75)' },
      { body: 'rgba(238, 246, 252, 0.94)', edge: 'rgba(132, 178, 214, 0.68)', glow: 'rgba(220, 236, 247, 0.78)' },
    ];

    const butterflies: Butterfly[] = Array.from({ length: 6 }).map((_, i) => {
      const theme = butterflyThemes[i % butterflyThemes.length];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.35) * 0.5 + 0.14,
        vy: -(0.25 + Math.random() * 0.4),
        size: 8 + Math.random() * 7,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: 0.11 + Math.random() * 0.08,
        angle: -0.35 + (Math.random() - 0.5) * 0.45,
        bodyColor: theme.body,
        edgeColor: theme.edge,
        glowColor: theme.glow,
        depth: 0.5 + Math.random() * 0.8,
      };
    });

    const petalColors = ['#F8DDE3', '#F9DCC4', '#FFF0BF', '#DDEFE2', '#DCECF7', '#EAE0F5'];
    const petals: Petal[] = Array.from({ length: 12 }).map((_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.3) * 0.55,
      vy: 0.48 + Math.random() * 0.7,
      size: 6 + Math.random() * 7,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      flip: Math.random() * Math.PI,
      flipSpeed: 0.02 + Math.random() * 0.025,
      color: petalColors[i % petalColors.length],
      alpha: 0.55 + Math.random() * 0.35,
    }));

    const motes: LightMote[] = Array.from({ length: 40 }).map((_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.4 + Math.random() * 3,
      alpha: 0.3 + Math.random() * 0.5,
      pulseOffset: i * 0.7,
      vx: (Math.random() - 0.5) * 0.2,
      vy: -(0.1 + Math.random() * 0.22),
      color: i % 3 === 0 ? '#FFF0BF' : i % 3 === 1 ? '#FFF8ED' : '#F9DCC4',
    }));

    // Interactive pointer parallax & cursor petal/sparkle trail
    const pointer = { x: width / 2, y: height / 2, targetX: 0, targetY: 0, smoothX: 0, smoothY: 0 };
    const sparkles: CursorSparkle[] = [];
    let lastSparkleTime = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.targetX = (e.clientX / Math.max(width, 1) - 0.5) * 28;
      pointer.targetY = (e.clientY / Math.max(height, 1) - 0.5) * 20;

      if (prefersReducedMotion) return;
      const now = performance.now();
      if (now - lastSparkleTime > 55 && sparkles.length < 48) {
        lastSparkleTime = now;
        sparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.9,
          vy: -0.4 - Math.random() * 0.8,
          life: 0,
          maxLife: 45 + Math.random() * 25,
          size: 3 + Math.random() * 4,
          color: petalColors[Math.floor(Math.random() * petalColors.length)],
          isPetal: Math.random() > 0.45,
          rot: Math.random() * Math.PI * 2,
        });
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReducedMotion) return;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI * 2) / 8 + Math.random() * 0.4;
        const spd = 1.1 + Math.random() * 1.4;
        sparkles.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd - 0.5,
          life: 0,
          maxLife: 55 + Math.random() * 20,
          size: 4 + Math.random() * 4,
          color: petalColors[i % petalColors.length],
          isPetal: i % 2 === 0,
          rot: Math.random() * Math.PI * 2,
        });
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    let animId = 0;
    let time = 0;

    const drawButterfly = (b: Butterfly, scrollOffset: number) => {
      const flap = 0.22 + Math.abs(Math.sin(b.wingPhase)) * 0.78;
      const renderY =
        (((b.y - scrollOffset * 180 * b.depth) % (height + 80)) + (height + 80)) % (height + 80) - 40;

      ctx.save();
      ctx.translate(b.x + pointer.smoothX * 0.4 * b.depth, renderY + pointer.smoothY * 0.3);
      ctx.rotate(b.angle);

      const aura = ctx.createRadialGradient(0, 0, 1, 0, 0, b.size * 2.5);
      aura.addColorStop(0, b.glowColor);
      aura.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(0, 0, b.size * 2.5, 0, Math.PI * 2);
      ctx.fill();

      // Delicate butterfly wings
      [-1, 1].forEach((side) => {
        ctx.save();
        ctx.scale(side * flap, 1);
        ctx.fillStyle = b.bodyColor;
        ctx.strokeStyle = b.edgeColor;
        ctx.lineWidth = 0.8;

        // Forewing
        ctx.beginPath();
        ctx.moveTo(0, -1);
        ctx.bezierCurveTo(b.size * 0.5, -b.size * 1.15, b.size * 1.35, -b.size * 0.65, b.size * 1.05, b.size * 0.05);
        ctx.bezierCurveTo(b.size * 0.7, b.size * 0.25, b.size * 0.2, b.size * 0.15, 0, 0);
        ctx.fill();
        ctx.stroke();

        // Hindwing
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(b.size * 0.85, b.size * 0.12, b.size * 0.95, b.size * 0.95, b.size * 0.22, b.size * 0.85);
        ctx.bezierCurveTo(b.size * 0.05, b.size * 0.6, 0, b.size * 0.3, 0, 0);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      });

      // Slender body & antennae
      ctx.strokeStyle = 'rgba(109, 90, 148, 0.65)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(0, -b.size * 0.45);
      ctx.lineTo(0, b.size * 0.45);
      ctx.stroke();

      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(0, -b.size * 0.42);
      ctx.quadraticCurveTo(-b.size * 0.22, -b.size * 0.75, -b.size * 0.35, -b.size * 0.78);
      ctx.moveTo(0, -b.size * 0.42);
      ctx.quadraticCurveTo(b.size * 0.22, -b.size * 0.75, b.size * 0.35, -b.size * 0.78);
      ctx.stroke();

      ctx.restore();
    };

    const renderFrame = () => {
      const progress = scrollProgress.get();
      if (!prefersReducedMotion) {
        time += 0.016;
        pointer.smoothX += (pointer.targetX - pointer.smoothX) * 0.05;
        pointer.smoothY += (pointer.targetY - pointer.smoothY) * 0.05;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Painterly Warm Ivory & Pastel Sky Gradient evolving naturally across the 7 story chapters
      const skyGrad = ctx.createLinearGradient(0, 0, width, height);
      if (progress < 0.2) {
        // Scene 1-2: Warm Ivory -> Pastel Yellow -> Blush Pink
        skyGrad.addColorStop(0, '#FFF8ED');
        skyGrad.addColorStop(0.35, '#FFF0BF');
        skyGrad.addColorStop(0.7, '#F8DDE3');
        skyGrad.addColorStop(1, '#F9DCC4');
      } else if (progress < 0.45) {
        // Scene 2-3: Blush Pink -> Peach -> Pastel Yellow
        skyGrad.addColorStop(0, '#FFF8ED');
        skyGrad.addColorStop(0.3, '#F8DDE3');
        skyGrad.addColorStop(0.65, '#F9DCC4');
        skyGrad.addColorStop(1, '#FFF0BF');
      } else if (progress < 0.72) {
        // Scene 4-5: Mint Green -> Sky Blue -> Warm Ivory
        skyGrad.addColorStop(0, '#FFF8ED');
        skyGrad.addColorStop(0.32, '#DDEFE2');
        skyGrad.addColorStop(0.68, '#DCECF7');
        skyGrad.addColorStop(1, '#FFF8ED');
      } else {
        // Scene 6-7: Blush Pink -> Soft Lavender -> Warm Ivory & Peach Sanctuary
        skyGrad.addColorStop(0, '#FFF8ED');
        skyGrad.addColorStop(0.34, '#F8DDE3');
        skyGrad.addColorStop(0.66, '#EAE0F5');
        skyGrad.addColorStop(1, '#F9DCC4');
      }
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Soft Sunlit Watercolor Cloud Blooms
      const cloudShiftY = progress * height * 0.35;
      const clouds = [
        { x: width * 0.18, y: height * 0.16 - cloudShiftY * 0.3, r: Math.max(width, height) * 0.38, c1: 'rgba(255, 248, 237, 0.9)', c2: 'rgba(255, 248, 237, 0)' },
        { x: width * 0.78, y: height * 0.24 - cloudShiftY * 0.4, r: Math.max(width, height) * 0.36, c1: 'rgba(249, 220, 196, 0.52)', c2: 'rgba(249, 220, 196, 0)' },
        { x: width * 0.5, y: height * 0.55 - cloudShiftY * 0.2, r: Math.max(width, height) * 0.44, c1: 'rgba(248, 221, 227, 0.48)', c2: 'rgba(248, 221, 227, 0)' },
        { x: width * 0.25, y: height * 0.85 - cloudShiftY * 0.35, r: Math.max(width, height) * 0.38, c1: 'rgba(221, 239, 226, 0.52)', c2: 'rgba(221, 239, 226, 0)' },
        { x: width * 0.85, y: height * 0.92 - cloudShiftY * 0.45, r: Math.max(width, height) * 0.34, c1: 'rgba(220, 236, 247, 0.52)', c2: 'rgba(220, 236, 247, 0)' },
      ];

      clouds.forEach((cl, i) => {
        const breathe = Math.sin(time * 0.4 + i) * 18;
        const g = ctx.createRadialGradient(
          cl.x + breathe + pointer.smoothX * 0.35,
          cl.y + pointer.smoothY * 0.25,
          10,
          cl.x,
          cl.y,
          cl.r
        );
        g.addColorStop(0, cl.c1);
        g.addColorStop(1, cl.c2);
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      });

      // 3. Ethereal Diagonal Sunbeams
      ctx.save();
      const beamAlpha = 0.14 + Math.sin(time * 0.6) * 0.04;
      const beamGrad = ctx.createLinearGradient(0, 0, width * 0.75, height * 0.75);
      beamGrad.addColorStop(0, `rgba(255, 251, 235, ${beamAlpha + 0.12})`);
      beamGrad.addColorStop(0.5, `rgba(253, 230, 246, ${beamAlpha * 0.6})`);
      beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(width * 0.42, 0);
      ctx.lineTo(width * 0.88, height);
      ctx.lineTo(width * 0.22, height);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 4. Soft Golden/Pastel Light Motes
      motes.forEach((m) => {
        if (!prefersReducedMotion) {
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -20) {
            m.y = height + 20;
            m.x = Math.random() * width;
          }
          if (m.x < -20) m.x = width + 20;
          if (m.x > width + 20) m.x = -20;
        }
        const renderY = (((m.y - progress * 140) % (height + 40)) + (height + 40)) % (height + 40) - 20;
        const pulse = 0.65 + 0.35 * Math.sin(time * 2 + m.pulseOffset);
        ctx.save();
        ctx.globalAlpha = m.alpha * pulse;
        ctx.fillStyle = m.color;
        ctx.shadowColor = m.color;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(m.x, renderY, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 6. Drifting Sakura Petals
      petals.forEach((p) => {
        if (!prefersReducedMotion) {
          p.y += p.vy;
          p.x += Math.sin(p.y * 0.012 + p.flip) * 0.6 + p.vx;
          p.rot += p.rotSpeed;
          p.flip += p.flipSpeed;
          if (p.y > height + 25) {
            p.y = -25;
            p.x = Math.random() * width;
          }
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(1, Math.sin(p.flip));
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.45, p.size * 0.85, p.size * 0.75, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.75, -p.size * 0.85, -p.size * 0.45, 0, -p.size);
        ctx.fill();
        ctx.restore();
      });

      // 7. Interactive Cursor Sparkles & Blossoms
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.life += 1;
        if (sp.life >= sp.maxLife) {
          sparkles.splice(i, 1);
          continue;
        }
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.rot += 0.05;
        const fade = 1 - sp.life / sp.maxLife;
        ctx.save();
        ctx.translate(sp.x, sp.y);
        ctx.rotate(sp.rot);
        ctx.globalAlpha = fade * 0.85;
        ctx.fillStyle = sp.color;
        if (sp.isPetal) {
          ctx.beginPath();
          ctx.moveTo(0, -sp.size);
          ctx.bezierCurveTo(sp.size * 0.8, -sp.size * 0.4, sp.size * 0.8, sp.size * 0.7, 0, sp.size);
          ctx.bezierCurveTo(-sp.size * 0.8, sp.size * 0.7, -sp.size * 0.8, -sp.size * 0.4, 0, -sp.size);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, sp.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 8. Fluttering Luminous Butterflies
      butterflies.forEach((b) => {
        if (!prefersReducedMotion) {
          b.wingPhase += b.wingSpeed;
          b.x += b.vx + Math.sin(time * 1.4 + b.wingPhase * 0.1) * 0.35;
          b.y += b.vy;
          if (b.y < -40) {
            b.y = height + 40;
            b.x = Math.random() * width;
          }
          if (b.x > width + 40) b.x = -40;
          if (b.x < -40) b.x = width + 40;
        }
        drawButterfly(b, progress);
      });

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    const unsubscribeScroll = prefersReducedMotion
      ? scrollProgress.on('change', () => renderFrame())
      : undefined;

    return () => {
      cancelAnimationFrame(animId);
      if (unsubscribeScroll) unsubscribeScroll();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [scrollProgress]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" />
      <div
        className="absolute inset-0 opacity-35 mix-blend-soft-light"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(255,248,237,0.7) 0%, transparent 52%), radial-gradient(circle at 80% 80%, rgba(248,221,227,0.45) 0%, transparent 55%)',
        }}
      />
    </div>
  );
};
