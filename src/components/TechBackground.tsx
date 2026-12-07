import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';

interface TechParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  type: 'cross' | 'dot' | 'hexagon';
  angle: number;
  rotationSpeed: number;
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
    let particles: TechParticle[] = [];
    const particleCount = window.innerWidth < 768 ? 22 : 46;

    const colors = [
      'rgba(222, 59, 59, 0.28)',   // Brand Red
      'rgba(37, 99, 235, 0.28)',   // Tech Blue
      'rgba(13, 148, 136, 0.26)',  // Lab Teal
      'rgba(100, 116, 139, 0.28)', // Slate
    ];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const types: Array<'cross' | 'dot' | 'hexagon'> = ['cross', 'dot', 'hexagon'];
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.38,
          vy: (Math.random() - 0.5) * 0.38,
          size: Math.random() * 4 + 2.5,
          color: colors[Math.floor(Math.random() * colors.length)],
          type: types[Math.floor(Math.random() * types.length)],
          angle: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.01,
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

    const drawCross = (context: CanvasRenderingContext2D, size: number) => {
      context.beginPath();
      context.moveTo(-size, 0);
      context.lineTo(size, 0);
      context.moveTo(0, -size);
      context.lineTo(0, size);
      context.stroke();
    };

    const drawFrame = (animateMotion: boolean) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.1;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.1;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];

        if (animateMotion) {
          p1.x += p1.vx;
          p1.y += p1.vy;
          p1.angle += p1.rotationSpeed;

          if (p1.y < -16) p1.y = canvas.height + 16;
          else if (p1.y > canvas.height + 16) p1.y = -16;
          if (p1.x < -16) p1.x = canvas.width + 16;
          else if (p1.x > canvas.width + 16) p1.x = -16;
        }

        ctx.save();
        ctx.translate(p1.x, p1.y);
        ctx.rotate(p1.angle);
        ctx.strokeStyle = p1.color;
        ctx.fillStyle = p1.color;
        ctx.lineWidth = 1.1;

        if (p1.type === 'cross') {
          drawCross(ctx, p1.size * 1.15);
        } else if (p1.type === 'hexagon') {
          drawHexagon(ctx, 0, 0, p1.size * 1.4);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p1.size * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();

        // Tech constellation lines between nearby nodes
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 125;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(100, 116, 139, ${alpha})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Subtle node attraction to cursor
        const mdx = p1.x - mouseRef.current.x;
        const mdy = p1.y - mouseRef.current.y;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        const mouseRange = 180;

        if (mDist < mouseRange && mDist > 0) {
          const alpha = (1 - mDist / mouseRange) * 0.28;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
          ctx.strokeStyle = `rgba(222, 59, 59, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();

          if (animateMotion) {
            const force = (mouseRange - mDist) / mouseRange;
            p1.x -= (mdx / mDist) * force * 0.25;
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
    <div className="fixed inset-0 -z-30 overflow-hidden pointer-events-none select-none bg-slate-50">
      {/* Subtle Light Tech Base */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-slate-50/90 to-slate-100/80" />

      {/* Subtle Ambient Brand Blooms */}
      <motion.div
        animate={{
          x: [0, 40, -20, 0],
          y: [0, 30, 50, 0],
          scale: [1, 1.1, 0.96, 1],
        }}
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[-12%] left-[-6%] w-[52vw] h-[52vw] rounded-full bg-linear-to-tr from-brand-red/6 via-play-yellow/5 to-play-blue/5 blur-[130px]"
      />

      <motion.div
        animate={{
          x: [0, -35, 35, 0],
          y: [0, 45, -25, 0],
          scale: [1, 1.08, 1.03, 1],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 2,
        }}
        className="absolute bottom-[-12%] right-[2%] w-[46vw] h-[46vw] rounded-full bg-linear-to-bl from-play-blue/6 via-play-teal/6 to-slate-200/20 blur-[130px]"
      />

      {/* Dynamic Tech Network Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 block h-full w-full opacity-75"
      />

      {/* Engineering Blueprint Grid */}
      <div
        className="absolute inset-0 bg-transparent opacity-30 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(148, 163, 184, 0.14) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(148, 163, 184, 0.14) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
        }}
      />

      {/* Geometric Drafting Reticle Accents */}
      <div className="absolute inset-0 opacity-35">
        <div className="absolute top-[15%] left-[8%] w-12 h-12 border-l border-t border-slate-300" />
        <div className="absolute top-[15%] right-[8%] w-12 h-12 border-r border-t border-slate-300" />
        <div className="absolute bottom-[15%] left-[8%] w-12 h-12 border-l border-b border-slate-300" />
        <div className="absolute bottom-[15%] right-[8%] w-12 h-12 border-r border-b border-slate-300" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-slate-300/40 rounded-full pointer-events-none" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-slate-300/50 rounded-full pointer-events-none"
          style={{ borderStyle: 'dashed' }}
        />
      </div>

      {/* Soft Radial Vignette */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent via-slate-50/30 to-slate-200/50" />
    </div>
  );
}
