import * as THREE from 'three';

type P = { x: number; y: number; z: number; vx: number; vy: number; vz: number; life: number; max: number; r: number; g: number; b: number };
/** Small additive particle pool: fire/smoke for raids, sparks for festivals. */
export class Fx {
  private pts: P[] = []; private geo = new THREE.BufferGeometry(); private N = 600;
  private pos = new Float32Array(600 * 3); private col = new Float32Array(600 * 3);
  mesh: THREE.Points; private fade = true;
  constructor(scene: THREE.Scene, size = 0.9, additive = true) {
    this.fade = additive;
    this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    this.geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    const c = document.createElement('canvas'); c.width = c.height = 32; const x = c.getContext('2d')!;
    const g = x.createRadialGradient(16, 16, 1, 16, 16, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 32, 32);
    this.mesh = new THREE.Points(this.geo, new THREE.PointsMaterial({ size, map: new THREE.CanvasTexture(c), vertexColors: true, transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, sizeAttenuation: true }));
    this.mesh.frustumCulled = false; scene.add(this.mesh);
  }
  emit(x: number, y: number, z: number, kind: 'fire' | 'spark' | 'rain' | 'snow' | 'clash' | 'smoke') {
    if (this.pts.length >= this.N) return;
    const r = Math.random;
    if (kind === 'clash') { this.pts.push({ x, y, z, vx: (r() - 0.5) * 3, vy: 1.5 + r() * 2.5, vz: (r() - 0.5) * 3, life: 0, max: 0.35 + r() * 0.25, r: 1, g: 0.85, b: 0.4 }); return; }
    if (kind === 'smoke') { this.pts.push({ x: x + (r() - 0.5) * 0.15, y, z: z + (r() - 0.5) * 0.15, vx: 0.25 + r() * 0.15, vy: 0.7 + r() * 0.3, vz: 0.1, life: 0, max: 2.4 + r(), r: 0.62, g: 0.62, b: 0.64 }); return; }
    if (kind === 'rain') { this.pts.push({ x: x + (r() - 0.5) * 36, y: y + 14 + r() * 4, z: z + (r() - 0.5) * 36, vx: 0.8, vy: -22, vz: 0.4, life: 0, max: 0.75, r: 0.55, g: 0.65, b: 0.85 }); return; }
    if (kind === 'snow') { this.pts.push({ x: x + (r() - 0.5) * 36, y: y + 12 + r() * 4, z: z + (r() - 0.5) * 36, vx: (r() - 0.5) * 1.2, vy: -2.2 - r(), vz: (r() - 0.5) * 1.2, life: 0, max: 5, r: 0.95, g: 0.97, b: 1 }); return; }
    if (kind === 'fire') this.pts.push({ x: x + (r() - 0.5) * 0.8, y, z: z + (r() - 0.5) * 0.8, vx: (r() - 0.5) * 0.3, vy: 1.2 + r() * 1.2, vz: (r() - 0.5) * 0.3, life: 0, max: 1 + r() * 0.8, r: 1, g: 0.45 + r() * 0.3, b: 0.1 });
    else this.pts.push({ x: x + (r() - 0.5) * 6, y: y + 4 + r() * 2, z: z + (r() - 0.5) * 6, vx: (r() - 0.5) * 0.6, vy: -0.5 - r() * 0.5, vz: (r() - 0.5) * 0.6, life: 0, max: 2.5 + r() * 1.5, r: 0.6 + r() * 0.4, g: 0.6 + r() * 0.4, b: 0.5 + r() * 0.5 });
  }
  update(dt: number) {
    let n = 0;
    this.pts = this.pts.filter((p) => (p.life += dt) < p.max);
    for (const p of this.pts) {
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      const k = this.fade ? 1 - p.life / p.max : 1;
      this.pos[n * 3] = p.x; this.pos[n * 3 + 1] = p.y; this.pos[n * 3 + 2] = p.z;
      this.col[n * 3] = p.r * k; this.col[n * 3 + 1] = p.g * k; this.col[n * 3 + 2] = p.b * k; n++;
    }
    this.geo.setDrawRange(0, n);
    (this.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true; (this.geo.attributes.color as THREE.BufferAttribute).needsUpdate = true;
  }
}
