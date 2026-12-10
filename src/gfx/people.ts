import * as THREE from 'three';
import { bake, box, cap, cyl, M, Piece, sph, sharedMat } from './bake';
import { Rng } from '../rng';

export type Role = 'villager' | 'farmer' | 'builder' | 'guard' | 'merchant' | 'elder' | 'child' | 'raider' | 'hunter' | 'woodcutter' | 'miner' | 'fisher' | 'herder' | 'smith' | 'priest' | 'healer' | 'brewer' | 'bard' | 'weaver' | 'scout' | 'teacher';
export const ROLES: Role[] = ['villager', 'farmer', 'builder', 'guard', 'merchant', 'elder', 'child'];

const SKIN = [0xf2cfae, 0xe8b996, 0xd7a07a, 0xbf8660, 0xa06a47, 0x7d4d33, 0xf6dcc4];
const HAIR = [0x2a1d17, 0x4a2f20, 0x6b4428, 0x1c1c20, 0x8a5a2b, 0xb9854a, 0xd9c08a, 0x5d3a2a];
const TUNIC = [0x9a4a3e, 0x4f7a6a, 0x5b6f96, 0xc09a55, 0x7a5c8a, 0x8d6e4a, 0x6f8c52, 0xb5654a, 0x4a5f78];
const PANTS = [0x5a4636, 0x3f4a56, 0x6a5a45, 0x4a4036, 0x38424a];

export type PersonLook = {
  role: Role; skin: number; hair: number; tunic: number; pants: number; hairStyle: number;
  height: number; width: number; female: boolean;
};

export const ROLE_COAT: Partial<Record<Role, number>> = { hunter: 0x4f7a3a, woodcutter: 0x8a5a2b, miner: 0x6b7078, fisher: 0x3a6f9a, herder: 0x9a9a4a, smith: 0x3a3436, priest: 0xeeeeee, healer: 0x2f9a8f, brewer: 0xd18a2a, bard: 0x8a4fb0, weaver: 0xd86a9a, scout: 0x2f5a3a, teacher: 0x2b3f7a };
export function rollLook(rng: Rng, role: Role): PersonLook {
  const female = rng.chance(0.5);
  let height = rng.range(0.94, 1.08);
  if (female) height *= 0.95;
  const elder = role === 'elder';
  return {
    role, female, height: role === 'child' ? 1 : height, width: rng.range(0.9, 1.12),
    skin: rng.pick(SKIN), hair: elder ? rng.pick([0xcfcfcf, 0xe6e6e6, 0xaaaaaa]) : rng.pick(HAIR),
    tunic: ROLE_COAT[role] ?? (role === 'guard' ? rng.pick([0x5a6a7a, 0x6a4a4a, 0x4a5a6a]) : rng.pick(TUNIC)),
    pants: rng.pick(PANTS), hairStyle: rng.int(0, 4),
  };
}

export class Person {
  root = new THREE.Group();
  private body: THREE.Mesh; private armL: THREE.Mesh; private armR: THREE.Mesh; private legL: THREE.Mesh; private legR: THREE.Mesh;
  phase = Math.random() * 6.28;
  constructor(public look: PersonLook) {
    const L = look;
    const w = L.width * (L.female ? 0.92 : 1);
    const child = L.role === 'child';
    const body: Piece[] = [];
    // hips and torso
    body.push({ g: cap(0.19 * w, 0.14, 10), c: L.pants, m: M(0, 0.93, 0, 1, 1, 0.78) });
    body.push({ g: cap(0.2 * w, 0.34, 10), c: L.tunic, m: M(0, 1.2, 0, L.female ? 0.95 : 1.05, 1, 0.76) });
    body.push({ g: cyl(0.215 * w, 0.215 * w, 0.06, 14), c: 0x4a3426, m: M(0, 1.0, 0, 1, 1, 0.8) });
    body.push({ g: box(0.06, 0.07, 0.02), c: 0xc8a050, m: M(0, 1.0, 0.18 * w) });
    // tunic skirt flare
    body.push({ g: cyl(0.2 * w, 0.26 * w, 0.2, 12), c: L.tunic, m: M(0, 0.9, 0, 1, 1, 0.8) });
    // neck + head
    const hs = child ? 1.2 : 1;
    body.push({ g: cyl(0.065, 0.075, 0.1, 8), c: L.skin, m: M(0, 1.5, 0) });
    body.push({ g: sph(0.15, 14, 10), c: L.skin, m: M(0, 1.68, 0, 0.95 * hs, 1.1 * hs, 1.0 * hs) });
    body.push({ g: sph(0.022, 6, 5), c: 0x2a2220, m: M(-0.055 * hs, 1.69, 0.14 * hs) });
    body.push({ g: sph(0.022, 6, 5), c: 0x2a2220, m: M(0.055 * hs, 1.69, 0.14 * hs) });
    body.push({ g: sph(0.03, 6, 5), c: L.skin, m: M(0, 1.655, 0.152 * hs, 1, 1, 0.9) });
    body.push({ g: sph(0.03, 6, 5), c: 0xc9807a, m: M(0, 1.615, 0.135 * hs, 1.6, 0.5, 0.6) });
    body.push({ g: sph(0.04, 6, 5), c: L.skin, m: M(-0.14 * hs, 1.68, 0) });
    body.push({ g: sph(0.04, 6, 5), c: L.skin, m: M(0.14 * hs, 1.68, 0) });
    this.addHair(body, L, hs);
    this.addGear(body, L, hs);
    this.body = new THREE.Mesh(bake(body), sharedMat);

    const mkLeg = (side: number) => {
      const p: Piece[] = [
        { g: cap(0.085 * w, 0.58, 8), c: L.pants, m: M(0, -0.38, 0) },
        { g: box(0.17, 0.1, 0.3), c: 0x35261c, m: M(0, -0.8, 0.05) },
      ];
      const m = new THREE.Mesh(bake(p), sharedMat);
      m.position.set(side * 0.1 * w, 0.88, 0);
      return m;
    };
    const mkArm = (side: number) => {
      const p: Piece[] = [
        { g: cap(0.07, 0.2, 8), c: L.tunic, m: M(0, -0.13, 0) },
        { g: cap(0.055, 0.22, 8), c: L.skin, m: M(0, -0.38, 0) },
        { g: sph(0.062, 8, 6), c: L.skin, m: M(0, -0.57, 0) },
      ];
      if (side > 0) this.addHeld(p, L);
      const m = new THREE.Mesh(bake(p), sharedMat);
      m.position.set(side * 0.27 * w, 1.38, 0);
      return m;
    };
    this.legL = mkLeg(-1); this.legR = mkLeg(1); this.armL = mkArm(-1); this.armR = mkArm(1);
    this.root.add(this.body, this.legL, this.legR, this.armL, this.armR);
    const sy = child ? 0.66 : L.height;
    this.root.scale.set(child ? 0.66 : 1, sy, child ? 0.66 : 1);
    if (L.role === 'elder') this.body.rotation.x = 0.12;
    this.root.traverse((o) => { o.castShadow = true; });
  }

  private addHair(b: Piece[], L: PersonLook, hs: number) {
    if (L.role === 'guard' || L.role === 'raider') return; // helmet handles it
    const c = L.hair;
    const style = L.role === 'elder' ? 0 : L.hairStyle;
    const cap_ = (th: number) => new THREE.SphereGeometry(0.162, 14, 9, 0, Math.PI * 2, 0, th);
    switch (style) {
      case 0: b.push({ g: cap_(Math.PI * 0.52), c, m: M(0, 1.69, -0.01, 0.97 * hs, 1.1 * hs, 1.02 * hs, -0.18) }); break;
      case 1:
        b.push({ g: cap_(Math.PI * 0.55), c, m: M(0, 1.69, -0.01, 0.97 * hs, 1.1 * hs, 1.02 * hs, -0.2) });
        b.push({ g: cap(0.11, 0.2, 8), c, m: M(0, 1.56, -0.09, 1, 1, 0.8) });
        break;
      case 2:
        b.push({ g: cap_(Math.PI * 0.5), c, m: M(0, 1.69, -0.01, 0.97 * hs, 1.1 * hs, 1.02 * hs, -0.15) });
        b.push({ g: sph(0.07, 8, 6), c, m: M(0, 1.84, -0.08) });
        break;
      case 3: b.push({ g: cap_(Math.PI * 0.62), c, m: M(0, 1.7, -0.015, 1, 1.12 * hs, 1.05 * hs, -0.28) }); break;
      default: b.push({ g: cap_(Math.PI * 0.42), c, m: M(0, 1.7, -0.01, 0.97 * hs, 1.1 * hs, 1.02 * hs, -0.1) }); break;
    }
  }

  private addGear(b: Piece[], L: PersonLook, hs: number) {
    switch (L.role) {
      case 'farmer':
        b.push({ g: cyl(0.34, 0.34, 0.015, 16), c: 0xd8bb6a, m: M(0, 1.8, 0) });
        b.push({ g: cyl(0.14, 0.17, 0.1, 12), c: 0xcfae5a, m: M(0, 1.85, 0) });
        break;
      case 'builder':
        b.push({ g: new THREE.SphereGeometry(0.17, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5), c: 0xc79a3d, m: M(0, 1.72, 0, 1, 1.05, 1) });
        b.push({ g: box(0.34, 0.025, 0.08), c: 0xc79a3d, m: M(0, 1.72, 0.14) });
        b.push({ g: box(0.34, 0.5, 0.02), c: 0x7a5530, m: M(0, 1.1, 0.165 * L.width, 0.9, 1, 1) }); // apron
        break;
      case 'guard':
      case 'raider': {
        const c = L.role === 'raider' ? 0x4a3f3a : 0x8c949c;
        b.push({ g: new THREE.SphereGeometry(0.172, 14, 9, 0, Math.PI * 2, 0, Math.PI * 0.62), c, m: M(0, 1.7, 0, 1, 1.1, 1.02) });
        b.push({ g: box(0.03, 0.12, 0.02), c, m: M(0, 1.66, 0.17) });
        if (L.role === 'guard') b.push({ g: cyl(0.01, 0.025, 0.12, 6), c: 0xb5483a, m: M(0, 1.9, 0) });
        b.push({ g: cap(0.215, 0.2, 10), c: L.role === 'raider' ? 0x5a4a44 : 0x7b8590, m: M(0, 1.28, 0, 1.08, 1, 0.82) });
        break;
      }
      case 'merchant':
        b.push({ g: cyl(0.16, 0.2, 0.12, 12), c: 0x7a3d3a, m: M(0, 1.84, 0) });
        b.push({ g: cyl(0.26, 0.26, 0.02, 14), c: 0x7a3d3a, m: M(0, 1.79, 0) });
        b.push({ g: box(0.5, 0.06, 0.34), c: 0x6a4a2f, m: M(0, 1.38, -0.2 * 1, 1, 1, 1) });
        break;
      case 'elder':
        b.push({ g: cap(0.07, 0.1, 6), c: 0xdadada, m: M(0, 1.58, 0.12, 1.3, 1, 0.9) }); // beard
        break;
      default: break;
    }
  }

  private addHeld(p: Piece[], L: PersonLook) {
    const wood = 0x6b4a2c;
    switch (L.role) {
      case 'farmer': p.push({ g: cyl(0.015, 0.015, 1.1, 6), c: wood, m: M(0, -0.45, 0.05, 1, 1, 1, 0.25) }, { g: box(0.2, 0.03, 0.05), c: 0x80858a, m: M(0, -0.98, 0.3) }); break;
      case 'builder': p.push({ g: cyl(0.02, 0.02, 0.4, 6), c: wood, m: M(0, -0.62, 0.1, 1, 1, 1, 1.2) }, { g: box(0.16, 0.08, 0.07), c: 0x6f757a, m: M(0, -0.62, 0.3) }); break;
      case 'guard': p.push({ g: cyl(0.014, 0.014, 1.7, 6), c: wood, m: M(0, -0.2, 0.05) }, { g: cyl(0.0, 0.04, 0.2, 6), c: 0xaab2ba, m: M(0, 0.78, 0.05) }); break;
      case 'raider': p.push({ g: cyl(0.02, 0.02, 0.7, 6), c: 0x4a3a2c, m: M(0, -0.5, 0.1, 1, 1, 1, 0.4) }, { g: box(0.05, 0.4, 0.16), c: 0x888b8e, m: M(0, -0.62, 0.32, 1, 1, 1, 0.4) }); break;
      case 'merchant': p.push({ g: box(0.22, 0.2, 0.22), c: 0x8a6a3a, m: M(0, -0.68, 0.1) }); break;
      case 'elder': p.push({ g: cyl(0.014, 0.018, 1.2, 6), c: 0x5a4028, m: M(0, -0.5, 0.06) }); break;
      default: break;
    }
  }

  /** speed in [0,1] where 1 is walking. */
  animate(dt: number, moving: number, t: number) {
    this.phase += dt * (3 + moving * 6);
    const s = Math.sin(this.phase) * 0.7 * moving;
    this.legL.rotation.x = s; this.legR.rotation.x = -s;
    this.armL.rotation.x = -s * 0.8;
    const guard = this.look.role === 'guard' || this.look.role === 'raider';
    this.armR.rotation.x = guard ? -0.2 : s * 0.8;
    const idle = (1 - moving) * Math.sin(t * 1.6 + this.look.height * 9) * 0.03;
    this.armL.rotation.z = 0.06 + idle; this.armR.rotation.z = -0.06 - idle;
    this.body.position.y = Math.abs(Math.sin(this.phase)) * 0.03 * moving;
  }
}
