import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface FrostParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: 'crystal' | 'dot' | 'hexagon';
  angle: number;
  rotationSpeed: number;
  swayOffset: number;
}

export default function TechBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, targetX: -1000, targetY: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let particles: FrostParticle[] = [];
    const particleCount = window.innerWidth < 768 ? 22 : 52;

    const colors = [
      'rgba(14, 165, 233, 0.42)',  // Glacier Sky
      'rgba(56, 189, 248, 0.45)',  // Frost Blue
      'rgba(2, 132, 199, 0.32)',   // Deep Ice
      'rgba(103, 232, 249, 0.45)', // Arctic Cyan
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const types: Array<'crystal' | 'dot' | 'hexagon'> = ['crystal', 'dot', 'hexagon'];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: Math.random() * 0.42 + 0.18, // Gentle winter downward drift
          size: Math.random() * 4.5 + 2.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          type: types[Math.floor(Math.random() * types.length)],
          angle: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.012,
          swayOffset: Math.random() * Math.PI * 2,
        });
      }
    };

    const drawHexagon = (context: CanvasRenderingContext2D, x: number, y: number, size: number) => {
      context.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i;
        const hX = x + size * Math.cos(angle);
        const hY = y + size * Math.sin(angle);
        if (i === 0) context.moveTo(hX, hY);
        else context.lineTo(hX, hY);
      }
      context.closePath();
      context.stroke();
    };

    const drawIceCrystal = (context: CanvasRenderingContext2D, size: number) => {
      context.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (Math.PI / 3) * i;
        const xEnd = Math.cos(a) * size;
        const yEnd = Math.sin(a) * size;
        context.moveTo(0, 0);
        context.lineTo(xEnd, yEnd);

        const bx = Math.cos(a) * (size * 0.6);
        const by = Math.sin(a) * (size * 0.6);
        const bLen = size * 0.3;
        context.moveTo(bx, by);
        context.lineTo(bx + Math.cos(a + 0.6) * bLen, by + Math.sin(a + 0.6) * bLen);
        context.moveTo(bx, by);
        context.lineTo(bx + Math.cos(a - 0.6) * bLen, by + Math.sin(a - 0.6) * bLen);
      }
      context.stroke();
    };

    let tick = 0;
    const drawFrame = (animateMotion: boolean) => {
      tick += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        if (animateMotion) {
          p1.x += p1.vx + Math.sin(tick * 0.015 + p1.swayOffset) * 0.18;
          p1.y += p1.vy;
          p1.angle += p1.rotationSpeed;

          if (p1.y > canvas.height + 16) {
            p1.y = -16;
            p1.x = Math.random() * canvas.width;
          }
          if (p1.x < -16) p1.x = canvas.width + 16;
          else if (p1.x > canvas.width + 16) p1.x = -16;
        }

        ctx.save();
        ctx.translate(p1.x, p1.y);
        ctx.rotate(p1.angle);
        ctx.strokeStyle = p1.color;
        ctx.fillStyle = p1.color;
        ctx.lineWidth = 1.1;

        if (p1.type === 'crystal') {
          drawIceCrystal(ctx, p1.size * 1.45);
        } else if (p1.type === 'hexagon') {
          drawHexagon(ctx, 0, 0, p1.size * 1.5);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p1.size * 0.75, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Frost constellation lines between nearby ice crystals
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 125;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Gentle frost attraction to cursor
        const mdx = p1.x - mouseRef.current.x;
        const mdy = p1.y - mouseRef.current.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        const mouseRange = 200;

        if (mDist < mouseRange && mDist > 0) {
          const alpha = (1 - mDist / mouseRange) * 0.35;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
          ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();

          if (animateMotion) {
            const force = (mouseRange - mDist) / mouseRange;
            p1.x -= (mdx / mDist) * force * 0.32;
            p1.y -= (mdy / mDist) * force * 0.25;
          }
        }
      }
    };

    const animate = () => {
      if (!document.hidden) {
        drawFrame(true);
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    if (prefersReducedMotion) {
      drawFrame(false);
    } else {
      animate();
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = -1000;
      mouseRef.current.targetY = -1000;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.targetX = e.touches[0].clientX;
        mouseRef.current.targetY = e.touches[0].clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('touchmove', handleTouchMove);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none select-none bg-[#f2f7fd]">
      {/* Cool Arctic Winter Frost Mist */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#edf5fd]/90 via-[#f4f8fc]/90 to-[#eef6ff]/95" />

      {/* Subtle Winter Aurora & Glacier Ambient Blooms */}
      <motion.div
        animate={{
          x: [0, 45, -25, 0],
          y: [0, 35, 60, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[-12%] left-[-6%] w-[52vw] h-[52vw] rounded-full bg-linear-to-tr from-sky-400/14 via-cyan-300/10 to-indigo-300/8 blur-[130px]"
      />

      <motion.div
        animate={{
          x: [0, -35, 40, 0],
          y: [0, 55, -25, 0],
          scale: [1, 1.08, 1.04, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-[-12%] right-[2%] w-[46vw] h-[46vw] rounded-full bg-linear-to-bl from-blue-400/10 via-sky-300/12 to-teal-300/8 blur-[130px]"
      />

      {/* Dynamic Frost Crystal Network Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full opacity-75"
      />

      {/* Frosted Blueprint Grid */}
      <div
        className="absolute inset-0 bg-transparent opacity-35 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Geometric Ice Crystal Reticle Accents */}
      <div className="absolute inset-0 opacity-45">
        <div className="absolute top-[15%] left-[8%] w-12 h-12 border-l border-t border-sky-300/70" />
        <div className="absolute top-[15%] right-[8%] w-12 h-12 border-r border-t border-sky-300/70" />
        <div className="absolute bottom-[15%] left-[8%] w-12 h-12 border-l border-b border-sky-300/70" />
        <div className="absolute bottom-[15%] right-[8%] w-12 h-12 border-r border-b border-sky-300/70" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-sky-300/25 rounded-full pointer-events-none" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-sky-300/30 rounded-full pointer-events-none"
          style={{ borderStyle: 'dashed' }}
        />
      </div>

      {/* Frost Radial Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#f3f8fd]/35 to-[#e8f2fc]/85" />
    </div>
  );
}
