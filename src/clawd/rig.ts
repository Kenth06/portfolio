import { group, type SceneNode } from "vgpu/scene";

export type Mood = "idle" | "think" | "talk";
export type Kind = 0 | 1 | 2;
export type RigPart = { node: SceneNode; color: [number, number, number, number]; kind: Kind };

const SCALE = 0.24;
const WALK_SPEED = 1.5;
const GRAVITY = -14;
const BODY = [0.97, 0.955, 0.94, 1] as [number, number, number, number];
const LEG = [0.86, 0.83, 0.8, 1] as [number, number, number, number];
const EYE = [0.1, 0.045, 0.025, 1] as [number, number, number, number];
const SHADOW = [0.16, 0.05, 0.02, 0.3] as [number, number, number, number];

export const CAMERA = { fov: 24, position: [0, 2.1, 10] as const, target: [0, 0.55, 0] as const };

const damp = (a: number, b: number, lambda: number, dt: number) => a + (b - a) * (1 - Math.exp(-lambda * dt));
const angleDiff = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
const rand = (min: number, max: number) => min + Math.random() * (max - min);

export function groundPoint(ndcX: number, ndcY: number, aspect: number): [number, number] | null {
  const [px, py, pz] = CAMERA.position;
  const [tx, ty, tz] = CAMERA.target;
  let fx = tx - px, fy = ty - py, fz = tz - pz;
  const fl = Math.hypot(fx, fy, fz);
  fx /= fl; fy /= fl; fz /= fl;
  let rx = -fz, rz = fx;
  const rl = Math.hypot(rx, rz);
  rx /= rl; rz /= rl;
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
  const t = Math.tan((CAMERA.fov * Math.PI) / 360);
  const dx = fx + rx * ndcX * t * aspect + ux * ndcY * t;
  const dy = fy + uy * ndcY * t;
  const dz = fz + rz * ndcX * t * aspect + uz * ndcY * t;
  if (dy >= 0) return null;
  const k = -py / dy;
  return [px + dx * k, pz + dz * k];
}

export function createRig() {
  const actor = group({ scale: [SCALE, SCALE, SCALE] });
  const body = group({ position: [0, 2, 0] });
  const eyes = group({ position: [0, 3, 2.05] });
  const armL = group({ position: [-4, 2.5, 0] });
  const armR = group({ position: [4, 2.5, 0] });
  const box = (position: [number, number, number], scale: [number, number, number]) => group({ position, scale });

  const parts: RigPart[] = [];
  const add = (parent: SceneNode, node: SceneNode, color: RigPart["color"], kind: Kind = 0) => {
    parent.add(node);
    parts.push({ node, color, kind });
  };

  actor.add(body);
  body.add(eyes, armL, armR);
  add(body, box([0, 2.5, 0], [8, 5, 4]), BODY);
  add(eyes, box([-2, 0, 0], [1, 2, 0.2]), EYE, 1);
  add(eyes, box([2, 0, 0], [1, 2, 0.2]), EYE, 1);
  add(armL, box([-0.5, 0, 0], [1, 1, 3]), BODY);
  add(armR, box([0.5, 0, 0], [1, 1, 3]), BODY);

  const legsA: SceneNode[] = [];
  const legsB: SceneNode[] = [];
  for (const [x, list] of [[-3, legsA], [3, legsA], [-1, legsB], [1, legsB]] as const) {
    const hip = group({ position: [x, 2, 0] });
    actor.add(hip);
    add(hip, box([0, -1, 0], [1, 2, 3]), LEG);
    list.push(hip);
  }

  const shadow = group({ scale: [2.4, 0.02, 1.4] });
  parts.push({ node: shadow, color: SHADOW, kind: 2 });

  const bounds = { minX: -3, maxX: 3, minZ: -1, maxZ: 1 };
  const s = {
    x: 0, z: 0.2, y: 0, vy: 0, heading: 0, squash: 0, phase: 0,
    mode: "idle" as "walk" | "idle", modeUntil: 1.5, mood: "idle" as Mood,
    tx: 0, tz: 0, blinkUntil: 0, nextBlink: 2, look: null as [number, number] | null,
    legA: 0, legB: 0, armL: 0, armR: 0, eyes: 1,
  };

  const pickTarget = () => {
    s.tx = rand(bounds.minX, bounds.maxX);
    s.tz = rand(bounds.minZ, bounds.maxZ);
  };

  const jump = () => {
    if (s.y > 0 || s.vy !== 0) return false;
    s.squash = -0.18;
    s.vy = 4.6;
    return true;
  };

  const update = (dt: number, t: number) => {
    if (s.mood === "idle" && t > s.modeUntil) {
      s.mode = s.mode === "walk" ? "idle" : "walk";
      s.modeUntil = t + (s.mode === "walk" ? rand(4, 8) : rand(2, 4));
      if (s.mode === "walk") pickTarget();
      else if (Math.random() < 0.3) jump();
    }

    let moving = false;
    if (s.mood === "idle" && s.mode === "walk") {
      const dx = s.tx - s.x;
      const dz = s.tz - s.z;
      if (Math.hypot(dx, dz) < 0.08) {
        pickTarget();
      } else {
        moving = true;
        const want = Math.atan2(dx, dz);
        s.heading += angleDiff(s.heading, want) * (1 - Math.exp(-6 * dt));
        const speed = WALK_SPEED * Math.max(0.15, Math.cos(angleDiff(s.heading, want)));
        s.x += Math.sin(s.heading) * speed * dt;
        s.z += Math.cos(s.heading) * speed * dt;
      }
    } else {
      const want = s.look ? Math.atan2(s.look[0] - s.x, s.look[1] - s.z) : 0;
      s.heading += angleDiff(s.heading, want) * (1 - Math.exp(-4 * dt));
    }
    s.x = Math.min(bounds.maxX, Math.max(bounds.minX, s.x));
    s.z = Math.min(bounds.maxZ, Math.max(bounds.minZ, s.z));

    const wasAirborne = s.y > 0;
    if (s.y > 0 || s.vy > 0) s.vy += GRAVITY * dt;
    s.y = Math.max(0, s.y + s.vy * dt);
    if (wasAirborne && s.y === 0) {
      s.vy = 0;
      s.squash = -0.22;
    }
    const airborne = s.y > 0;
    s.squash = damp(s.squash, 0, 14, dt);

    s.phase += dt * (moving ? 9 : s.mood === "talk" ? 12 : 0);
    const swing = moving ? Math.sin(s.phase) * 0.55 : 0;
    s.legA = damp(s.legA, airborne ? 0.35 : swing, 18, dt);
    s.legB = damp(s.legB, airborne ? -0.35 : -swing, 18, dt);

    const bob = moving ? Math.abs(Math.sin(s.phase)) * 0.35 : 0;
    const talk = s.mood === "talk" ? Math.abs(Math.sin(s.phase)) * 0.5 : 0;
    const breathe = !moving && !airborne ? Math.sin(t * 2.2) * 0.012 : 0;
    const stretch = airborne ? Math.min(0.12, Math.abs(s.vy) * 0.025) : 0;
    const sy = 1 + s.squash + stretch + breathe;
    const sxz = 1 - (sy - 1) * 0.6;

    const armBase = s.mood === "think" ? 1.2 : s.mood === "talk" ? 0.5 + Math.sin(s.phase * 0.5) * 0.4 : 0;
    const armSwing = moving ? Math.sin(s.phase) * 0.35 : airborne ? 0.8 : 0;
    s.armL = damp(s.armL, -armBase - armSwing, 12, dt);
    s.armR = damp(s.armR, armBase + armSwing, 12, dt);

    if (t > s.nextBlink) {
      s.blinkUntil = t + 0.12;
      s.nextBlink = t + rand(2, 5);
    }
    s.eyes = damp(s.eyes, s.mood === "think" ? 0.5 : t < s.blinkUntil ? 0.15 : 1, 30, dt);

    actor.set({ position: [s.x, s.y, s.z], rotation: [0, s.heading, 0] });
    body.set({
      position: [0, 2 + bob + talk, 0],
      rotation: [0, 0, moving ? Math.sin(s.phase * 0.5) * 0.05 : 0],
      scale: [sxz, sy, sxz],
    });
    eyes.set({ scale: [1, s.eyes, 1] });
    armL.set({ rotation: [0, 0, s.armL] });
    armR.set({ rotation: [0, 0, s.armR] });
    for (const l of legsA) l.set({ rotation: [s.legA, 0, 0] });
    for (const l of legsB) l.set({ rotation: [s.legB, 0, 0] });

    const lift = Math.max(0.45, 1 - s.y * 0.5);
    shadow.set({ position: [s.x, 0.005, s.z], rotation: [0, s.heading, 0], scale: [2.4 * lift, 0.02, 1.4 * lift] });
    parts[parts.length - 1]!.color[3] = 0.3 * lift;
  };

  return {
    parts,
    update,
    jump,
    setBounds(aspect: number) {
      const left = groundPoint(-0.9, -0.4, aspect);
      const right = groundPoint(0.9, -0.4, aspect);
      const far = groundPoint(0, -0.05, aspect);
      const near = groundPoint(0, -0.55, aspect);
      if (!left || !right || !far || !near) return;
      bounds.minX = left[0];
      bounds.maxX = right[0];
      bounds.minZ = far[1];
      bounds.maxZ = near[1];
      s.x = Math.min(bounds.maxX, Math.max(bounds.minX, s.x));
      s.z = Math.min(bounds.maxZ, Math.max(bounds.minZ, s.z));
    },
    place(fraction: number) {
      s.x = bounds.minX + (bounds.maxX - bounds.minX) * fraction;
    },
    setMood(mood: Mood) {
      s.mood = mood;
    },
    look(point: [number, number] | null) {
      s.look = point;
    },
    near(point: [number, number]) {
      return Math.hypot(point[0] - s.x, point[1] - s.z) < 1.3;
    },
  };
}

export type Rig = ReturnType<typeof createRig>;
