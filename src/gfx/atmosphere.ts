import * as THREE from 'three';
import { makeRng } from '../rng';

/** soft cloud card texture, painted at runtime (no external assets) */
function blobTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const x = c.getContext('2d')!;
  const rng = makeRng(0xc10d);
  for (let i = 0; i < 26; i++) {
    const cx = 40 + rng.next() * 176, cy = 46 + rng.next() * 44, r = 14 + rng.next() * 26;
    const g = x.createRadialGradient(cx, cy, 1, cx, cy, r);
    const a = 0.16 + rng.next() * 0.2;
    g.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 6.283); x.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** wind-sheared streaks for the high cirrus ring */
function cirrusTexture(): THREE.CanvasTexture {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128;
  const x = c.getContext('2d')!;
  const rng = makeRng(0xc122);
  for (let i = 0; i < 90; i++) {
    const sx = rng.next() * 1024, sy = 10 + rng.next() * 108, len = 40 + rng.next() * 120;
    const grad = x.createLinearGradient(sx, sy, sx + len, sy);
    const a = 0.05 + rng.next() * 0.1;
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.5, `rgba(255,255,255,${a.toFixed(3)})`);
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    x.strokeStyle = grad; x.lineWidth = 2 + rng.next() * 5;
    x.beginPath(); x.moveTo(sx, sy);
    x.quadraticCurveTo(sx + len / 2, sy + (rng.next() - 0.5) * 14, sx + len, sy + (rng.next() - 0.5) * 8);
    x.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** clouds: anchored cumulus cards around the island plus a slowly turning cirrus ring */
export class Atmosphere {
  group = new THREE.Group();
  private mat: THREE.MeshBasicMaterial;
  private cirrusMat: THREE.MeshBasicMaterial;
  private cirrus: THREE.Mesh;
  private banks: THREE.Mesh;
  constructor(seed: number) {
    const rng = makeRng(seed ^ 0xa7ce);
    const tex = blobTexture();
    const pos: number[] = [], uv: number[] = [], idx: number[] = [];
    const n = 9;
    for (let i = 0; i < n; i++) {
      const az = (i / n) * Math.PI * 2 + rng.range(-0.2, 0.2);
      const dist = 150 + rng.next() * 70;
      const cx = Math.cos(az) * dist, cz = Math.sin(az) * dist, cy = 24 + rng.next() * 16;
      const w = 34 + rng.next() * 22, h = 10 + rng.next() * 6;
      const lx = -cz / dist, lz = cx / dist;
      const base = pos.length / 3;
      for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 1]] as const) {
        pos.push(cx + (u - 0.5) * w * lx, cy + (v - 0.5) * h, cz + (u - 0.5) * w * lz);
        uv.push(u, v);
      }
      idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    this.mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.9, depthWrite: false, fog: false, side: THREE.DoubleSide });
    this.mat.forceSinglePass = true;
    this.banks = new THREE.Mesh(g, this.mat);
    this.banks.renderOrder = -5; this.banks.frustumCulled = false;
    const ct = cirrusTexture(); ct.repeat.set(2, 1);
    this.cirrusMat = new THREE.MeshBasicMaterial({ map: ct, transparent: true, opacity: 0.5, depthWrite: false, fog: false, side: THREE.BackSide });
    this.cirrus = new THREE.Mesh(new THREE.CylinderGeometry(230, 230, 40, 40, 1, true), this.cirrusMat);
    this.cirrus.position.y = 55; this.cirrus.renderOrder = -6; this.cirrus.frustumCulled = false;
    this.group.add(this.banks, this.cirrus);
  }
  /** dt seconds, tint: white by day, warm near dusk; night dims clouds */
  update(dt: number, tint: THREE.Color, night: number) {
    this.cirrus.rotation.y += dt * 0.004;
    this.banks.rotation.y += dt * 0.0012;
    const k = 1 - Math.min(0.82, night * 1.05);
    this.mat.color.copy(tint).multiplyScalar(k);
    this.cirrusMat.color.copy(this.mat.color).multiplyScalar(0.9);
  }
  setVisible(v: boolean) { this.group.visible = v; }
}
