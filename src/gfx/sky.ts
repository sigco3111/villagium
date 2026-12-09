import * as THREE from 'three';

type Key = { h: number; sky: number; sun: number; sunI: number; hemiI: number; fog: number };
const KEYS: Key[] = [
  { h: 0, sky: 0x1d2a46, sun: 0xa8bff0, sunI: 0.62, hemiI: 0.95, fog: 0x253250 },
  { h: 5, sky: 0x27345a, sun: 0xa8bff0, sunI: 0.62, hemiI: 0.95, fog: 0x2e3c60 },
  { h: 6.5, sky: 0xf0a878, sun: 0xffb27a, sunI: 1.0, hemiI: 0.5, fog: 0xe9b890 },
  { h: 9, sky: 0x9cd0ee, sun: 0xfff1d6, sunI: 2.2, hemiI: 0.75, fog: 0xbfdcec },
  { h: 15, sky: 0x93c9ea, sun: 0xfff1d6, sunI: 2.2, hemiI: 0.75, fog: 0xbcd9ea },
  { h: 18, sky: 0xf0b07a, sun: 0xff9a5a, sunI: 1.3, hemiI: 0.55, fog: 0xe7b28a },
  { h: 19.5, sky: 0x4a3f66, sun: 0xff8a6a, sunI: 0.4, hemiI: 0.5, fog: 0x4a3f66 },
  { h: 21, sky: 0x222f50, sun: 0xa8bff0, sunI: 0.62, hemiI: 0.95, fog: 0x2a3858 },
  { h: 24, sky: 0x1d2a46, sun: 0xa8bff0, sunI: 0.62, hemiI: 0.95, fog: 0x253250 },
];

export class Sky {
  sun = new THREE.DirectionalLight(0xffffff, 2);
  hemi = new THREE.HemisphereLight(0xcfe6ff, 0x6a7a55, 0.7);
  constructor(public scene: THREE.Scene) {
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const c = this.sun.shadow.camera;
    c.left = -34; c.right = 34; c.top = 34; c.bottom = -34; c.near = 1; c.far = 160;
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.04;
    scene.add(this.sun, this.sun.target, this.hemi);
    scene.fog = new THREE.Fog(0xbfdcec, 90, 260);
    scene.background = new THREE.Color(0x9cd0ee);
  }
  night = 0;
  update(hour: number, focus: THREE.Vector3) {
    let a = KEYS[0], b = KEYS[1];
    for (let i = 0; i < KEYS.length - 1; i++) if (hour >= KEYS[i].h && hour <= KEYS[i + 1].h) { a = KEYS[i]; b = KEYS[i + 1]; break; }
    const t = (hour - a.h) / (b.h - a.h || 1);
    const lc = (x: number, y: number) => new THREE.Color(x).lerp(new THREE.Color(y), t);
    const sky = lc(a.sky, b.sky);
    (this.scene.background as THREE.Color).copy(sky);
    (this.scene.fog as THREE.Fog).color.copy(lc(a.fog, b.fog));
    this.sun.color.copy(lc(a.sun, b.sun));
    this.sun.intensity = a.sunI + (b.sunI - a.sunI) * t;
    this.hemi.intensity = a.hemiI + (b.hemiI - a.hemiI) * t;
    this.night = 1 - Math.min(1, Math.max(0, (this.sun.intensity - 0.2) / 1.0));
    // sun arc: rises at 6, sets at 19 (moon opposite at night)
    const day = hour >= 6 && hour <= 19;
    const f = day ? (hour - 6) / 13 : ((hour + (hour < 6 ? 24 : 0) - 19) / 11);
    const ang = f * Math.PI;
    const dir = new THREE.Vector3(-Math.cos(ang) * 55, Math.max(10, Math.sin(ang) * 70), 32);
    this.sun.position.copy(focus).add(dir);
    this.sun.target.position.copy(focus);
  }
}
