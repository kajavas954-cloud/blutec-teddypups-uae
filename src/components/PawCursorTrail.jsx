import React, { useEffect, useRef } from "react";

export default function PawCursorTrail() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const paws = [];
    let lastX = null;
    let lastY = null;
    let stepCount = 0;
    const minDistance = 32; // Comfortable step spacing

    let mouseX = -100;
    let mouseY = -100;
    let cursorX = -100;
    let cursorY = -100;
    let isHoveringInteractive = false;
    let isMouseOnScreen = false;

    // Helper to draw a cute, organic puppy paw
    const drawPuppyPaw = (ctx, x, y, angle, scale, opacity, isLead = false, isHover = false) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.scale(scale, scale);
      ctx.globalAlpha = Math.max(0, Math.min(1, opacity));

      if (isLead) {
        // --- LEAD CURSOR PAW (Cute, crisp cartoon puppy paw) ---
        // Normal: warm caramel terracotta with chocolate border
        // Hover: black paw with vibrant yellow border (size stays constant, does NOT become big)
        const mainFill = isHover ? "#14100D" : "#C67D5A";
        const outlineStroke = isHover ? "#FFD026" : "#3A1B0E";
        const highlightFill = isHover ? "#2C221C" : "#E5A483";
        const strokeWidth = isHover ? 2.0 : 1.6;

        // Soft drop shadow / glow
        ctx.shadowColor = isHover ? "rgba(255, 208, 38, 0.42)" : "rgba(43, 22, 12, 0.18)";
        ctx.shadowBlur = isHover ? 7 : 6;
        ctx.shadowOffsetY = isHover ? 1 : 2;

        // 1. Main Palm Pad (smooth tri-lobed puppy pad)
        ctx.beginPath();
        ctx.moveTo(0, -2);
        ctx.bezierCurveTo(6, -3, 10, 1, 9, 6);
        ctx.bezierCurveTo(8, 10, 3, 11, 0, 9.5);
        ctx.bezierCurveTo(-3, 11, -8, 10, -9, 6);
        ctx.bezierCurveTo(-10, 1, -6, -3, 0, -2);
        ctx.closePath();

        ctx.fillStyle = mainFill;
        ctx.fill();
        ctx.lineWidth = strokeWidth;
        ctx.strokeStyle = outlineStroke;
        ctx.stroke();

        // Subtle inner soft highlight on palm pad
        ctx.shadowColor = "transparent"; // Disable shadow for highlights
        ctx.beginPath();
        ctx.ellipse(0, 3.5, 5, 3.2, 0, 0, Math.PI * 2);
        ctx.fillStyle = highlightFill;
        ctx.fill();

        // 2. Four Cute Rounded Toe Beans
        const leadToes = [
          { x: -7.5, y: -7.5, rx: 2.8, ry: 3.8, rot: -0.32 },
          { x: -2.7, y: -11.5, rx: 3.1, ry: 4.2, rot: -0.08 },
          { x: 2.7, y: -11.5, rx: 3.1, ry: 4.2, rot: 0.08 },
          { x: 7.5, y: -7.5, rx: 2.8, ry: 3.8, rot: 0.32 },
        ];

        leadToes.forEach((t) => {
          ctx.beginPath();
          ctx.ellipse(t.x, t.y, t.rx, t.ry, t.rot, 0, Math.PI * 2);
          ctx.fillStyle = mainFill;
          ctx.fill();
          ctx.lineWidth = strokeWidth * 0.9;
          ctx.strokeStyle = outlineStroke;
          ctx.stroke();

          // Toe highlight dot
          ctx.beginPath();
          ctx.ellipse(t.x, t.y + 0.3, t.rx * 0.55, t.ry * 0.55, t.rot, 0, Math.PI * 2);
          ctx.fillStyle = highlightFill;
          ctx.fill();
        });
      } else {
        // --- TRAIL FOOTPRINTS (Delicate, soft sandy impressions) ---
        // Light, soft, translucent dust color - NO harsh outline!
        ctx.fillStyle = "#C88E68";

        // Main palm pad
        ctx.beginPath();
        ctx.moveTo(0, -1.8);
        ctx.bezierCurveTo(5.5, -2.8, 9, 0.8, 8, 5.5);
        ctx.bezierCurveTo(7.2, 9, 2.8, 9.8, 0, 8.5);
        ctx.bezierCurveTo(-2.8, 9.8, -7.2, 9, -8, 5.5);
        ctx.bezierCurveTo(-9, 0.8, -5.5, -2.8, 0, -1.8);
        ctx.closePath();
        ctx.fill();

        // Four toe beans
        const trailToes = [
          { x: -6.8, y: -6.5, rx: 2.3, ry: 3.2, rot: -0.32 },
          { x: -2.4, y: -10, rx: 2.6, ry: 3.6, rot: -0.08 },
          { x: 2.4, y: -10, rx: 2.6, ry: 3.6, rot: 0.08 },
          { x: 6.8, y: -6.5, rx: 2.3, ry: 3.2, rot: 0.32 },
        ];

        trailToes.forEach((t) => {
          ctx.beginPath();
          ctx.ellipse(t.x, t.y, t.rx, t.ry, t.rot, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      ctx.restore();
    };

    const handleMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isMouseOnScreen = true;

      if (lastX === null) {
        lastX = mouseX;
        lastY = mouseY;
        cursorX = mouseX;
        cursorY = mouseY;
        return;
      }

      const dx = mouseX - lastX;
      const dy = mouseY - lastY;
      const dist = Math.hypot(dx, dy);

      if (dist >= minDistance) {
        const angle = Math.atan2(dy, dx) + Math.PI / 2;
        stepCount++;

        // Alternating walking footsteps (slight left/right stagger)
        const isRight = stepCount % 2 === 0;
        const sideOffset = isRight ? 9 : -9;
        const perpX = Math.cos(angle - Math.PI / 2) * sideOffset;
        const perpY = Math.sin(angle - Math.PI / 2) * sideOffset;

        paws.push({
          x: mouseX + perpX,
          y: mouseY + perpY,
          angle: angle + (isRight ? 0.08 : -0.08),
          scale: 0.85, // Daintier, softer footprint size
          opacity: 0.28, // Soft translucent sandy print (NOT dark!)
          createdAt: performance.now(),
          lifespan: 1400, // Gently dissolves over 1.4s
        });

        lastX = mouseX;
        lastY = mouseY;
      }
    };

    const handleMouseLeave = () => {
      isMouseOnScreen = false;
    };

    const handleMouseEnter = () => {
      isMouseOnScreen = true;
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target || !(target instanceof Element)) {
        isHoveringInteractive = false;
        return;
      }

      if (
        target.closest("a") ||
        target.closest("button") ||
        target.closest("input") ||
        target.closest("textarea") ||
        target.closest("select") ||
        target.closest("label") ||
        target.closest("[role='button']") ||
        target.closest("[tabindex]") ||
        target.closest(".door-unit") ||
        target.closest(".door-card") ||
        target.closest(".door-column") ||
        target.closest(".puppy-slot") ||
        target.closest(".photo-card") ||
        target.closest(".btn-pill") ||
        target.closest(".faq-note-card") ||
        target.closest(".faq-item-header")
      ) {
        isHoveringInteractive = true;
        return;
      }

      try {
        const computed = window.getComputedStyle(target);
        isHoveringInteractive = computed.cursor === "pointer";
      } catch {
        isHoveringInteractive = false;
      }
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Crisp direct tracking so custom paw replaces native cursor without lag
      cursorX += (mouseX - cursorX) * 0.75;
      cursorY += (mouseY - cursorY) * 0.75;

      // Draw and fade walking footprints
      for (let i = paws.length - 1; i >= 0; i--) {
        const p = paws[i];
        const age = now - p.createdAt;
        if (age >= p.lifespan) {
          paws.splice(i, 1);
          continue;
        }

        const progress = age / p.lifespan;
        // Natural ease-out fade
        const currentOpacity = p.opacity * Math.pow(1 - progress, 1.4);
        const currentScale = p.scale * (1 - progress * 0.15);

        drawPuppyPaw(ctx, p.x, p.y, p.angle, currentScale, currentOpacity, false, false);
      }

      // Draw cute lead cursor paw directly at pointer coordinates:
      // Does NOT become big on hover (scale stays constant 1.0);
      // Changes color to black paw with vibrant yellow border on hover.
      if (isMouseOnScreen && cursorX > 0 && cursorY > 0) {
        drawPuppyPaw(ctx, cursorX, cursorY, -0.12, 1.0, 0.98, true, isHoveringInteractive);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 999999,
      }}
      aria-hidden="true"
    />
  );
}
