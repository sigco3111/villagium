// Poly Haven (CC0) scanned props, taken from sigco3111/wild-fields-1648-ko (MIT).
// Loaded lazily after the first frame so the village appears immediately.
import * as THREE from 'three';

type Raw = { p: string; n: string; uv: string; i: string; i32: boolean; m: { base: string; nor: string; mr: string; metal: number; ds: boolean; key: string } };
const dec = <T extends Float32Array | Uint16Array | Uint32Array>(b: string, C: new (b: ArrayBuffer) => T): T => {
  const bin = atob(b), u = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  return new C(u.buffer);
};

export type WfLib = { make(name: string, height: number): THREE.Group | null; names: string[] };

export function loadWF(base: string): Promise<WfLib | null> {
  return new Promise((resolve) => {
    const s = document.createElement('script');
    s.src = base + 'wf/scan_pack.js';
    s.onerror = () => resolve(null);
    s.onload = () => {
      try {
        const w = window as unknown as { WF_SCANS?: { meshes: Record<string, Raw> } };
        const meshes = w.WF_SCANS!.meshes;
        const tl = new THREE.TextureLoader();
        const texs = new Map<string, THREE.Texture>();
        const tex = (f: string, srgb: boolean) => {
          const k = f + srgb;
          let t = texs.get(k);
          if (!t) {
            t = tl.load(base + 'wf/' + f);
            t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
            if (srgb) t.colorSpace = THREE.SRGBColorSpace;
            texs.set(k, t);
          }
          return t;
        };
        const geos = new Map<string, THREE.BufferGeometry>();
        const mats = new Map<string, THREE.Material>();
        for (const [name, d] of Object.entries(meshes)) {
          const g = new THREE.BufferGeometry();
          g.setAttribute('position', new THREE.BufferAttribute(dec(d.p, Float32Array), 3));
          g.setAttribute('normal', new THREE.BufferAttribute(dec(d.n, Float32Array), 3));
          g.setAttribute('uv', new THREE.BufferAttribute(dec(d.uv, Float32Array), 2));
          g.setIndex(new THREE.BufferAttribute(d.i32 ? dec(d.i, Uint32Array) : dec(d.i, Uint16Array), 1));
          g.computeBoundingBox();
          geos.set(name, g);
          if (!mats.has(d.m.key)) {
            const mr = tex(d.m.mr, false);
            mats.set(d.m.key, new THREE.MeshStandardMaterial({
              map: tex(d.m.base, true), normalMap: tex(d.m.nor, false), roughnessMap: mr,
              metalnessMap: d.m.metal > 0 ? mr : null, metalness: d.m.metal || 0, roughness: 1,
              side: d.m.ds ? THREE.DoubleSide : THREE.FrontSide, alphaTest: d.m.ds ? 0.4 : 0,
            }));
          }
        }
        delete w.WF_SCANS;
        const groups: Record<string, string[]> = {};
        for (const n of geos.keys()) { const root = n.replace(/_(rock\d+|[a-d]|frame|pusherblock|barrel\d*|wheel_\d+)$/, ''); (groups[n] = groups[n] || []).push(n); (groups[root] = groups[root] || []).push(n); }
        const lib: WfLib = {
          names: [...geos.keys()],
          make(name, height) {
            const g = new THREE.Group();
            const list = geos.has(name) ? [name] : (groups[name] ?? []);
            if (!list.length) return null;
            const box = new THREE.Box3();
            for (const n of list) { const m = new THREE.Mesh(geos.get(n)!, mats.get(meshes[n].m.key)!); m.castShadow = true; m.receiveShadow = true; g.add(m); }
            box.setFromObject(g);
            const h = Math.max(0.001, box.max.y - box.min.y);
            g.scale.setScalar(height / h);
            g.position.y = -box.min.y * (height / h);
            const o = new THREE.Group(); o.add(g); return o;
          },
        };
        resolve(lib);
      } catch (e) { console.warn('wf', e); resolve(null); }
    };
    document.head.appendChild(s);
  });
}
