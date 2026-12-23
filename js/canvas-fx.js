/**
 * INTERACTIVE KINETIC CANVAS ENGINE
 * Renders a theme-aware particle constellation with cursor gravity,
 * delicate geometric links, and click shockwave ripples.
 */
(function () {
  const canvas = document.getElementById("fxCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let dpr = 1;
  let particles = [];
  let ripples = [];
  let rafId = null;
  let isRunning = true;

  const pointer = { x: -9999, y: -9999, active: false };
  const palette = {
    c1: "129, 140, 248",
    c2: "34, 211, 238",
    lineAlpha: 0.16,
  };

  function syncThemeColors() {
    const styles = getComputedStyle(document.documentElement);
    palette.c1 = styles.getPropertyValue("--fx-particle").trim() || "129, 140, 248";
    palette.c2 = styles.getPropertyValue("--fx-particle-2").trim() || "34, 211, 238";
    const parsedAlpha = parseFloat(styles.getPropertyValue("--fx-line-alpha"));
    palette.lineAlpha = Number.isFinite(parsedAlpha) ? parsedAlpha : 0.16;
  }

  function targetCount() {
    const fxMode = document.documentElement.getAttribute("data-fx") || "full";
    if (fxMode === "zen") return 0;
    const areaFactor = Math.min(72, Math.max(28, Math.floor((width * height) / 21000)));
    return fxMode === "subtle" ? Math.floor(areaFactor * 0.55) : areaFactor;
  }

  function buildParticles() {
    const count = targetCount();
    particles = [];
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        radius: 1.1 + Math.random() * 1.5,
        alt: i % 3 === 0,
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildParticles();
  }

  function tick() {
    if (!isRunning) return;
    const fxMode = document.documentElement.getAttribute("data-fx") || "full";
    ctx.clearRect(0, 0, width, height);

    if (fxMode !== "zen") {
      const linkDist = fxMode === "subtle" ? 110 : 142;

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];

        // Gentle magnetic attraction + orbital drift near cursor
        if (pointer.active && fxMode === "full") {
          const dx = pointer.x - p.x;
          const dy = pointer.y - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 18 && dist < 175) {
            const pull = ((175 - dist) / 175) * 0.018;
            p.vx += (dx / dist) * pull;
            p.vy += (dy / dist) * pull;
          }
        }

        // Velocity damping
        p.vx *= 0.992;
        p.vy *= 0.992;

        // Keep subtle ambient drift alive
        if (Math.hypot(p.vx, p.vy) < 0.14) {
          p.vx += (Math.random() - 0.5) * 0.03;
          p.vy += (Math.random() - 0.5) * 0.03;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.alt ? palette.c2 : palette.c1}, 0.68)`;
        ctx.fill();

        // Connect neighboring particles
        for (let j = i + 1; j < particles.length; j += 1) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * palette.lineAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${palette.c1}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Connect close particles to cursor
        if (pointer.active) {
          const pdx = pointer.x - p.x;
          const pdy = pointer.y - p.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist < 155) {
            const alpha = (1 - pdist / 155) * (palette.lineAlpha * 1.6);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${palette.c2}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      // Expanding click ripples
      for (let r = ripples.length - 1; r >= 0; r -= 1) {
        const rip = ripples[r];
        rip.radius += 3.2;
        rip.alpha *= 0.94;
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${palette.c2}, ${rip.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
        if (rip.alpha < 0.02) ripples.splice(r, 1);
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  window.addEventListener("pointermove", (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  });

  window.addEventListener("pointerleave", () => {
    pointer.active = false;
  });

  window.addEventListener("pointerdown", (e) => {
    const fxMode = document.documentElement.getAttribute("data-fx") || "full";
    if (fxMode === "zen") return;
    ripples.push({ x: e.clientX, y: e.clientY, radius: 4, alpha: 0.48 });
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      isRunning = false;
      if (rafId) cancelAnimationFrame(rafId);
    } else {
      isRunning = true;
      tick();
    }
  });

  window.addEventListener("resize", resize);

  // Expose refresh hook when theme or FX preset changes
  window.PortfolioCanvasFX = {
    refresh() {
      syncThemeColors();
      buildParticles();
    },
  };

  syncThemeColors();
  resize();
  tick();
})();
