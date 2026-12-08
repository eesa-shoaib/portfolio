import { useEffect, useRef } from "react";

const TOASTER = [
  ["  .--.  ", " /_oo_\\ ", "  /||\\  "],
  ["  .--.  ", " /_oo_\\ ", "  \\\\//  "],
] as const;

const TOAST = ["[##]"] as const;

type Flyer = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: "toaster" | "toast";
  frame: number;
  clock: number;
  tint: number;
};

/** After Dark Flying Toasters, drawn as ASCII on the dithered desktop. */
export function Toasters() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const node = canvasRef.current;
    const gfx = node?.getContext("2d");
    if (!node || !gfx) return;
    const canvas = node;
    const ctx = gfx;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let flyers: Flyer[] = [];
    let raf = 0;
    let last = 0;
    let running = false;

    function palette() {
      const styles = getComputedStyle(document.documentElement);
      return [
        styles.getPropertyValue("--paper").trim() || "#c9c7b0",
        styles.getPropertyValue("--color-warning").trim() || "#c4a35a",
        styles.getPropertyValue("--color-secondary").trim() || "#7a8a4a",
      ];
    }

    function spawn(width: number, height: number, onscreen = false): Flyer {
      const speed = 28 + Math.random() * 36;
      return {
        x: onscreen ? Math.random() * width : width + 32,
        y: onscreen ? Math.random() * height : Math.random() * height,
        vx: -speed,
        vy: -(speed * 0.25 + Math.random() * 12),
        kind: Math.random() < 0.72 ? "toaster" : "toast",
        frame: Math.floor(Math.random() * TOASTER.length),
        clock: Math.random() * 0.4,
        tint: Math.random() < 0.6 ? 0 : Math.random() < 0.5 ? 1 : 2,
      };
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

      const count = Math.min(14, Math.max(8, Math.round((width * height) / 140000)));
      flyers = Array.from({ length: count }, () => spawn(width, height, true));
    }

    function wrap(flyer: Flyer, width: number, height: number) {
      if (flyer.x < -64) {
        flyer.x = width + 24;
        flyer.y = Math.random() * height;
      }
      if (flyer.y < -48) {
        flyer.y = height + 24;
        flyer.x = Math.random() * width;
      }
    }

    function paint(animate: boolean, stamp: number) {
      const width = window.innerWidth;
      const height = window.innerHeight;
      const colors = palette();
      const dt = last && animate ? Math.min(0.05, (stamp - last) / 1000) : 0;
      last = stamp;

      ctx.clearRect(0, 0, width, height);
      ctx.font = '13px "Courier New", ui-monospace, monospace';
      ctx.textBaseline = "top";
      ctx.textAlign = "left";

      for (const flyer of flyers) {
        if (animate) {
          flyer.x += flyer.vx * dt;
          flyer.y += flyer.vy * dt;
          flyer.clock += dt;
          if (flyer.kind === "toaster" && flyer.clock > 0.22) {
            flyer.clock = 0;
            flyer.frame = (flyer.frame + 1) % TOASTER.length;
          }
          wrap(flyer, width, height);
        }

        ctx.globalAlpha = 0.62;
        ctx.fillStyle = colors[flyer.tint] ?? colors[0];
        const glyph =
          flyer.kind === "toaster" ? TOASTER[flyer.frame] : TOAST;
        glyph.forEach((line, index) => {
          ctx.fillText(line, flyer.x, flyer.y + index * 13);
        });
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
      if (!running) paint(false, 0);
    }

    place();
    play();

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", play);
    motion.addEventListener("change", play);

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", play);
      motion.removeEventListener("change", play);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
