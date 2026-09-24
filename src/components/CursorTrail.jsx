import { useEffect, useRef } from "react";

export default function CursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let lastX = null;
    let lastY = null;
    let sparkles = [];
    let trail = [];

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };

    const addSparkle = (x, y) => {
      sparkles.push({
        x,
        y,
        size: Math.random() * 1.2 + 0.7,
        life: 1,
        decay: Math.random() * 0.014 + 0.012,
        driftX: (Math.random() - 0.5) * 0.45,
        driftY: (Math.random() - 0.5) * 0.45,
        phase: Math.random() * Math.PI * 2,
      });
    };

    const handleMouseMove = (event) => {
      if (lastX === null) {
        lastX = event.clientX;
        lastY = event.clientY;
      }

      const distance = Math.hypot(event.clientX - lastX, event.clientY - lastY);
      const count = Math.min(2, Math.max(1, Math.ceil(distance / 18)));

      for (let index = 1; index <= count; index += 1) {
        const progress = index / count;
        addSparkle(
          lastX + (event.clientX - lastX) * progress,
          lastY + (event.clientY - lastY) * progress,
        );
      }

      if (distance > 2) {
        addSparkle(
          event.clientX + (Math.random() - 0.5) * 8,
          event.clientY + (Math.random() - 0.5) * 8,
        );
      }

      lastX = event.clientX;
      lastY = event.clientY;
      trail.push({ x: event.clientX, y: event.clientY, life: 1 });
      trail = trail.slice(-18);
      sparkles = sparkles.slice(-120);
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      trail = trail.filter((point) => point.life > 0.02);
      trail.forEach((point) => {
        point.life -= 0.09;
      });

      if (trail.length > 1) {
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.shadowColor = "rgba(96, 165, 250, 0.25)";
        ctx.shadowBlur = 3;
        for (let index = 1; index < trail.length; index += 1) {
          const previous = trail[index - 1];
          const point = trail[index];
          const opacity = Math.min(previous.life, point.life) * 0.24;
          ctx.beginPath();
          ctx.moveTo(previous.x, previous.y);
          ctx.lineTo(point.x, point.y);
          ctx.strokeStyle = `rgba(147, 197, 253, ${opacity})`;
          ctx.stroke();
        }
        ctx.shadowBlur = 0;
      }

      sparkles = sparkles.filter((sparkle) => sparkle.life > 0.02);
      sparkles.forEach((sparkle) => {
        sparkle.life -= sparkle.decay;
        sparkle.x += sparkle.driftX;
        sparkle.y += sparkle.driftY;
        sparkle.phase += 0.12;

        const pulse = 0.7 + Math.sin(sparkle.phase) * 0.3;
        const alpha = sparkle.life * pulse;
        const glow = ctx.createRadialGradient(
          sparkle.x,
          sparkle.y,
          0,
          sparkle.x,
          sparkle.y,
          sparkle.size * 4,
        );
        glow.addColorStop(0, `rgba(255, 255, 255, ${alpha * 0.8})`);
        glow.addColorStop(0.35, `rgba(147, 197, 253, ${alpha * 0.6})`);
        glow.addColorStop(0.65, `rgba(37, 99, 235, ${alpha * 0.35})`);
        glow.addColorStop(1, "rgba(37, 99, 235, 0)");

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(sparkle.x, sparkle.y, sparkle.size * 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.7})`;
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(sparkle.x - sparkle.size * 2.5, sparkle.y);
        ctx.lineTo(sparkle.x + sparkle.size * 2.5, sparkle.y);
        ctx.moveTo(sparkle.x, sparkle.y - sparkle.size * 2.5);
        ctx.lineTo(sparkle.x, sparkle.y + sparkle.size * 2.5);
        ctx.stroke();
      });

      ctx.restore();
      animationFrameId = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", resize);
    draw();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
    return null; // hide on mobile
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9998]"
    />
  );
}
