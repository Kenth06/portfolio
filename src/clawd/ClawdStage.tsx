import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "../ascii/hooks";
import { PixelClawd } from "../components/PixelClawd";

export function ClawdStage({ className = "" }: { className?: string }) {
  const hostRef = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const [fallback, setFallback] = useState(() => typeof navigator === "undefined" || !("gpu" in navigator));

  useEffect(() => {
    const host = hostRef.current;
    if (!host || fallback) return;
    // Each mount owns its canvas: a WebGPU context shared across remounts gets unconfigured by the stale renderer.
    const canvas = document.createElement("canvas");
    canvas.className = "block h-full w-full [image-rendering:pixelated]";
    host.appendChild(canvas);
    let disposed = false;
    let dispose: (() => void) | undefined;
    import("./renderer")
      .then(({ createClawdRenderer }) => createClawdRenderer(canvas, { still: reduced }))
      .then((renderer) => {
        if (disposed) return renderer.dispose();
        dispose = () => renderer.dispose();
      })
      .catch(() => {
        if (!disposed) setFallback(true);
      });
    return () => {
      disposed = true;
      dispose?.();
      canvas.remove();
    };
  }, [reduced, fallback]);

  if (fallback) return <PixelClawd className={`absolute inset-x-6 bottom-6 h-10 sm:inset-x-10 lg:inset-x-14 ${className}`} />;

  return <div ref={hostRef} aria-hidden className={`absolute inset-0 ${className}`} />;
}
