import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  twinkle: number;
};

type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
};

const LAYERS = [
  { count: 320, speed: 6, radius: 0.65, alpha: 0.42, twinkle: 0.14 },
  { count: 120, speed: 12, radius: 1.15, alpha: 0.7, twinkle: 0.22 },
  { count: 42, speed: 18, radius: 1.8, alpha: 0.95, twinkle: 0.26 },
];

/** Saved night sky. Render this from AppShell instead of the desktop piece to bring the stars back. */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvasRef.current;
    const gfx = node?.getContext("2d");
    if (!node || !gfx) return;
    const canvas = node;
    const ctx = gfx;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let nextMeteor = 1.2;
    let timers: number[] = [];
    let raf = 0;
    let last = 0;
    let time = 0;
    let running = false;

    function sky() {
      return getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#141414";
    }

    function place() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = window.innerWidth;
      const height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const area = (width * height) / (1440 * 900);
      const heading = (128 * Math.PI) / 180;
      stars = [];
      for (const layer of LAYERS) {
        const count = Math.round(layer.count * Math.min(1.6, Math.max(0.65, area)));
        for (let i = 0; i < count; i += 1) {
          stars.push({
            x: Math.random() * width,
            y: Math.random() * height,
            r: layer.radius * (0.75 + Math.random() * 0.5),
            vx: Math.cos(heading) * layer.speed,
            vy: Math.sin(heading) * layer.speed,
            alpha: layer.alpha,
            phase: Math.random() * Math.PI * 2,
            twinkle: layer.twinkle,
          });
        }
      }
      meteors = [];
    }

    function spawnMeteor(width: number, height: number) {
      const speed = 460 + Math.random() * 220;
      const heading = ((22 + Math.random() * 24) * Math.PI) / 180;
      const fromTop = Math.random() < 0.65;
      meteors.push({
        x: fromTop ? width * (0.04 + Math.random() * 0.72) : -30,
        y: fromTop ? -30 : height * Math.random() * 0.4,
        vx: Math.cos(heading) * speed,
        vy: Math.sin(heading) * speed,
        life: 0,
        max: 1.15 + Math.random() * 0.4,
      });
    }

    function paint(animate: boolean, stamp: number) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const dt = last && animate ? Math.min(0.05, (stamp - last) / 1000) : 0;
      last = stamp;
      if (animate) time += dt;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (stars.length === 0) return;

      ctx.fillStyle = sky();
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "#fff";
      for (const star of stars) {
        if (animate) {
          star.x += star.vx * dt;
          star.y += star.vy * dt;
          if (star.x < -4) star.x += width + 8;
          if (star.x > width + 4) star.x -= width + 8;
          if (star.y < -4) star.y += height + 8;
          if (star.y > height + 4) star.y -= height + 8;
        }
        const flicker = animate ? Math.sin(time * 1.4 + star.phase) * star.twinkle : 0;
        ctx.globalAlpha = Math.max(0.08, star.alpha + flicker);
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (animate) {
        nextMeteor -= dt;
        if (nextMeteor <= 0) {
          spawnMeteor(width, height);
          if (Math.random() < 0.35) {
            const id = window.setTimeout(() => {
              if (running) spawnMeteor(width, height);
            }, 280);
            timers.push(id);
          }
          nextMeteor = 2.6 + Math.random() * 3.4;
        }
      }

      for (let i = meteors.length - 1; i >= 0; i -= 1) {
        const meteor = meteors[i];
        if (!meteor) continue;
        if (animate) {
          meteor.life += dt;
          meteor.x += meteor.vx * dt;
          meteor.y += meteor.vy * dt;
        }
        const t = meteor.life / meteor.max;
        if (t >= 1 || meteor.x > width + 40 || meteor.y > height + 40) {
          meteors.splice(i, 1);
          continue;
        }
        const trail = 0.42;
        const tailX = meteor.x - meteor.vx * trail;
        const tailY = meteor.y - meteor.vy * trail;
        const fade = Math.min(1, t * 6) * (t < 0.82 ? 1 : Math.max(0, 1 - (t - 0.82) / 0.18));
        const gradient = ctx.createLinearGradient(meteor.x, meteor.y, tailX, tailY);
        gradient.addColorStop(0, `rgba(255, 255, 255, ${fade})`);
        gradient.addColorStop(0.35, `rgba(255, 255, 255, ${fade * 0.45})`);
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.globalAlpha = 1;
        ctx.strokeStyle = gradient;
        ctx.lineCap = "round";
        ctx.lineWidth = 5;
        ctx.globalAlpha = 0.28 * fade;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(meteor.x, meteor.y);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(meteor.x, meteor.y);
        ctx.stroke();
        ctx.fillStyle = "#fff";
        ctx.globalAlpha = fade;
        ctx.beginPath();
        ctx.arc(meteor.x, meteor.y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
    }

    function stop() {
      running = false;
      last = 0;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    }

    function tick(stamp: number) {
      if (!running) return;
      paint(true, stamp);
      raf = requestAnimationFrame(tick);
    }

    function play() {
      if (motion.matches || document.hidden) {
        stop();
        paint(false, 0);
        return;
      }
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(tick);
    }

    function onResize() {
      place();
      play();
    }

    place();
    play();

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", play);
    motion.addEventListener("change", play);

    return () => {
      stop();
      meteors = [];
      for (const id of timers) window.clearTimeout(id);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", play);
      motion.removeEventListener("change", play);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="desktop-fx pointer-events-none fixed inset-0 z-0"
    />
  );
}
