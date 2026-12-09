import * as THREE from 'three';
import { bake, box, cyl, gable, glowMat, M, Piece, sph, sharedMat } from './bake';
import { Rng } from '../rng';

export type BuildingKind = 'house' | 'farm' | 'store' | 'smithy' | 'well' | 'tower' | 'tavern' | 'market' | 'chapel';
export const KINDS: BuildingKind[] = ['house', 'farm', 'store', 'smithy', 'well', 'tower', 'tavern', 'market', 'chapel'];
export const FOOTPRINT: Record<BuildingKind, number> = { house: 2.4, farm: 3.2, store: 2.8, smithy: 2.8, well: 2.2, tower: 1.8, tavern: 3.2, market: 3.4, chapel: 3.0 };

const PLASTER = [0xe9dcc0, 0xdccdae, 0xe5d3b2, 0xd9c7a4, 0xe8e0cc];
const ROOF = [0xb4553d, 0xa24a37, 0x8e5a3c, 0x6f6a62, 0xc08a4a];
const WOOD = 0x6b4a30, WOOD_D = 0x4f3724, STONE = 0x8f8b82, STONE_D = 0x76726b;

function window_(p: Piece[], x: number, y: number, z: number, ry: number) {
  const m = (dx = 0, dy = 0, dz = 0, sx = 1, sy = 1, sz = 1) => {
    const base = M(x, y, z, 1, 1, 1, 0, ry, 0);
    return base.multiply(M(dx, dy, dz, sx, sy, sz));
  };
  p.push({ g: box(0.5, 0.5, 0.06), c: WOOD_D, m: m() });
  p.push({ g: box(0.4, 0.4, 0.07), c: 0x8fb0c4, m: m(0, 0, 0.005) });
  p.push({ g: box(0.04, 0.4, 0.09), c: WOOD_D, m: m() });
  p.push({ g: box(0.4, 0.04, 0.09), c: WOOD_D, m: m() });
  p.push({ g: box(0.6, 0.06, 0.12), c: WOOD, m: m(0, -0.3, 0.03) });
}

function chimney(p: Piece[], x: number, y: number, z: number, h = 1.1, c = STONE) {
  p.push({ g: box(0.45, h, 0.45), c, m: M(x, y + h / 2, z) });
  p.push({ g: box(0.55, 0.08, 0.55), c: STONE_D, m: M(x, y + h, z) });
}

function house(rng: Rng): Piece[] {
  const w = rng.range(2.1, 2.5), d = rng.range(2.5, 3.0), h = 1.9;
  const plaster = rng.pick(PLASTER), roof = rng.pick(ROOF);
  const p: Piece[] = [];
  p.push({ g: box(w + 0.16, 0.3, d + 0.16), c: STONE, m: M(0, 0.15, 0) });
  p.push({ g: box(w, h, d), c: plaster, m: M(0, 0.3 + h / 2, 0) });
  // timber frame
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.push({ g: box(0.14, h, 0.14), c: WOOD, m: M(sx * w / 2, 0.3 + h / 2, sz * d / 2) });
  for (const sz of [-1, 1]) p.push({ g: box(w + 0.1, 0.12, 0.12), c: WOOD, m: M(0, 0.3 + h - 0.06, sz * d / 2) });
  for (const sx of [-1, 1]) p.push({ g: box(0.12, 0.12, d + 0.1), c: WOOD, m: M(sx * w / 2, 0.3 + h - 0.06, 0) });
  p.push({ g: box(w, 0.1, 0.1), c: WOOD, m: M(0, 1.05, d / 2 + 0.02) });
  // roof
  const rh = 1.25;
  p.push({ g: gable(w + 0.7, d + 0.5, rh), c: roof, m: M(0, 0.3 + h, 0, 1, 1, 1, 0, 0, 0) });
  p.push({ g: box(0.12, 0.1, d + 0.55), c: WOOD_D, m: M(0, 0.3 + h + rh + 0.02, 0) });
  // door
  p.push({ g: box(0.7, 1.3, 0.1), c: WOOD_D, m: M(-0.2, 0.3 + 0.65, d / 2 + 0.02) });
  p.push({ g: box(0.62, 1.22, 0.11), c: 0x7a5636, m: M(-0.2, 0.3 + 0.64, d / 2 + 0.03) });
  p.push({ g: sph(0.04, 6, 5), c: 0xc8a050, m: M(0.05, 1.0, d / 2 + 0.1) });
  p.push({ g: box(1.0, 0.12, 0.45), c: STONE_D, m: M(-0.2, 0.06, d / 2 + 0.25) });
  window_(p, 0.65, 1.55, d / 2 + 0.03, 0);
  window_(p, w / 2 + 0.03, 1.5, 0.1, Math.PI / 2);
  window_(p, -w / 2 - 0.03, 1.5, -0.2, -Math.PI / 2);
  chimney(p, w * 0.28, 0.3 + h + 0.4, -d * 0.2, 1.1);
  // flower box
  p.push({ g: box(0.5, 0.1, 0.14), c: WOOD, m: M(0.65, 1.2, d / 2 + 0.12) });
  p.push({ g: sph(0.07, 6, 5), c: 0xc95a6a, m: M(0.5, 1.28, d / 2 + 0.12) });
  p.push({ g: sph(0.07, 6, 5), c: 0xe2b84a, m: M(0.7, 1.28, d / 2 + 0.12) });
  p.push({ g: sph(0.07, 6, 5), c: 0xd8d8e8, m: M(0.85, 1.28, d / 2 + 0.12) });
  return p;
}

function farm(rng: Rng): Piece[] {
  const w = 3.0, d = 3.8, h = 1.7;
  const wall = rng.pick([0x9a5a40, 0x8a4f3a, 0xa86a48]);
  const p: Piece[] = [];
  p.push({ g: box(w + 0.1, 0.25, d + 0.1), c: STONE_D, m: M(0, 0.125, 0) });
  p.push({ g: box(w, h, d), c: wall, m: M(0, 0.25 + h / 2, 0) });
  for (let i = -3; i <= 3; i++) p.push({ g: box(0.05, h, 0.03), c: 0x7a4430, m: M(i * 0.42, 0.25 + h / 2, d / 2 + 0.01) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.push({ g: box(0.16, h, 0.16), c: WOOD_D, m: M(sx * w / 2, 0.25 + h / 2, sz * d / 2) });
  const rh = 1.5;
  p.push({ g: gable(w + 0.6, d + 0.6, rh), c: 0x7a6a4a, m: M(0, 0.25 + h, 0) });
  p.push({ g: box(0.14, 0.1, d + 0.65), c: WOOD_D, m: M(0, 0.25 + h + rh + 0.02, 0) });
  // big doors
  p.push({ g: box(1.5, 1.35, 0.1), c: WOOD_D, m: M(0, 0.25 + 0.68, d / 2 + 0.02) });
  for (const s of [-1, 1]) p.push({ g: box(0.7, 1.28, 0.11), c: 0x8a5a3a, m: M(s * 0.36, 0.25 + 0.65, d / 2 + 0.04) });
  p.push({ g: box(1.5, 0.08, 0.12), c: WOOD_D, m: M(0, 0.25 + 0.68, d / 2 + 0.1, 1, 1, 1, 0, 0, 0.5) });
  p.push({ g: box(0.4, 0.4, 0.06), c: 0x1f1a16, m: M(0, 0.25 + h + 0.55, d / 2 + 0.06) });
  // hay bales and fence
  for (let i = 0; i < 3; i++) p.push({ g: cyl(0.32, 0.32, 0.55, 10), c: 0xd8b85a, m: M(w / 2 + 0.55, 0.3, -d / 2 + 0.5 + i * 0.7, 1, 1, 1, 0, 0, Math.PI / 2) });
  p.push({ g: cyl(0.3, 0.3, 0.5, 10), c: 0xd8b85a, m: M(w / 2 + 0.55, 0.85, -d / 2 + 0.85, 1, 1, 1, 0, 0, Math.PI / 2) });
  for (let i = 0; i < 5; i++) p.push({ g: box(0.08, 0.6, 0.08), c: WOOD, m: M(-w / 2 - 0.9, 0.3, -1.4 + i * 0.7) });
  p.push({ g: box(0.05, 0.08, 3.0), c: WOOD, m: M(-w / 2 - 0.9, 0.5, 0.0) });
  p.push({ g: box(0.05, 0.08, 3.0), c: WOOD, m: M(-w / 2 - 0.9, 0.28, 0.0) });
  return p;
}

function store(rng: Rng): Piece[] {
  const w = 2.6, d = 3.0, h = 1.8;
  const p: Piece[] = [];
  p.push({ g: box(w + 0.2, 0.7, d + 0.2), c: STONE, m: M(0, 0.35, 0) });
  p.push({ g: box(w, h, d), c: 0xb08a5a, m: M(0, 0.7 + h / 2, 0) });
  for (let i = -3; i <= 3; i++) p.push({ g: box(0.03, h, 0.03), c: 0x8a6a40, m: M(i * 0.38, 0.7 + h / 2, d / 2 + 0.01) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.push({ g: box(0.15, h, 0.15), c: WOOD_D, m: M(sx * w / 2, 0.7 + h / 2, sz * d / 2) });
  const rh = 1.35, roof = rng.pick([0x6f6a62, 0x7a4a3a]);
  p.push({ g: gable(w + 0.7, d + 0.6, rh), c: roof, m: M(0, 0.7 + h, 0) });
  p.push({ g: box(0.14, 0.1, d + 0.65), c: WOOD_D, m: M(0, 0.7 + h + rh + 0.02, 0) });
  p.push({ g: box(1.0, 1.4, 0.1), c: WOOD_D, m: M(0, 0.7 + 0.7, d / 2 + 0.02) });
  p.push({ g: box(0.9, 1.3, 0.11), c: 0x8a5a38, m: M(0, 0.7 + 0.65, d / 2 + 0.03) });
  p.push({ g: box(1.6, 0.14, 0.9), c: STONE_D, m: M(0, 0.07, d / 2 + 0.6) });
  p.push({ g: box(0.7, 0.14, 0.7), c: STONE, m: M(0, 0.07 + 0.35, d / 2 + 0.55, 1, 0.5, 1) });
  // crates and barrels
  for (let i = 0; i < 3; i++) p.push({ g: box(0.5, 0.5, 0.5), c: 0x9a6f40, m: M(w / 2 + 0.5, 0.25 + (i === 2 ? 0.5 : 0), -0.5 + (i % 2) * 0.55, 1, 1, 1, 0, i * 0.3, 0) });
  for (let i = 0; i < 2; i++) { p.push({ g: cyl(0.26, 0.24, 0.6, 12), c: 0x7a5232, m: M(-w / 2 - 0.45, 0.3, -0.4 + i * 0.6) }); p.push({ g: cyl(0.265, 0.265, 0.05, 12), c: 0x3a3a3a, m: M(-w / 2 - 0.45, 0.4, -0.4 + i * 0.6) }); }
  window_(p, w / 2 + 0.03, 1.8, 0.1, Math.PI / 2);
  return p;
}

function smithy(rng: Rng): Piece[] {
  const w = 2.6, d = 2.6, h = 1.7;
  const p: Piece[] = [];
  p.push({ g: box(w, h + 0.1, d), c: 0x84817a, m: M(0, (h + 0.1) / 2, 0) });
  for (let i = 0; i < 6; i++) p.push({ g: box(w + 0.02, 0.06, d + 0.02), c: STONE_D, m: M(0, 0.2 + i * 0.28, 0) });
  const rh = 1.1;
  p.push({ g: gable(w + 0.6, d + 1.4, rh), c: 0x5a4a40, m: M(0, h + 0.1, 0.5) });
  p.push({ g: box(0.14, 0.1, d + 1.45), c: WOOD_D, m: M(0, h + 0.1 + rh + 0.02, 0.5) });
  // open front posts
  for (const sx of [-1, 1]) p.push({ g: box(0.14, h + 0.1, 0.14), c: WOOD, m: M(sx * (w / 2 + 0.2), (h + 0.1) / 2, d / 2 + 0.95) });
  // forge
  p.push({ g: box(0.9, 0.6, 0.7), c: STONE_D, m: M(-0.5, 0.3, d / 2 + 0.35) });
  p.push({ g: box(0.6, 0.05, 0.4), c: 0xe0742a, m: M(-0.5, 0.62, d / 2 + 0.35) });
  // anvil and barrel
  p.push({ g: box(0.3, 0.28, 0.18), c: 0x45484c, m: M(0.55, 0.32, d / 2 + 0.5) });
  p.push({ g: box(0.18, 0.28, 0.14), c: 0x45484c, m: M(0.55, 0.1, d / 2 + 0.5) });
  p.push({ g: cyl(0.22, 0.2, 0.5, 10), c: 0x3a4a5a, m: M(1.0, 0.25, d / 2 + 0.2) });
  chimney(p, 0.5, h - 0.2, -0.6, 1.9, STONE_D);
  p.push({ g: box(0.5, 0.5, 0.06), c: 0x2a2220, m: M(0.3, 1.0, d / 2 + 0.02) });
  p.push({ g: box(0.3, 0.3, 0.07), c: 0xe0742a, m: M(0.3, 1.0, d / 2 + 0.03) });
  p.push({ g: box(0.04, 0.5, 0.04), c: 0x33302d, m: M(-1.0, 1.4, d / 2 + 0.9) });
  p.push({ g: box(0.35, 0.22, 0.03), c: 0x9a8a3a, m: M(-0.82, 1.55, d / 2 + 0.9) });
  void rng;
  return p;
}

function well(rng: Rng): Piece[] {
  const p: Piece[] = [];
  p.push({ g: cyl(2.1, 2.2, 0.12, 24), c: 0xb6ad9b, m: M(0, 0.06, 0) });
  p.push({ g: cyl(1.5, 1.6, 0.14, 24), c: 0xa89f8e, m: M(0, 0.17, 0) });
  for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; p.push({ g: box(0.34, 0.5, 0.26), c: i % 2 ? STONE : STONE_D, m: M(Math.cos(a) * 0.62, 0.45, Math.sin(a) * 0.62, 1, 1, 1, 0, -a + Math.PI / 2, 0) }); }
  p.push({ g: cyl(0.55, 0.55, 0.1, 16), c: 0x3d7a96, m: M(0, 0.55, 0) });
  for (const s of [-1, 1]) p.push({ g: box(0.12, 1.5, 0.12), c: WOOD, m: M(s * 0.7, 1.0, 0) });
  p.push({ g: box(0.1, 0.1, 1.6), c: WOOD_D, m: M(0, 1.7, 0, 1, 1, 1, 0, Math.PI / 2, 0) });
  p.push({ g: gable(1.9, 1.5, 0.55), c: 0xa4513a, m: M(0, 1.78, 0, 1, 1, 1, 0, Math.PI / 2, 0) });
  p.push({ g: cyl(0.1, 0.1, 1.5, 8), c: WOOD, m: M(0, 1.45, 0, 1, 1, 1, 0, 0, Math.PI / 2) });
  p.push({ g: cyl(0.14, 0.12, 0.2, 8), c: 0x7a5232, m: M(0.3, 1.0, 0) });
  void rng;
  return p;
}

function tower(rng: Rng): Piece[] {
  const p: Piece[] = [];
  const s = 1.5;
  p.push({ g: box(s + 0.3, 0.5, s + 0.3), c: STONE_D, m: M(0, 0.25, 0) });
  for (let i = 0; i < 6; i++) p.push({ g: box(s - i * 0.03, 0.55, s - i * 0.03), c: i % 2 ? STONE : 0x9a968c, m: M(0, 0.7 + i * 0.55, 0) });
  const top = 0.7 + 6 * 0.55;
  p.push({ g: box(s + 0.7, 0.18, s + 0.7), c: WOOD, m: M(0, top, 0) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.push({ g: box(0.12, 1.2, 0.12), c: WOOD_D, m: M(sx * (s / 2 + 0.25), top + 0.7, sz * (s / 2 + 0.25)) });
  for (const k of [-1, 1]) { p.push({ g: box(s + 0.7, 0.08, 0.06), c: WOOD, m: M(0, top + 0.6, k * (s / 2 + 0.3)) }); p.push({ g: box(0.06, 0.08, s + 0.7), c: WOOD, m: M(k * (s / 2 + 0.3), top + 0.6, 0) }); }
  const cone = new THREE.ConeGeometry((s + 1.1) / Math.SQRT2, 1.3, 4);
  p.push({ g: cone, c: 0xa4513a, m: M(0, top + 1.2 + 0.65, 0, 1, 1, 1, 0, Math.PI / 4, 0) });
  p.push({ g: cyl(0.025, 0.025, 1.0, 6), c: WOOD_D, m: M(0, top + 2.4, 0) });
  p.push({ g: box(0.5, 0.3, 0.02), c: 0xc0392b, m: M(0.26, top + 2.7, 0) });
  p.push({ g: box(0.34, 0.5, 0.06), c: 0x2a2220, m: M(0, 0.9, s / 2 + 0.03) });
  p.push({ g: box(0.1, 0.4, 0.06), c: 0x1a1816, m: M(0, 2.6, s / 2 + 0.02) });
  p.push({ g: box(0.1, 0.4, 0.06), c: 0x1a1816, m: M(0, 2.6, -s / 2 - 0.02) });
  void rng;
  return p;
}


function tavern(rng: Rng): Piece[] {
  const w = 3.2, d = 3.0, h1 = 1.7, h2 = 1.3;
  const p: Piece[] = [];
  const roof = rng.pick([0x8e4a38, 0x6f4a3a]);
  p.push({ g: box(w + 0.2, 0.3, d + 0.2), c: STONE, m: M(0, 0.15, 0) });
  p.push({ g: box(w, h1, d), c: 0xe2d2b0, m: M(0, 0.3 + h1 / 2, 0) });
  p.push({ g: box(w + 0.25, h2, d + 0.25), c: 0xd8c39a, m: M(0, 0.3 + h1 + h2 / 2, 0) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.push({ g: box(0.16, h1 + h2, 0.16), c: WOOD, m: M(sx * w / 2, 0.3 + (h1 + h2) / 2, sz * d / 2) });
  p.push({ g: box(w + 0.3, 0.12, d + 0.3), c: WOOD, m: M(0, 0.3 + h1, 0) });
  const rh = 1.3, top = 0.3 + h1 + h2;
  p.push({ g: gable(w + 0.8, d + 0.7, rh), c: roof, m: M(0, top, 0) });
  p.push({ g: box(0.14, 0.1, d + 0.75), c: WOOD_D, m: M(0, top + rh + 0.02, 0) });
  p.push({ g: box(0.9, 1.35, 0.1), c: WOOD_D, m: M(0, 0.3 + 0.68, d / 2 + 0.02) });
  p.push({ g: box(0.8, 1.25, 0.11), c: 0x7a4a2a, m: M(0, 0.3 + 0.63, d / 2 + 0.03) });
  window_(p, -1.05, 1.5, d / 2 + 0.03, 0); window_(p, 1.05, 1.5, d / 2 + 0.03, 0);
  window_(p, -0.8, 2.75, d / 2 + 0.15, 0); window_(p, 0.8, 2.75, d / 2 + 0.15, 0);
  p.push({ g: box(0.05, 0.05, 0.7), c: 0x33302d, m: M(1.55, 2.2, d / 2 + 0.45) });
  p.push({ g: box(0.5, 0.4, 0.05), c: 0xd0a040, m: M(1.55, 1.95, d / 2 + 0.8) });
  for (let i = 0; i < 2; i++) p.push({ g: cyl(0.27, 0.25, 0.6, 12), c: 0x7a5232, m: M(-w / 2 - 0.5, 0.3, -0.5 + i * 0.65) });
  p.push({ g: box(1.2, 0.08, 0.5), c: WOOD, m: M(w / 2 + 0.7, 0.55, 0.6) });
  p.push({ g: box(1.0, 0.04, 0.2), c: WOOD_D, m: M(w / 2 + 0.7, 0.3, 1.0) });
  chimney(p, w * 0.3, top + 0.35, -d * 0.2, 1.0);
  return p;
}

function market(rng: Rng): Piece[] {
  const p: Piece[] = [];
  const cols = [[0xc0392b, 0xefe6d2], [0x2f6fa0, 0xefe6d2], [0x3a8a4a, 0xefe6d2]][rng.int(0, 2)];
  const w = 3.2, d = 2.4;
  p.push({ g: box(w + 1.0, 0.1, d + 1.6), c: 0xa8a090, m: M(0, 0.05, 0.3) });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) p.push({ g: box(0.13, 2.1, 0.13), c: WOOD, m: M(sx * w / 2, 1.1, sz * d / 2) });
  for (let i = 0; i < 8; i++) p.push({ g: box(w / 8 + 0.02, 0.07, d + 0.9), c: cols[i % 2], m: M(-w / 2 + (i + 0.5) * w / 8, 2.15 - Math.abs(i - 3.5) * 0.0, 0.0, 1, 1, 1, 0, 0, 0) });
  p.push({ g: box(w + 0.1, 0.5, 0.06), c: cols[0], m: M(0, 1.95, d / 2 + 0.45) });
  p.push({ g: box(w - 0.3, 0.12, 0.7), c: WOOD, m: M(0, 0.8, d / 2 - 0.3) });
  p.push({ g: box(w - 0.3, 0.7, 0.6), c: WOOD_D, m: M(0, 0.45, d / 2 - 0.3) });
  const goods = [0xd8b85a, 0xc0392b, 0x7aa84a, 0xe08a3a];
  for (let i = 0; i < 4; i++) p.push({ g: sph(0.2, 8, 6), c: goods[i], m: M(-1.0 + i * 0.66, 1.0, d / 2 - 0.3) });
  for (let i = 0; i < 3; i++) p.push({ g: box(0.5, 0.5, 0.5), c: 0x9a6f40, m: M(-w / 2 + 0.3 + i * 0.6, 0.3, -d / 2 + 0.3, 1, 1, 1, 0, i * 0.3, 0) });
  p.push({ g: cyl(0.3, 0.27, 0.65, 12), c: 0x7a5232, m: M(w / 2 + 0.2, 0.33, -0.2) });
  return p;
}

function chapel(rng: Rng): Piece[] {
  const p: Piece[] = [];
  const w = 2.6, d = 3.6, h = 2.1;
  p.push({ g: box(w + 0.3, 0.35, d + 0.3), c: STONE_D, m: M(0, 0.175, 0) });
  for (let i = 0; i < 7; i++) p.push({ g: box(w - (i % 2) * 0.02, 0.3, d - (i % 2) * 0.02), c: i % 2 ? 0xd2cdc0 : 0xc8c2b4, m: M(0, 0.35 + 0.15 + i * 0.3, 0) });
  const rh = 1.5;
  p.push({ g: gable(w + 0.6, d + 0.6, rh), c: 0x5f6870, m: M(0, 0.35 + h, 0) });
  p.push({ g: box(0.14, 0.1, d + 0.65), c: WOOD_D, m: M(0, 0.35 + h + rh + 0.02, 0) });
  const tx = 0, tz = -d / 2 + 0.5, th = 2.2;
  p.push({ g: box(1.0, th, 1.0), c: 0xd2cdc0, m: M(tx, 0.35 + h + th / 2 - 0.3, tz) });
  const cone = new THREE.ConeGeometry(0.85, 1.3, 4);
  p.push({ g: cone, c: 0x5f6870, m: M(tx, 0.35 + h + th - 0.3 + 0.65, tz, 1, 1, 1, 0, Math.PI / 4, 0) });
  p.push({ g: box(0.06, 0.5, 0.06), c: 0xc8a050, m: M(tx, 0.35 + h + th + 0.7, tz) });
  p.push({ g: box(0.32, 0.06, 0.06), c: 0xc8a050, m: M(tx, 0.35 + h + th + 0.82, tz) });
  p.push({ g: box(0.3, 0.5, 0.06), c: 0x1a1816, m: M(0, 0.35 + h + th - 0.7, tz + 0.51) });
  p.push({ g: box(0.9, 1.4, 0.1), c: WOOD_D, m: M(0, 0.35 + 0.7, d / 2 + 0.02) });
  p.push({ g: box(0.8, 1.3, 0.11), c: 0x7a4a2a, m: M(0, 0.35 + 0.65, d / 2 + 0.03) });
  p.push({ g: sph(0.32, 10, 8), c: 0x6a8fb0, m: M(0, 1.9, d / 2 + 0.03, 1, 1.4, 0.2) });
  for (const s of [-1, 1]) { window_(p, s * (w / 2 + 0.03), 1.4, -0.3, s * Math.PI / 2); window_(p, s * (w / 2 + 0.03), 1.4, 0.9, s * Math.PI / 2); }
  void rng;
  return p;
}

const builders: Record<BuildingKind, (r: Rng) => Piece[]> = { house, farm, store, smithy, well, tower, tavern, market, chapel };

export function makeBuilding(kind: BuildingKind, rng: Rng): THREE.Mesh {
  const mesh = new THREE.Mesh(bake(builders[kind](rng)), sharedMat);
  mesh.castShadow = true; mesh.receiveShadow = true;
  mesh.userData.kind = kind;
  return mesh;
}
void glowMat;
