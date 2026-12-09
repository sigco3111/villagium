import * as THREE from 'three';
import { fbm, hash2, makeRng } from '../rng';
import { bake, cap, cyl, M, Piece, sharedMat, sph } from './bake';

export const ISLAND_R = 56;
export const VILLAGE_R = 17;
const sstep = (a: number, b: number, x: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

export type TNode = { kind: 'tree' | 'rock' | 'bush'; x: number; z: number; mesh: THREE.InstancedMesh; idx: number; dormant: boolean; px: number; py: number; pz: number; ry: number; sx: number; sy: number; sz: number };
export const NODE_R = 34;
const _d = new THREE.Object3D();
export class Terrain {
  nodes: TNode[] = [];
  /** show a resource node at a fraction of its full size (0 hides it) */
  setNodeScale(n: TNode, f: number) {
    _d.position.set(n.px, n.py, n.pz); _d.rotation.set(0, n.ry, 0); const k = Math.max(f, 0.0001); _d.scale.set(n.sx * k, n.sy * k, n.sz * k); _d.updateMatrix();
    n.mesh.setMatrixAt(n.idx, _d.matrix); n.mesh.instanceMatrix.needsUpdate = true;
  }
  ground!: THREE.Mesh;
  group = new THREE.Group();
  /** village flat area is an ellipse stretched along the seeded growth axis (same constant as Sim) so the settlement can elongate */
  private readonly axCos: number; private readonly axSin: number;
  constructor(public seed: number) {
    const axA = makeRng(seed ^ 0x4a15).range(0, Math.PI);
    this.axCos = Math.cos(axA); this.axSin = Math.sin(axA);
    this.build();
  }
  heightAt(x: number, z: number): number {
    const r = Math.hypot(x, z);
    const d = r / ISLAND_R;
    const mask = 1 - sstep(0.45, 1.0, d);
    const n = fbm(x / 26 + 11, z / 26 + 7, this.seed, 4);
    let h = mask * 2.4 - 1.1 + (n - 0.5) * 2.6 * (0.35 + mask * 0.65);
    const hills = Math.max(0, fbm(x / 20 + 40, z / 20 - 15, this.seed + 5, 3) - 0.5) * 16 * mask;
    const ex = x * this.axCos + z * this.axSin, ez = -x * this.axSin + z * this.axCos;
    const er = Math.hypot(ex / 1.45, ez);
    const vf = 1 - sstep(VILLAGE_R - 2, VILLAGE_R + 8, er);
    h += hills * (1 - vf);
    return h * (1 - vf) + (0.9 + (n - 0.5) * 0.15) * vf;
  }
  isLand(x: number, z: number) { return this.heightAt(x, z) > 0.35; }

  private build() {
    const size = ISLAND_R * 2.6, seg = 130;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const col = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const h = this.heightAt(x, z);
      pos.setY(i, h);
      const j = (hash2(Math.round(x * 4), Math.round(z * 4), this.seed) - 0.5) * 0.06;
      const nv = fbm(x / 6, z / 6, this.seed + 99, 2);
      if (h < -0.15) c.setHex(0x5f8f8d);
      else if (h < 0.18) c.setHex(0xd9c795);
      else if (h < 0.45) c.setHex(0xd9c795).lerp(new THREE.Color(0x86b35e), sstep(0.18, 0.45, h));
      else if (h > 5.2) c.setHex(0xe3e6e8).lerp(new THREE.Color(0x8d8a82), 0.2);
      else if (h > 3.4) c.setHex(0x8d8a82).lerp(new THREE.Color(0x86b35e), 1 - sstep(3.4, 4.6, h));
      else {
        c.setHex(0x86b35e).lerp(new THREE.Color(0x6f9e4f), nv).lerp(new THREE.Color(0x9bc26a), (1 - nv) * 0.35);
        const patch = fbm(x / 9 + 3, z / 9 - 8, this.seed + 77, 2);
        const mottle = fbm(x / 2.3 - 5, z / 2.3 + 9, this.seed + 78, 2);
        c.lerp(new THREE.Color(0xa9b25e), sstep(0.62, 0.8, patch) * 0.5); // dry summer patches
        c.lerp(new THREE.Color(0x5d9247), sstep(0.66, 0.85, 1 - patch) * 0.45); // lush dark patches
        c.offsetHSL(0, 0, (mottle - 0.5) * 0.07);
      }
      // village ground: warm trodden earth near plaza
      const r = Math.hypot(x, z);
      if (r < 6.5) c.lerp(new THREE.Color(0xbfae88), 1 - sstep(3.2, 6.5, r));
      c.offsetHSL(0, 0, j);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.computeVertexNormals();
    const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    mesh.receiveShadow = true; this.ground = mesh;
    this.group.add(mesh);

    const water = new THREE.Mesh(
      new THREE.CircleGeometry(260, 48).rotateX(-Math.PI / 2),
      new THREE.MeshStandardMaterial({ color: 0x4a9ab8, roughness: 0.25, metalness: 0.05, transparent: true, opacity: 0.86 }),
    );
    water.position.y = 0;
    water.receiveShadow = true;
    this.group.add(water);
    this.water = water;
    this.scatter();
  }
  water!: THREE.Mesh;

  private scatter() {
    const rng = makeRng(this.seed ^ 0x5eed);
    const pine: Piece[] = [
      { g: cyl(0.12, 0.18, 0.9, 6), c: 0x6a4a2e, m: M(0, 0.45, 0) },
      { g: new THREE.ConeGeometry(0.95, 1.5, 7), c: 0x3f7a4a, m: M(0, 1.5, 0) },
      { g: new THREE.ConeGeometry(0.75, 1.3, 7), c: 0x4a8a52, m: M(0, 2.3, 0) },
      { g: new THREE.ConeGeometry(0.5, 1.1, 7), c: 0x569a5c, m: M(0, 3.0, 0) },
    ];
    const oak: Piece[] = [
      { g: cyl(0.14, 0.2, 1.3, 6), c: 0x6f4c30, m: M(0, 0.65, 0) },
      { g: sph(1.0, 9, 7), c: 0x6fa24c, m: M(0, 2.0, 0, 1, 0.9, 1) },
      { g: sph(0.7, 8, 6), c: 0x82b458, m: M(0.5, 2.5, 0.2) },
      { g: sph(0.65, 8, 6), c: 0x5f9444, m: M(-0.5, 1.8, -0.3) },
    ];
    const bush: Piece[] = [
      { g: sph(0.5, 8, 6), c: 0x5f9444, m: M(0, 0.3, 0, 1, 0.7, 1) },
      { g: sph(0.35, 7, 5), c: 0x72a64e, m: M(0.3, 0.35, 0.1) },
    ];
    const rock: Piece[] = [
      { g: new THREE.DodecahedronGeometry(0.6, 0), c: 0x8d8a82, m: M(0, 0.25, 0, 1, 0.65, 0.9) },
      { g: new THREE.DodecahedronGeometry(0.35, 0), c: 0x9e9a92, m: M(0.5, 0.12, 0.2) },
    ];
    const defs = [
      { p: pine, n: 260, sc: [0.8, 1.35], minH: 0.7, maxH: 4.6 },
      { p: oak, n: 150, sc: [0.8, 1.25], minH: 0.7, maxH: 3.2 },
      { p: bush, n: 160, sc: [0.7, 1.4], minH: 0.5, maxH: 4 },
      { p: rock, n: 70, sc: [0.7, 1.8], minH: 0.2, maxH: 6 },
    ];
    const taken: [number, number][] = [];
    const dummy = new THREE.Object3D();
    for (const def of defs) {
      const im = new THREE.InstancedMesh(bake(def.p), sharedMat, Math.round(def.n * 1.35));
      im.castShadow = true; im.receiveShadow = true;
      let k = 0, guard = 0; const isTree = def.p === pine || def.p === oak; const kind = isTree ? 'tree' : def.p === rock ? 'rock' : 'bush';
      const total = isTree ? Math.round(def.n * 1.35) : def.n;
      while (k < total && guard++ < total * 40) {
        const a = rng.range(0, Math.PI * 2), r = Math.sqrt(rng.next()) * ISLAND_R * 0.95;
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        const h = this.heightAt(x, z);
        if (h < def.minH || h > def.maxH || r < VILLAGE_R + 1.5) continue;
        if (def.p === pine || def.p === oak) {
          const nf = fbm(x / 14, z / 14, this.seed + 3, 2);
          if (nf < 0.42) continue; // clearings
        }
        if (taken.some(([tx, tz]) => (tx - x) ** 2 + (tz - z) ** 2 < 2.4)) continue;
        taken.push([x, z]);
        const s = rng.range(def.sc[0], def.sc[1]);
        const ry = rng.range(0, 6.28), sy = s * rng.range(0.9, 1.15);
        dummy.position.set(x, h - 0.05, z);
        dummy.rotation.set(0, ry, 0);
        dummy.scale.set(s, sy, s);
        dummy.updateMatrix();
        const near = r < NODE_R;
        const dormant = isTree && near && hash2(Math.round(x * 10), Math.round(z * 10), this.seed + 9) < 0.26; // spare slots: saplings can spread here later
        if (near) { this.nodes.push({ kind, x, z, mesh: im, idx: k, dormant, px: x, py: h - 0.05, pz: z, ry, sx: s, sy, sz: s }); }
        if (dormant) { dummy.scale.set(0.0001, 0.0001, 0.0001); dummy.updateMatrix(); }
        im.setMatrixAt(k++, dummy.matrix);
      }
      im.count = k;
      this.group.add(im);
    }
    this.groundCover(rng);
    void cap;
  }
  /** decorative undergrowth (no sim nodes): grass tufts and meadow flowers, 2 instanced draws */
  covers: THREE.Object3D[] = [];
  private groundCover(rng: ReturnType<typeof makeRng>) {
    const tuft: Piece[] = [-0.12, 0, 0.12].map((o, i) => ({ g: new THREE.ConeGeometry(0.05, 0.42 + i * 0.06, 4), c: [0x7fae4e, 0x93bd5a, 0x6c9a44][i], m: M(o * 1.2, 0.2, o * 0.6, 1, 1, 1) }));
    const flower: Piece[] = [
      { g: cyl(0.012, 0.012, 0.3, 4), c: 0x5f8f3e, m: M(0, 0.15, 0) }, { g: sph(0.07, 6, 5), c: 0xf2d36b, m: M(0, 0.32, 0) },
      { g: cyl(0.012, 0.012, 0.24, 4), c: 0x5f8f3e, m: M(0.15, 0.12, 0.08) }, { g: sph(0.06, 6, 5), c: 0xe8e6f2, m: M(0.15, 0.26, 0.08) },
      { g: cyl(0.012, 0.012, 0.26, 4), c: 0x5f8f3e, m: M(-0.12, 0.13, 0.1) }, { g: sph(0.06, 6, 5), c: 0xd8788a, m: M(-0.12, 0.28, 0.1) },
    ];
    const bloom: Piece[] = [ // lavender spikes + poppies
      { g: cyl(0.014, 0.014, 0.4, 4), c: 0x5f8f3e, m: M(0, 0.2, 0) }, { g: new THREE.ConeGeometry(0.05, 0.22, 5), c: 0x8a6fc0, m: M(0, 0.48, 0) },
      { g: cyl(0.012, 0.012, 0.34, 4), c: 0x5f8f3e, m: M(0.14, 0.17, 0.06) }, { g: sph(0.055, 6, 5), c: 0xd8453a, m: M(0.14, 0.36, 0.06) },
      { g: cyl(0.014, 0.014, 0.36, 4), c: 0x5f8f3e, m: M(-0.13, 0.18, 0.09) }, { g: new THREE.ConeGeometry(0.045, 0.2, 5), c: 0x7a63b8, m: M(-0.13, 0.44, 0.09) },
    ];
    const crag: Piece[] = [
      { g: new THREE.DodecahedronGeometry(0.9, 0), c: 0x84827c, m: M(0, 0.3, 0, 1, 0.7, 0.9) },
      { g: new THREE.DodecahedronGeometry(0.55, 0), c: 0x94918a, m: M(0.7, 0.15, 0.3) },
      { g: new THREE.DodecahedronGeometry(0.4, 0), c: 0x77756f, m: M(-0.6, 0.1, -0.2) },
    ];
    const dummy = new THREE.Object3D();
    for (const [pcs, n, sc] of [[tuft, 900, [0.8, 1.6]], [flower, 260, [0.9, 1.5]], [bloom, 220, [0.9, 1.5]], [crag, 26, [1.2, 2.6]]] as const) {
      const im = new THREE.InstancedMesh(bake(pcs as Piece[]), sharedMat, n); im.receiveShadow = true;
      let k = 0, guard = 0;
      while (k < n && guard++ < n * 30) {
        const a = rng.range(0, Math.PI * 2), r = Math.sqrt(rng.next()) * ISLAND_R * 0.95;
        const x = Math.cos(a) * r, z = Math.sin(a) * r, h = this.heightAt(x, z);
        if (pcs === crag) { if (h < 0.36 || h > 1.1 || r < ISLAND_R * 0.55) continue; } // shoreline rocks
        else if (h < 0.45 || h > 3.6 || r < VILLAGE_R + 0.8) continue;
        if ((pcs === flower || pcs === bloom) && fbm(x / 6, z / 6, this.seed + (pcs === bloom ? 12 : 11), 2) < 0.55) continue; // flowers in patches
        const s = rng.range(sc[0], sc[1]); dummy.position.set(x, h - 0.02, z); dummy.rotation.set(0, rng.range(0, 6.28), 0); dummy.scale.set(s, s, s); dummy.updateMatrix(); im.setMatrixAt(k++, dummy.matrix);
      }
      im.count = k; this.group.add(im); this.covers.push(im);
    }
  }
}
