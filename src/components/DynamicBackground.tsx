import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  alpha: number;
  phase: number;
}

interface Orb {
  xRatio: number;
  yRatio: number;
  radius: number;
  speedX: number;
  speedY: number;
  phase: number;
  color: string;
}

const ORBS: Orb[] = [
  { xRatio: 0.22, yRatio: 0.28, radius: 440, speedX: 0.00018, speedY: 0.00014, phase: 0, color: 'rgba(16, 185, 129, 0.16)' },
  { xRatio: 0.78, yRatio: 0.34, radius: 480, speedX: -0.00015, speedY: 0.00019, phase: 2.1, color: 'rgba(20, 184, 166, 0.13)' },
  { xRatio: 0.52, yRatio: 0.76, radius: 520, speedX: 0.00012, speedY: -0.00016, phase: 4.3, color: 'rgba(52, 211, 153, 0.11)' },
  { xRatio: 0.85, yRatio: 0.82, radius: 340, speedX: -0.0002, speedY: -0.00012, phase: 1.4, color: 'rgba(243, 238, 217, 0.055)' },
];

export function DynamicBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const createParticles = () => {
      const targetCount = Math.min(90, Math.max(38, Math.floor((width * height) / 17500)));
      const list: Particle[] = [];
      for (let i = 0; i < targetCount; i += 1) {
        const depth = 0.4 + Math.random() * 0.9;
        const x = Math.random() * width;
        const y = Math.random() * height;
        list.push({
          x,
          y,
          baseX: x,
          baseY: y,
          vx: (Math.random() - 0.5) * 0.35 * depth,
          vy: (Math.random() - 0.5) * 0.35 * depth,
          radius: 1.0 + Math.random() * 1.8 * depth,
          depth,
          alpha: 0.22 + Math.random() * 0.45,
          phase: Math.random() * Math.PI * 2,
        });
      }
      return list;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    let particles = createParticles();

    const pointer = {
      x: width * 0.5,
      y: height * 0.38,
      targetX: width * 0.5,
      targetY: height * 0.38,
      active: false,
    };

    let scrollY = window.scrollY;
    let smoothScrollY = scrollY;
    let rafId = 0;

    const onPointerMove = (event: PointerEvent) => {
      pointer.targetX = event.clientX;
      pointer.targetY = event.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetX = width * 0.5;
      pointer.targetY = height * 0.4;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onResize = () => {
      resize();
      particles = createParticles();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    const drawFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Smooth damped pointer & scroll interpolation
      pointer.x += (pointer.targetX - pointer.x) * 0.055;
      pointer.y += (pointer.targetY - pointer.y) * 0.055;
      smoothScrollY += (scrollY - smoothScrollY) * 0.08;

      const docHeight = Math.max(1, document.documentElement.scrollHeight - height);
      const scrollRatio = Math.min(1, Math.max(0, smoothScrollY / docHeight));

      // Drifting ambient aurora orbs with scroll parallax
      for (const orb of ORBS) {
        const ox =
          width * orb.xRatio +
          Math.sin(time * orb.speedX + orb.phase) * width * 0.14 +
          (pointer.x - width * 0.5) * 0.06;
        const oy =
          height * orb.yRatio +
          Math.cos(time * orb.speedY + orb.phase) * height * 0.12 -
          scrollRatio * 120 +
          (pointer.y - height * 0.5) * 0.05;

        const gradient = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.radius);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'rgba(7, 10, 9, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(ox, oy, orb.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft interactive cursor spotlight
      const spotRadius = pointer.active ? 320 : 240;
      const spotGrad = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        spotRadius,
      );
      spotGrad.addColorStop(0, pointer.active ? 'rgba(52, 211, 153, 0.13)' : 'rgba(52, 211, 153, 0.06)');
      spotGrad.addColorStop(1, 'rgba(7, 10, 9, 0)');
      ctx.fillStyle = spotGrad;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, spotRadius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle drifting perspective grid lines reacting to pointer & scroll
      const gridSize = 72;
      const offsetX = (((pointer.x - width * 0.5) * -0.025) % gridSize + gridSize) % gridSize;
      const offsetY = (((-smoothScrollY * 0.18 + (pointer.y - height * 0.5) * -0.02) % gridSize) + gridSize) % gridSize;

      ctx.strokeStyle = 'rgba(52, 211, 153, 0.042)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = offsetX; x < width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Update & draw moving particle constellation
      const rendered: { x: number; y: number; alpha: number; depth: number; r: number }[] = [];

      for (const p of particles) {
        if (!prefersReduced) {
          p.x += p.vx;
          p.y += p.vy;

          // Wrap smoothly around viewport
          if (p.x < -30) p.x = width + 30;
          if (p.x > width + 30) p.x = -30;
          if (p.y < -30) p.y = height + 30;
          if (p.y > height + 30) p.y = -30;
        }

        // Scroll parallax layer shift (wrapped safely within screen height)
        const scrollShift = (smoothScrollY * 0.14 * p.depth) % (height + 60);
        let drawY = p.y - scrollShift;
        if (drawY < -30) drawY += height + 60;
        if (drawY > height + 30) drawY -= height + 60;

        let drawX = p.x + (pointer.x - width * 0.5) * -0.018 * p.depth;
        if (drawX < -30) drawX += width + 60;
        if (drawX > width + 30) drawX -= width + 60;

        // Interactive repulsion/swirl when cursor is close
        const dx = drawX - pointer.x;
        const dy = drawY - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 0.1 && dist < 170) {
          const force = (1 - dist / 170) * 26 * p.depth;
          drawX += (dx / dist) * force;
          drawY += (dy / dist) * force;
        }

        const twinkle = prefersReduced
          ? 1
          : 0.72 + Math.sin(time * 0.0014 + p.phase) * 0.28;

        rendered.push({
          x: drawX,
          y: drawY,
          alpha: p.alpha * twinkle,
          depth: p.depth,
          r: p.radius,
        });
      }

      // Draw connecting constellation filaments
      const maxLinkDist = 135;
      for (let i = 0; i < rendered.length; i += 1) {
        const a = rendered[i];
        for (let j = i + 1; j < rendered.length; j += 1) {
          const b = rendered[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxLinkDist * maxLinkDist) {
            const dist = Math.sqrt(distSq);
            const lineAlpha = (1 - dist / maxLinkDist) * 0.18;
            ctx.strokeStyle = `rgba(52, 211, 153, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // Subtle link directly to cursor when nearby
        const pdx = a.x - pointer.x;
        const pdy = a.y - pointer.y;
        const pDist = Math.hypot(pdx, pdy);
        if (pointer.active && pDist < 175) {
          const lineAlpha = (1 - pDist / 175) * 0.3;
          ctx.strokeStyle = `rgba(110, 231, 183, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      // Draw glowing particle dots
      for (const node of rendered) {
        ctx.fillStyle = `rgba(167, 243, 208, ${node.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    rafId = window.requestAnimationFrame(drawFrame);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
