import * as THREE from 'three';
import { PersonLook } from './people';
import { drawWFPerson, WF_COL } from './wfpeople';

const LINEN = WF_COL('#b8af96');
const tmp = new THREE.Vector3();

/** Resident figure drawn by the wild-fields rig (instanced). Same surface as the old Person. */
export class WPerson {
  root = new THREE.Group();
  act = 'wander';
  private mv = 0; private ph = Math.random() * 6; private anim = Math.random() * 5; private seed = Math.random() * 10;
  private last = new THREE.Vector3(NaN, 0, 0);
  private coat: THREE.Color; private pants: THREE.Color; private skin: THREE.Color; private arm: THREE.Color;
  private scale: number;
  constructor(public look: PersonLook) {
    this.coat = WF_COL('#' + look.tunic.toString(16).padStart(6, '0'));
    this.pants = WF_COL('#' + look.pants.toString(16).padStart(6, '0'));
    this.skin = WF_COL('#' + look.skin.toString(16).padStart(6, '0')).multiplyScalar(0.82);
    this.arm = this.coat.clone().lerp(LINEN, look.role === 'guard' ? 0 : 0.55);
    this.scale = 0.92 * look.height * (look.female ? 0.96 : 1) * (look.role === 'child' ? 0.68 : 1);
  }
  private dtLast = 0.016;
  animate(dt: number, moving: number, _t: number) {
    this.dtLast = dt;
    this.mv += (moving - this.mv) * Math.min(1, dt * 8);
    this.anim += dt;
  }
  draw(t: number) {
    this.root.getWorldPosition(tmp);
    if (!Number.isNaN(this.last.x)) this.ph += Math.hypot(tmp.x - this.last.x, tmp.z - this.last.z) * (4.4 / this.scale * 0.92);
    this.last.copy(tmp);
    drawWFPerson({
      x: tmp.x, y: tmp.y, z: tmp.z, ang: Math.PI / 2 - this.root.rotation.y, mv: this.mv, ph: this.ph, seed: this.seed, anim: this.anim,
      act: this.act, role: this.look.role, coat: this.coat, pants: this.pants, skin: this.skin, arm: this.arm, scale: this.scale,
      hatOverride: this.look.role === 'villager' ? (this.seed > 6 ? 'hCap' : this.seed > 3 ? 'hStraw' : null) : undefined,
    }, t);
  }
}
