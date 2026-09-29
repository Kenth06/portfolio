import { draw, effect, frame, geometry, init, sampler, surface, target, type Target } from "vgpu";
import { box, perspectiveCamera } from "vgpu/scene";
import blitWgsl from "./blit.wgsl";
import clawdWgsl from "./clawd.wgsl";
import { CAMERA, createRig, groundPoint, type Mood } from "./rig";

const PIXEL = 3;
const CLEAR = [0, 0, 0, 0] as const;

export async function createClawdRenderer(canvas: HTMLCanvasElement, { still = false } = {}) {
  const gpu = await init({ label: "clawd" });
  const output = surface(gpu, canvas, { dpr: [1, 2], alphaMode: "premultiplied" });
  const rig = createRig();
  const geo = geometry(gpu, box({ size: 1 }));
  const draws = rig.parts.map(() => draw(gpu, { shader: clawdWgsl.wgsl, geometry: geo, cull: "back" }));
  const blit = effect(gpu, blitWgsl.wgsl, { label: "clawd-blit" });
  const nearest = sampler(gpu, { minFilter: "nearest", magFilter: "nearest" });

  let low: Target | undefined;
  let aspect = 1;
  const rebuild = () => {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    aspect = width / height;
    try {
      low?.color.destroy();
    } catch {
      // already released
    }
    low = target(gpu, { size: [Math.ceil(width / PIXEL), Math.ceil(height / PIXEL)], depth: true });
    blit.set({ scene_tex: low, nearest_samp: nearest, resolution: output.size });
    rig.setBounds(aspect);
  };

  rebuild();
  rig.place(0.3);
  const unsubscribe = output.onResize(rebuild);

  const render = () => {
    if (!low) return;
    const camera = perspectiveCamera({
      fov: CAMERA.fov,
      aspect,
      near: 0.1,
      far: 40,
      position: [...CAMERA.position],
      target: [...CAMERA.target],
    });
    rig.parts.forEach((p, i) => {
      draws[i]!.set({
        part: { viewProjection: camera.viewProjection, model: p.node.worldMatrix, color: p.color, params: [p.kind, 0, 0, 0] },
      });
    });
    const scene = low;
    frame(gpu, (f) => {
      f.pass({ target: scene, clear: CLEAR }, (p) => {
        for (const d of draws) p.draw(d);
      });
      f.pass({ target: output }, (p) => p.draw(blit));
    });
  };

  const toNdc = (e: PointerEvent): [number, number] => {
    const r = canvas.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1)];
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const [x, y] = toNdc(e);
    rig.look(groundPoint(x, y, aspect));
  };
  const onLeave = () => rig.look(null);
  const onDown = (e: PointerEvent) => {
    const [x, y] = toNdc(e);
    const hit = groundPoint(x, y - 0.12, aspect);
    if (hit && rig.near(hit)) rig.jump();
  };

  let raf = 0;
  let visible = true;
  let last = performance.now();
  const start = last;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
  });
  io.observe(canvas);

  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!visible || document.hidden) return;
    rig.update(dt, (now - start) / 1000);
    render();
  };

  if (still) {
    rig.update(0.016, 0);
    render();
  } else {
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerdown", onDown);
    raf = requestAnimationFrame(loop);
  }

  return {
    setMood: (mood: Mood) => rig.setMood(mood),
    jump: () => rig.jump(),
    dispose() {
      cancelAnimationFrame(raf);
      io.disconnect();
      unsubscribe();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
      gpu.dispose();
    },
  };
}

export type ClawdRenderer = Awaited<ReturnType<typeof createClawdRenderer>>;
