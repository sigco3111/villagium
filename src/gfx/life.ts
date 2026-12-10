import * as THREE from 'three';
/** small ambient life: a flock of birds circling the village by day, and waving pennants on tall buildings */
export class Life {
  readonly group = new THREE.Group();
  private birds: THREE.Mesh[] = []; private flags = new Map<number, { m: THREE.Mesh; base: Float32Array; ph: number }>();
  private birdMat = new THREE.MeshBasicMaterial({ color: 0x2a2f36, side: THREE.DoubleSide, transparent: true, opacity: 1 });
  private poleMat = new THREE.MeshLambertMaterial({ color: 0x5a4632 });
  private flagGeo = new THREE.PlaneGeometry(1.1, 0.6, 8, 1);
  private deer: THREE.Group[] = [];
  /** wild deer grazing in the forest ring, one per head in the sim's wildlife count; they drift slowly and keep apart */
  setDeer(n: number, t: number, heightAt: (x: number, z: number) => number, isLand: (x: number, z: number) => boolean, hide: boolean) {
    n = Math.min(24, Math.max(0, Math.round(n)));
    while (this.deer.length < n) {
      const g = new THREE.Group(), body = new THREE.MeshLambertMaterial({ color: 0x9a6a3c });
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.4), body); b.position.y = 0.62;
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.26), body); h.position.set(0.55, 0.95, 0);
      for (const [x, z] of [[-0.3, -0.14], [-0.3, 0.14], [0.3, -0.14], [0.3, 0.14]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.45, 0.1), body); l.position.set(x, 0.22, z); g.add(l); }
      g.add(b, h); g.scale.setScalar(1.5); const i = this.deer.length;
      g.userData = { a: i * 2.399, r: 32 + (i % 4) * 1.6, o: i * 1.3 }; this.group.add(g); this.deer.push(g);
    }
    this.deer.forEach((g, i) => {
      g.visible = i < n && !hide; if (!g.visible) return;
      const u = g.userData as { a: number; r: number; o: number };
      const a = u.a + Math.sin(t * 0.02 + u.o) * 0.35, rad = u.r + Math.sin(t * 0.031 + u.o * 2) * 2.5;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (!isLand(x, z)) { g.visible = false; return; }
      g.position.set(x, heightAt(x, z), z); g.rotation.y = -(a + Math.PI / 2) + Math.sin(t * 0.4 + u.o) * 0.6; g.rotation.z = 0;
    });
  }
  private wolves: THREE.Group[] = [];
  /** winter wolf pack lurking at the forest edge, dark box animals that pace slowly */
  setWolves(n: number, t: number, heightAt: (x: number, z: number) => number, isLand: (x: number, z: number) => boolean, hide: boolean) {
    n = Math.min(4, Math.max(0, n));
    while (this.wolves.length < n) {
      const g = new THREE.Group(), body = new THREE.MeshLambertMaterial({ color: 0x4a4d55 });
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.4, 0.3), body); b.position.y = 0.5;
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, 0.24), body); h.position.set(0.5, 0.72, 0);
      for (const [x, z] of [[-0.28, -0.1], [-0.28, 0.1], [0.28, -0.1], [0.28, 0.1]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.4, 0.09), body); l.position.set(x, 0.2, z); g.add(l); }
      g.add(b, h); g.scale.setScalar(1.5); g.userData = { o: this.wolves.length * 1.9 }; this.group.add(g); this.wolves.push(g);
    }
    this.wolves.forEach((g, i) => {
      g.visible = i < n && !hide; if (!g.visible) return;
      const o = (g.userData as { o: number }).o, a = 0.8 + o + Math.sin(t * 0.04 + o) * 0.5, rad = 26 + (i % 2) * 2 + Math.sin(t * 0.05 + o) * 1.5;
      const x = Math.cos(a) * rad, z = Math.sin(a) * rad;
      if (!isLand(x, z)) { g.visible = false; return; }
      g.position.set(x, heightAt(x, z), z); g.rotation.y = -(a + Math.PI / 2) + Math.sin(t * 0.5 + o) * 0.5;
    });
  }
  private herd: THREE.Group[] = [];
  /** sheep grazing beside the farms, one per head */
  setHerd(n: number, farms: { x: number; z: number }[], t: number, heightAt: (x: number, z: number) => number, hide: boolean) {
    n = Math.min(40, Math.max(0, Math.round(n)));
    while (this.herd.length < n) {
      const g = new THREE.Group(), wool = new THREE.MeshLambertMaterial({ color: 0xf1ede2 }), dark = new THREE.MeshLambertMaterial({ color: 0x3a3631 });
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.4, 0.36), wool); b.position.y = 0.4;
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.2, 0.2), dark); h.position.set(0.38, 0.5, 0);
      for (const [x, z] of [[-0.2, -0.1], [-0.2, 0.1], [0.2, -0.1], [0.2, 0.1]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.22, 0.07), dark); l.position.set(x, 0.11, z); g.add(l); }
      g.add(b, h); g.scale.setScalar(1.3); g.userData = { o: this.herd.length * 1.7 }; this.group.add(g); this.herd.push(g);
    }
    this.herd.forEach((g, i) => {
      g.visible = i < n && !hide && farms.length > 0; if (!g.visible) return;
      const f = farms[i % farms.length], o = (g.userData as { o: number }).o, a = i * 2.4 + Math.sin(t * 0.05 + o) * 0.5, r = 4.2 + (i % 3) * 0.9;
      const x = f.x + Math.cos(a) * r, z = f.z + Math.sin(a) * r;
      g.position.set(x, heightAt(x, z), z); g.rotation.y = -a + Math.sin(t * 0.3 + o) * 0.8;
    });
  }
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
