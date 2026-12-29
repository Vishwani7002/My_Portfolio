
import { useEffect, useRef } from "react";

function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrame;
    let stars = [];
    let shootingStars = [];
    let frame = 0;

    const pointer = {
      x: -1000,
      y: -1000,
      active: false,
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    function createStars() {
      const count = Math.min(
        220,
        Math.floor((width * height) / 6500)
      );

      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.4 + 0.3,
        opacity: Math.random() * 0.55 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.015 + 0.003,
        vx: 0,
        vy: 0,
      }));
    }

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      createStars();
    }

    function handlePointerMove(event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function handlePointerLeave() {
      pointer.active = false;
    }

    function createShootingStar() {
      shootingStars.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.45,
        length: Math.random() * 100 + 70,
        speed: Math.random() * 7 + 5,
        angle: Math.PI / 4,
        opacity: 1,
        life: 1,
      });
    }

    function drawShootingStars() {
      shootingStars.forEach((star, index) => {
        const tailX =
          star.x - Math.cos(star.angle) * star.length;

        const tailY =
          star.y - Math.sin(star.angle) * star.length;

        const gradient = ctx.createLinearGradient(
          tailX,
          tailY,
          star.x,
          star.y
        );

        gradient.addColorStop(0, "rgba(198,168,117,0)");
        gradient.addColorStop(1, `rgba(242,239,232,${star.opacity})`);

        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(star.x, star.y);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.3;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#C6A875";
        ctx.stroke();

        ctx.shadowBlur = 0;

        star.x += Math.cos(star.angle) * star.speed;
        star.y += Math.sin(star.angle) * star.speed;
        star.life -= 0.012;
        star.opacity = Math.max(0, star.life);

        if (star.life <= 0) {
          shootingStars.splice(index, 1);
        }
      });
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      frame++;

      // Occasionally create a shooting star.
      if (frame % 190 === 0 && Math.random() > 0.35) {
        createShootingStar();
      }

      stars.forEach((star) => {
        star.phase += star.speed;

        // Natural twinkling effect.
        let opacity =
          star.opacity *
          (0.7 + Math.sin(star.phase) * 0.3);

        if (pointer.active) {
          const dx = star.x - pointer.x;
          const dy = star.y - pointer.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const radius = 115;

          if (distance < radius && distance > 0) {
            const force = (radius - distance) / radius;

            star.vx += (dx / distance) * force * 0.9;
            star.vy += (dy / distance) * force * 0.9;

            opacity *= Math.max(0, 1 - force * 1.5);
          }
        }

        star.x += star.vx;
        star.y += star.vy;

        star.vx *= 0.92;
        star.vy *= 0.92;

        star.x = Math.max(0, Math.min(width, star.x));
        star.y = Math.max(0, Math.min(height, star.y));

        ctx.beginPath();
        ctx.arc(
          star.x,
          star.y,
          star.radius,
          0,
          Math.PI * 2
        );

        ctx.fillStyle = `rgba(242,239,232,${opacity})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = "rgba(198,168,117,0.5)";
        ctx.fill();
      });

      drawShootingStars();

      if (!reducedMotion) {
        animationFrame = requestAnimationFrame(draw);
      }
    }

    resizeCanvas();
    draw();

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="starfield"
      aria-hidden="true"
    />
  );
}

export default Starfield;

