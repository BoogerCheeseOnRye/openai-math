import * as THREE from '../vendor/three.module.js';

export function starfield(scene, count = 1400) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const r = 18 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const warm = Math.random();
    colors[i * 3] = 0.55 + warm * 0.45;
    colors[i * 3 + 1] = 0.7 + Math.random() * 0.25;
    colors[i * 3 + 2] = 0.85 + Math.random() * 0.15;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({ size: 0.06, vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false });
  const points = new THREE.Points(geo, mat);
  scene.add(points);
  return points;
}

const glowVert = `
varying vec3 vNormal;
varying vec3 vView;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vNormal = normalize(normalMatrix * normal);
  vView = normalize(-mv.xyz);
  gl_Position = projectionMatrix * mv;
}`;

export function glowMaterial(color, opts = {}) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: opts.depthWrite ?? true,
    side: opts.side ?? THREE.FrontSide,
    blending: opts.additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uGlow: { value: opts.glow ?? 1.2 },
      uPulse: { value: opts.pulse ?? 0.15 },
      uAlpha: { value: opts.alpha ?? 1 },
    },
    vertexShader: glowVert,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uGlow;
      uniform float uPulse;
      uniform float uAlpha;
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec2 vUv;
      void main() {
        float fres = pow(1.0 - max(dot(normalize(vNormal), normalize(vView)), 0.0), 2.2);
        float bands = 0.5 + 0.5 * sin((vUv.y * 18.0) + uTime * 1.7);
        float pulse = 1.0 + uPulse * sin(uTime * 2.2);
        vec3 core = uColor * (0.35 + 0.65 * max(dot(normalize(vNormal), normalize(vView)), 0.0));
        vec3 rim = mix(uColor, vec3(1.0), 0.45) * fres * uGlow * pulse;
        float alpha = clamp((0.35 + fres * 0.8) * uAlpha, 0.0, 1.0);
        gl_FragColor = vec4(core + rim + uColor * bands * 0.08, alpha);
      }`,
  });
}

export function sheathMaterial(color) {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(color) },
      uStrength: { value: 0.7 },
    },
    vertexShader: glowVert,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uColor;
      uniform float uStrength;
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec2 vUv;
      void main() {
        float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 3.0);
        float lattice = smoothstep(0.72, 1.0, sin(vUv.x * 80.0) * sin(vUv.y * 40.0));
        float flow = 0.5 + 0.5 * sin(vUv.y * 30.0 - uTime * 2.4 + vUv.x * 12.0);
        float a = (fres * 0.95 + lattice * 0.25 * flow) * uStrength;
        vec3 col = mix(uColor, vec3(0.75, 0.9, 1.0), fres);
        gl_FragColor = vec4(col, clamp(a, 0.0, 0.9));
      }`,
  });
}

export function tickMaterials(root, time) {
  root.traverse((obj) => {
    const mats = obj.material ? (Array.isArray(obj.material) ? obj.material : [obj.material]) : [];
    for (const m of mats) if (m.uniforms && m.uniforms.uTime) m.uniforms.uTime.value = time;
  });
}
