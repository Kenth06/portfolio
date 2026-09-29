import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../ascii/hooks";

const CELL_W = 16;
const CELL_H = 10;
const FRAMES = 8;
const SCALE = 4;
const SPEED = 36;
const STEP_MS = 140;
const IDLE = 4;
const BLINK = 5;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export function PixelClawd({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const spriteRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const host = hostRef.current;
    const sprite = spriteRef.current;
    if (!host || !sprite) return;

    const width = CELL_W * SCALE;
    const setFrame = (i: number) => {
      sprite.style.backgroundPosition = `${-i * width}px 0`;
    };
    const setX = (x: number) => {
      sprite.style.transform = `translateX(${Math.round(x / SCALE) * SCALE}px)`;
    };

    if (reduced) {
      setFrame(IDLE);
      setX(host.clientWidth * 0.2);
      return;
    }

    let x = host.clientWidth * 0.15;
    let dir = 1;
    let mode: "walk" | "idle" = "walk";
    let modeUntil = performance.now() + rand(4000, 9000);
    let step = 0;
    let lastStep = 0;
    let blinkUntil = 0;
    let last = performance.now();
    let visible = true;
    let raf = 0;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!visible || document.hidden) return;

      const max = host.clientWidth - width;
      if (now > modeUntil) {
        mode = mode === "walk" ? "idle" : "walk";
        modeUntil = now + (mode === "walk" ? rand(4000, 9000) : rand(1500, 3200));
        if (mode === "walk" && Math.random() < 0.35) dir = -dir;
      }

      if (mode === "walk") {
        x += dir * SPEED * dt;
        if (x <= 0 || x >= max) {
          x = Math.max(0, Math.min(max, x));
          dir = -dir;
        }
        if (now - lastStep > STEP_MS) {
          step = (step + 1) % 4;
          lastStep = now;
        }
        setFrame(step);
      } else {
        if (now > blinkUntil + 2200 && Math.random() < 0.02) blinkUntil = now + 130;
        setFrame(now < blinkUntil ? BLINK : IDLE);
      }
      setX(x);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true;
    });
    io.observe(host);
    setFrame(0);
    setX(x);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [reduced]);

  return (
    <div ref={hostRef} aria-hidden className={className}>
      <div
        ref={spriteRef}
        className="absolute bottom-0 left-0 will-change-transform"
        style={{
          width: CELL_W * SCALE,
          height: CELL_H * SCALE,
          backgroundImage: "url(/clawd-sprite.png)",
          backgroundSize: `${CELL_W * FRAMES * SCALE}px ${CELL_H * SCALE}px`,
          backgroundRepeat: "no-repeat",
          imageRendering: "pixelated",
        }}
      />
    </div>
  );
}
