import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  maxLife: number;
  life: number;
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let mouse = { x: -1000, y: -1000, active: false };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Initial random floating golden dust particles
    const initGoldDust = () => {
      particles = [];
      const count = Math.min(60, Math.floor(window.innerWidth / 25));
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: -Math.random() * 0.6 - 0.1,
          size: Math.random() * 2 + 0.5,
          color: "223, 202, 171", // gold-light
          alpha: Math.random() * 0.6 + 0.1,
          decay: 0.0001,
          maxLife: 1000,
          life: Math.random() * 800,
        });
      }
    };

    initGoldDust();

    // Generate mist puff rising from bottom
    const addMistPuff = () => {
      // 20% chance to emit per tick
      if (Math.random() > 0.15) return;
      
      const xOrigin = canvas.width * 0.2 + Math.random() * (canvas.width * 0.6);
      particles.push({
        x: xOrigin,
        y: canvas.height + 20,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -Math.random() * 0.8 - 0.4,
        size: Math.random() * 60 + 40,
        color: Math.random() > 0.7 ? "197, 168, 128" : "30, 25, 20", // gold or dark carbon mist
        alpha: Math.random() * 0.08 + 0.02,
        decay: Math.random() * 0.002 + 0.001,
        maxLife: 500,
        life: 0,
      });
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      // Spawn a few custom scent particles in mouse wake
      if (Math.random() > 0.5) {
        particles.push({
          x: mouse.x,
          y: mouse.y,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          size: Math.random() * 1.5 + 0.5,
          color: "197, 168, 128", // core gold
          alpha: 0.8,
          decay: 0.015,
          maxLife: 80,
          life: 0,
        });
      }
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      addMistPuff();

      // Process particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        
        // Progress life
        p.life += 1;
        
        // Drift movement
        p.x += p.vx;
        p.y += p.vy;

        // Interactive gravity from cursor
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            const force = (180 - dist) / 180;
            // Guide particles gently with mouse flow
            p.vx += (dx / dist) * force * 0.04;
            p.vy += (dy / dist) * force * 0.04;
          }
        }

        // Apply decay to alpha or shrink size slightly
        let currentAlpha = p.alpha;
        if (p.maxLife) {
          const ratio = p.life / p.maxLife;
          currentAlpha = p.alpha * (1 - ratio);
        } else {
          currentAlpha -= p.decay;
        }

        // Draw particle
        if (currentAlpha > 0) {
          ctx.beginPath();
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
          gradient.addColorStop(0, `rgba(${p.color}, ${currentAlpha})`);
          gradient.addColorStop(1, `rgba(${p.color}, 0)`);
          ctx.fillStyle = gradient;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }

        // Remove dead particles
        const isOutOfScreen = p.y < -100 || p.x < -100 || p.x > canvas.width + 100;
        const isExpired = p.maxLife ? p.life >= p.maxLife : currentAlpha <= 0;
        if (isOutOfScreen || isExpired) {
          // Re-spawn bottom floating dust to keep a baseline, or just drop
          if (p.size < 5 && !p.maxLife) {
            p.x = Math.random() * canvas.width;
            p.y = canvas.height + 10;
            p.vx = (Math.random() - 0.5) * 0.4;
            p.vy = -Math.random() * 0.6 - 0.1;
            p.life = 0;
            p.alpha = Math.random() * 0.5 + 0.1;
          } else {
            particles.splice(i, 1);
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-10 select-none"
      id="aroma-canvas"
    />
  );
}
