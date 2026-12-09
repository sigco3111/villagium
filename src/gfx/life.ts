import * as THREE from 'three';
/** small ambient life: a flock of birds circling the village by day, and waving pennants on tall buildings */
export class Life {
  readonly group = new THREE.Group();
  private birds: THREE.Mesh[] = []; private flags = new Map<number, { m: THREE.Mesh; base: Float32Array; ph: number }>();
  private birdMat = new THREE.MeshBasicMaterial({ color: 0x2a2f36, side: THREE.DoubleSide, transparent: true, opacity: 1 });
  private poleMat = new THREE.MeshLambertMaterial({ color: 0x5a4632 });
  private flagGeo = new THREE.PlaneGeometry(1.1, 0.6, 8, 1);
  constructor(n = 12) {
    const g = new THREE.BufferGeometry();
    // two wing triangles, a flat V seen from above; flapped by scaling Y in update
    g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0.22, -0.6, 0.12, -0.1, -0.6, 0.12, -0.1, 0, 0, 0.22, 0.6, 0.12, -0.1, 0.6, 0.12, -0.1], 3));
    for (let i = 0; i < n; i++) { const m = new THREE.Mesh(g, this.birdMat); m.frustumCulled = false; m.userData = { o: i * 0.9, r: 0.8 + (i % 4) * 0.12, h: i * 0.45 }; this.group.add(m); this.birds.push(m); }
  }
  /** pennant on a pole at the top of a building (idempotent per building id) */
  addFlag(id: number, x: number, y: number, z: number, color: number) {
    if (this.flags.has(id)) return;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.8, 5), this.poleMat); pole.position.set(x, y + 0.9, z);
    const m = new THREE.Mesh(this.flagGeo, new THREE.MeshLambertMaterial({ color, side: THREE.DoubleSide })); m.position.set(x + 0.58, y + 1.45, z);
    this.group.add(pole, m);
    this.flags.set(id, { m, base: Float32Array.from(this.flagGeo.attributes.position.array as ArrayLike<number>), ph: id * 1.7 });
  }
  update(t: number, cx: number, cz: number, night: number, rain: boolean, wind: number) {
    const show = night < 0.55 && !rain;
    this.birds.forEach((b, i) => {
      b.visible = show; if (!show) return;
      const u = b.userData as { o: number; r: number; h: number };
      const a = t * 0.16 * u.r + u.o, rad = 20 + 9 * Math.sin(t * 0.05 + u.h) + (i % 3) * 3;
      const x = cx + Math.cos(a) * rad, z = cz + Math.sin(a * 0.8) * rad * 0.8, y = 17 + 3 * Math.sin(t * 0.3 + u.h) + (i % 5) * 0.8;
      b.position.set(x, y, z); b.rotation.y = -a * 0 + Math.atan2(-Math.sin(a) * rad, Math.cos(a * 0.8) * rad * 0.8 * 0.8) - Math.PI / 2;
      b.scale.set(1, 1, 1); b.scale.y = 0.25 + Math.abs(Math.sin(t * 7 + u.o * 3)) * 1.1;
    });
    const amp = 0.12 + wind * 0.25;
    for (const f of this.flags.values()) {
      const pos = f.m.geometry.attributes.position as THREE.BufferAttribute; if (f.m.geometry === this.flagGeo) { f.m.geometry = this.flagGeo.clone(); }
      const p = f.m.geometry.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { const bx = f.base[i * 3], bz = f.base[i * 3 + 2]; const k = (bx + 0.55) / 1.1; p.setZ(i, bz + Math.sin(t * 4 + k * 5 + f.ph) * amp * k); p.setY(i, f.base[i * 3 + 1] + Math.sin(t * 3 + k * 3 + f.ph) * amp * 0.3 * k); }
      p.needsUpdate = true; void pos;
    }
  }
}
