import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export type Piece = { g: THREE.BufferGeometry; c: number; m?: THREE.Matrix4 };

const _e = new THREE.Euler();
const _q = new THREE.Quaternion();
export function M(x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0): THREE.Matrix4 {
  _e.set(rx, ry, rz);
  _q.setFromEuler(_e);
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), _q, new THREE.Vector3(sx, sy, sz));
}

/** Merge pieces into one vertex-coloured geometry (1 draw call). */
export function bake(pieces: Piece[]): THREE.BufferGeometry {
  const list = pieces.map((p) => {
    const g = p.g.index ? p.g.toNonIndexed() : p.g.clone();
    if (p.m) g.applyMatrix4(p.m);
    g.deleteAttribute('uv');
    if (!g.attributes.normal) g.computeVertexNormals();
    const col = new THREE.Color(p.c);
    const n = g.attributes.position.count;
    const arr = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { arr[i * 3] = col.r; arr[i * 3 + 1] = col.g; arr[i * 3 + 2] = col.b; }
    g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
    return g;
  });
  const merged = mergeGeometries(list, false);
  if (!merged) throw new Error('bake failed');
  merged.computeBoundingSphere();
  return merged;
}

export const sharedMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0.0 });
export const glowMat = new THREE.MeshBasicMaterial({ vertexColors: true });

export const box = (w: number, h: number, d: number) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt: number, rb: number, h: number, seg = 10) => new THREE.CylinderGeometry(rt, rb, h, seg);
export const sph = (r: number, ws = 12, hs = 9) => new THREE.SphereGeometry(r, ws, hs);
export const cap = (r: number, len: number, seg = 8) => new THREE.CapsuleGeometry(r, len, 3, seg);

/** Gable roof prism: base at y=0, eave half-width w/2 (x), half-depth d/2 (z), ridge along z. */
export function gable(w: number, d: number, h: number): THREE.BufferGeometry {
  const x = w / 2, z = d / 2;
  const v = [
    // left slope
    [-x, 0, -z], [-x, 0, z], [0, h, z], [-x, 0, -z], [0, h, z], [0, h, -z],
    // right slope
    [x, 0, z], [x, 0, -z], [0, h, -z], [x, 0, z], [0, h, -z], [0, h, z],
    // front/back gable triangles
    [-x, 0, z], [x, 0, z], [0, h, z], [x, 0, -z], [-x, 0, -z], [0, h, -z],
    // underside
    [-x, 0, -z], [x, 0, -z], [x, 0, z], [-x, 0, -z], [x, 0, z], [-x, 0, z],
  ].flat();
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.computeVertexNormals();
  return g;
}
