
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
}

const ParticlesCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;

    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let animationId = 0;
    let particles: Particle[] = [];

    const particleCount = 100;
    const connectionDistance = 135;
    const mouseRadius = 150;

    const mouse = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const random = (min: number, max: number) =>
      Math.random() * (max - min) + min;

    // Create particles
    const createParticles = () => {
      particles = Array.from({ length: particleCount }, () => ({
        x: random(0, width),
        y: random(0, height),
        vx: random(-0.35, 0.35),
        vy: random(-0.35, 0.35),
        radius: random(0.8, 2.2),
        opacity: random(0.25, 0.8),
      }));
    };

    // Responsive canvas
    const resizeCanvas = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      width = rect.width;
      height = rect.height;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createParticles();
    };

    // Mouse interaction
    const handleMouseMove = (event: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();

      mouse.x = event.clientX - rect.left;
      mouse.y = event.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    // Draw connecting lines
    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity =
              (1 - distance / connectionDistance) * 0.22;

            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            ctx.strokeStyle = `rgba(105, 125, 255, ${opacity})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    };

    // Draw particles
    const drawParticles = () => {
      particles.forEach((particle) => {
        // Mouse repulsion
        if (mouse.active) {
          const dx = particle.x - mouse.x;
          const dy = particle.y - mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < mouseRadius && distance > 0) {
            const force = (mouseRadius - distance) / mouseRadius;

            particle.vx += (dx / distance) * force * 0.025;
            particle.vy += (dy / distance) * force * 0.025;
          }
        }

        // Particle movement
        particle.x += particle.vx;
        particle.y += particle.vy;

        // Natural friction
        particle.vx *= 0.999;
        particle.vy *= 0.999;

        // Keep particles moving slowly
        if (Math.abs(particle.vx) < 0.08) {
          particle.vx += random(-0.015, 0.015);
        }

        if (Math.abs(particle.vy) < 0.08) {
          particle.vy += random(-0.015, 0.015);
        }

        // Boundary collision
        if (particle.x < 0 || particle.x > width) {
          particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > height) {
          particle.vy *= -1;
        }

        particle.x = Math.max(0, Math.min(width, particle.x));
        particle.y = Math.max(0, Math.min(height, particle.y));

        // Glow effect
        ctx.beginPath();
        ctx.arc(
          particle.x,
          particle.y,
          particle.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(155, 170, 255, ${particle.opacity})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#5865ff";
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      drawConnections();
      drawParticles();

      animationId = requestAnimationFrame(animate);
    };

    resizeCanvas();

    const resizeObserver = new ResizeObserver(resizeCanvas);
    resizeObserver.observe(container);

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    animate();

    // GSAP scroll animation
    const gsapContext = gsap.context(() => {
      gsap.fromTo(
        canvas,
        {
          opacity: 0,
          y: 35,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: container,
            start: "top 90%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, container);

    return () => {
      cancelAnimationFrame(animationId);

      resizeObserver.disconnect();

      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);

      gsapContext.revert();
    };
  }, []);

  return (
    <div ref={containerRef} className="particles-container">
      <canvas
        ref={canvasRef}
        className="particles-canvas"
        aria-hidden="true"
      />
    </div>
  );
};

export default ParticlesCanvas;
