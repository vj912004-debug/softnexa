import {
  BoxGeometry,
  Color,
  Group,
  InstancedBufferAttribute,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Quaternion,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  Vector3,
  WebGLRenderer,
} from "three";

/*
 * A sphere of small machined tiles. Two bands of light cross it and form the X
 * of the SoftNxa mark. Tiles lift toward the pointer, and light runs along
 * the bands. Everything moves in the vertex shader, so the CPU does very little.
 */

const vertexShader = /* glsl */ `
  attribute vec3 aDir;
  attribute float aSeed;
  uniform float uTime;
  uniform vec3 uPointer;
  uniform float uHover;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vBand;
  varying float vPulse;
  varying float vBlue;
  varying float vLift;
  varying vec3 vDir;

  float band(vec3 axis) { return smoothstep(0.115, 0.095, abs(dot(aDir, axis))); }

  void main() {
    vec3 a1 = normalize(vec3(-1.0, 1.0, 0.0));
    vec3 a2 = normalize(vec3(1.0, 1.0, 0.0));
    float b1 = band(a1);
    float b2 = band(a2);
    vBand = max(b1, b2);
    vBlue = step(b1, b2);

    // Angle along each band, so the light can run along it
    vec3 u = mix(normalize(vec3(1.0, 1.0, 0.0)), normalize(vec3(-1.0, 1.0, 0.0)), vBlue);
    float angle = atan(dot(aDir, u), aDir.z);
    vPulse = pow(0.5 + 0.5 * sin(angle * 2.0 - uTime * 1.3 + vBlue * 1.6), 5.0);

    float swell = sin(aDir.x * 3.1 + uTime * 0.55) * sin(aDir.y * 3.7 - uTime * 0.45 + aSeed);
    float near = smoothstep(0.72, 1.0, dot(aDir, uPointer)) * uHover;
    vLift = near;
    float push = swell * 0.03 + near * 0.32 + vBand * (0.05 + vPulse * 0.05);

    vec4 world = instanceMatrix * vec4(position, 1.0);
    world.xyz += aDir * push;
    vec4 view = modelViewMatrix * world;
    vNormal = normalize(normalMatrix * mat3(instanceMatrix) * normal);
    vDir = normalMatrix * aDir;
    vView = -view.xyz;
    gl_Position = projectionMatrix * view;
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uBase;
  uniform vec3 uKey;
  uniform vec3 uRim;
  uniform vec3 uFill;
  uniform vec3 uBlue;
  uniform vec3 uCyan;
  varying vec3 vNormal;
  varying vec3 vView;
  varying float vBand;
  varying float vPulse;
  varying float vBlue;
  varying float vLift;
  varying vec3 vDir;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vView);
    vec3 keyDir = normalize(vec3(-0.55, 0.8, 0.55));
    vec3 rimDir = normalize(vec3(0.95, 0.1, -0.35));
    vec3 fillDir = normalize(vec3(0.1, -1.0, 0.25));

    // Broad light across the whole sphere, then detail on each tile
    vec3 d = normalize(vDir);
    float day = smoothstep(-0.25, 1.0, dot(d, keyDir));
    float edge = pow(1.0 - max(dot(d, v), 0.0), 3.0);
    float key = max(dot(n, keyDir), 0.0);
    float shine = pow(max(dot(n, normalize(keyDir + v)), 0.0), 60.0);
    float rim = max(dot(n, rimDir), 0.0) * smoothstep(0.1, 0.9, dot(d, rimDir));
    float fill = max(dot(d, fillDir), 0.0) * edge;

    vec3 color = uBase * (0.12 + key * day * 2.6);
    color += uKey * (shine * day * 0.55);
    color += uRim * (rim * 0.85 + edge * day * 0.10) + uFill * fill * 0.5;

    vec3 light = mix(uBlue, uCyan, vBlue);
    float face = 0.35 + 0.65 * max(dot(n, d), 0.0);
    color = mix(color, light * (0.30 + vPulse * 1.0) * face * (0.75 + day * 0.5), vBand);
    color += uBlue * vLift * 0.5 * face;

    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

export type CoreScene = {
  setPointer: (x: number, y: number, inside: boolean) => void;
  setRunning: (running: boolean) => void;
  dispose: () => void;
};

export function createCoreScene(canvas: HTMLCanvasElement, onReady: () => void): CoreScene {
  const box = canvas.parentElement!;
  const small = box.clientWidth < 560;
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.5 : 1.75));

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 30);
  camera.position.z = 7.4;

  const count = small ? 1100 : 1900;
  const size = small ? 0.134 : 0.104;
  const geometry = new BoxGeometry(size, size, size * 0.7);
  const uniforms = {
    uTime: { value: 0 },
    uPointer: { value: new Vector3(0, 0, 1) },
    uHover: { value: 0 },
    uBase: { value: new Color("#2a3242") },
    uKey: { value: new Color("#c9d8ff") },
    uRim: { value: new Color("#2a8cff") },
    uFill: { value: new Color("#7b6cff") },
    uBlue: { value: new Color("#2f6bff") },
    uCyan: { value: new Color("#4fdcff") },
  };
  const material = new ShaderMaterial({ vertexShader, fragmentShader, uniforms });
  const tiles = new InstancedMesh(geometry, material, count);
  const directions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  const matrix = new Matrix4();
  const turn = new Quaternion();
  const up = new Vector3(0, 1, 0);
  const east = new Vector3();
  const north = new Vector3();
  const golden = Math.PI * (3 - Math.sqrt(5));
  const radius = 1.5;
  for (let i = 0; i < count; i++) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const ring = Math.sqrt(1 - y * y);
    const dir = new Vector3(Math.cos(golden * i) * ring, y, Math.sin(golden * i) * ring);
    dir.toArray(directions, i * 3);
    seeds[i] = (i * 0.618) % 1;
    // Square to the poles, so neighbouring tiles line up
    east.crossVectors(up, dir).normalize();
    north.crossVectors(dir, east);
    matrix.makeBasis(east, north, dir).setPosition(dir.clone().multiplyScalar(radius));
    tiles.setMatrixAt(i, matrix);
  }
  geometry.setAttribute("aDir", new InstancedBufferAttribute(directions, 3));
  geometry.setAttribute("aSeed", new InstancedBufferAttribute(seeds, 1));
  tiles.frustumCulled = false;

  const core = new Group();
  core.add(tiles);
  // A dark core hides the far side behind the gaps
  const inner = new Mesh(
    new SphereGeometry(radius - 0.05, 48, 32),
    new MeshBasicMaterial({ color: "#030406" }),
  );
  core.add(inner);
  scene.add(core);

  const goal = { x: 0, y: 0, hover: 0 };
  const eased = { x: 0, y: 0 };
  const pointerDir = new Vector3();
  let time = 2.2;
  let last = 0;
  let frame = 0;
  let ready = false;

  const draw = () => {
    core.rotation.y = Math.sin(time * 0.16) * 0.38 + eased.x * 0.28;
    core.rotation.x = Math.sin(time * 0.11) * 0.12 - eased.y * 0.22;
    core.updateMatrixWorld();
    // Point on the sphere under the pointer, in the sphere's own space
    const reach = Math.min(1, Math.hypot(eased.x, eased.y));
    const k = reach > 0.98 ? 0.98 / Math.hypot(eased.x, eased.y) : 1;
    pointerDir.set(eased.x * k, eased.y * k, 0);
    pointerDir.z = Math.sqrt(Math.max(0, 1 - pointerDir.lengthSq()));
    uniforms.uPointer.value.copy(pointerDir).applyQuaternion(turn.copy(core.quaternion).invert());
    uniforms.uTime.value = time;
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady();
    }
  };

  const loop = (now: number) => {
    const delta = Math.min((now - last) / 1000, 0.05);
    last = now;
    time += delta;
    const follow = 1 - Math.exp(-delta * 5);
    eased.x += (goal.x - eased.x) * follow;
    eased.y += (goal.y - eased.y) * follow;
    uniforms.uHover.value += (goal.hover - uniforms.uHover.value) * follow;
    draw();
    frame = requestAnimationFrame(loop);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = box;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(box);
  resize();

  return {
    setPointer(x, y, inside) {
      // The sphere fills about 76% of the box
      goal.x = x / 0.76;
      goal.y = y / 0.76;
      goal.hover = inside ? 1 : 0;
    },
    setRunning(running) {
      cancelAnimationFrame(frame);
      if (!running) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      geometry.dispose();
      material.dispose();
      tiles.dispose();
      inner.geometry.dispose();
      inner.material.dispose();
      renderer.dispose();
    },
  };
}
