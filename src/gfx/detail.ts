import * as THREE from 'three';

/** "Catalog" look: the baked vertex colours stay, a triplanar scanned texture (Poly Haven CC0 via wild-fields-1648-ko) adds real surface grain. */
export function detailMaterial(base: THREE.MeshStandardMaterial, url = './'): THREE.MeshStandardMaterial {
  const m = base.clone();
  const tl = new THREE.TextureLoader();
  const load = (f: string) => { const t = tl.load(url + 'wf/' + f); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
  const tex = { uPl: load('planks_diff.jpg'), uPs: load('plaster_diff.jpg'), uTh: load('thatch_diff.jpg') };
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, Object.fromEntries(Object.entries(tex).map(([k, v]) => [k, { value: v }])));
    sh.vertexShader = 'varying vec3 vWp; varying vec3 vWn;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 wp4 = modelMatrix * vec4(position, 1.0);
      #ifdef USE_INSTANCING
        wp4 = modelMatrix * instanceMatrix * vec4(position, 1.0);
      #endif
      vWp = wp4.xyz; vWn = normalize(mat3(modelMatrix) * normal);`);
    sh.fragmentShader = `uniform sampler2D uPl; uniform sampler2D uPs; uniform sampler2D uTh; varying vec3 vWp; varying vec3 vWn;
      vec3 tri(sampler2D t, float s){ vec3 w = pow(abs(vWn), vec3(4.0)); w /= (w.x + w.y + w.z);
        return texture2D(t, vWp.zy * s).rgb * w.x + texture2D(t, vWp.xz * s).rgb * w.y + texture2D(t, vWp.xy * s).rgb * w.z; }
      ` + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      { float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        float up = smoothstep(0.35, 0.8, vWn.y);
        vec3 wall = mix(tri(uPl, 0.55), tri(uPs, 0.5), smoothstep(0.25, 0.55, lum));
        vec3 roof = tri(uTh, 0.45);
        vec3 t = mix(wall, roof, up);
        float tl = dot(t, vec3(0.3, 0.59, 0.11));
        diffuseColor.rgb *= mix(vec3(1.0), clamp(t / max(tl, 0.05), 0.0, 2.2) * (0.35 + 1.2 * tl), 0.8); }`);
  };
  return m;
}
