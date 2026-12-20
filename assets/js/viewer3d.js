import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.169.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "https://cdn.jsdelivr.net/npm/three@0.169.0/examples/jsm/loaders/GLTFLoader.js";

export function initModelViewer({
  containerId,
  modelUrl = "./assets/models/bidon_v1.glb",
  backgroundColor = 0x13161a,
}) {
  const host = document.getElementById(containerId);
  if (!host) return;

  host.innerHTML = `
    <div class="viewer-shell" data-viewer>
      <div class="viewer-canvas" data-canvas></div>
      <div class="viewer-toolbar" role="toolbar" aria-label="3D controls">
        <button type="button" class="v-btn is-active" data-mode="rotate">Rotate</button>
        <button type="button" class="v-btn" data-mode="zoom">Zoom</button>
        <button type="button" class="v-btn" data-mode="pan">Pan</button>
        <button type="button" class="v-btn" data-action="auto">Auto Rotate</button>
        <button type="button" class="v-btn" data-action="reset">Reset View</button>
        <button type="button" class="v-btn" data-action="fullscreen">Fullscreen</button>
      </div>
      <div class="viewer-status" data-status>Loading 3D model…</div>
    </div>
  `;

  const shell = host.querySelector("[data-viewer]");
  const canvasWrap = host.querySelector("[data-canvas]");
  const statusEl = host.querySelector("[data-status]");

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(backgroundColor);

  const camera = new THREE.PerspectiveCamera(
    42,
    Math.max(1, canvasWrap.clientWidth) / Math.max(1, canvasWrap.clientHeight),
    0.01,
    1000
  );

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(canvasWrap.clientWidth, canvasWrap.clientHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  canvasWrap.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enableRotate = true;
  controls.enableZoom = true;
  controls.enablePan = true;
  controls.autoRotate = false;
  controls.autoRotateSpeed = 1.8;

  // Lighting setup for CAD/tooling & industrial shells
  scene.add(new THREE.HemisphereLight(0xf3f6fa, 0x1d232b, 1.1));

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
  keyLight.position.set(4, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x9ec5ff, 0.9);
  rimLight.position.set(-5, 3, -4);
  scene.add(rimLight);

  const grid = new THREE.GridHelper(4, 16, 0x2f3844, 0x1e242c);
  grid.position.y = -0.001;
  scene.add(grid);

  let defaultCamPos = new THREE.Vector3(1.8, 1.2, 2.2);
  let defaultTarget = new THREE.Vector3(0, 0.4, 0);

  const fitCameraToObject = (object) => {
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());

    const maxDim = Math.max(size.x, size.y, size.z) || 1;
    const fov = THREE.MathUtils.degToRad(camera.fov);
    const dist = (maxDim / 2) / Math.tan(fov / 2) * 1.65;

    defaultTarget.copy(center);
    defaultCamPos.set(center.x + dist * 0.75, center.y + dist * 0.45, center.z + dist * 0.95);

    grid.position.y = box.min.y - 0.01;
    resetView();
  };

  const resetView = () => {
    camera.position.copy(defaultCamPos);
    controls.target.copy(defaultTarget);
    controls.update();
  };

  const loader = new GLTFLoader();
  loader.load(
    modelUrl,
    (gltf) => {
      const model = gltf.scene;
      scene.add(model);
      fitCameraToObject(model);
      statusEl.textContent = "Ready";
      statusEl.classList.add("is-hidden");
    },
    (xhr) => {
      if (xhr.total) {
        const pct = Math.round((xhr.loaded / xhr.total) * 100);
        statusEl.textContent = `Loading 3D model… ${pct}%`;
      }
    },
    (err) => {
      console.error("GLB load error:", err);
      statusEl.textContent = "Failed to load GLB model.";
    }
  );

  // Toolbar controls
  const modeButtons = shell.querySelectorAll("[data-mode]");
  const setMode = (mode) => {
    modeButtons.forEach((btn) => btn.classList.toggle("is-active", btn.dataset.mode === mode));
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.enablePan = true;

    if (mode === "rotate") {
      controls.mouseButtons = { LEFT: THREE.MOUSE.ROTATE, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
    } else if (mode === "zoom") {
      controls.mouseButtons = { LEFT: THREE.MOUSE.DOLLY, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.PAN };
    } else if (mode === "pan") {
      controls.mouseButtons = { LEFT: THREE.MOUSE.PAN, MIDDLE: THREE.MOUSE.DOLLY, RIGHT: THREE.MOUSE.ROTATE };
    }
  };
  setMode("rotate");

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => setMode(btn.dataset.mode));
  });

  const autoBtn = shell.querySelector('[data-action="auto"]');
  autoBtn.addEventListener("click", () => {
    controls.autoRotate = !controls.autoRotate;
    autoBtn.classList.toggle("is-active", controls.autoRotate);
  });

  shell.querySelector('[data-action="reset"]').addEventListener("click", resetView);

  const fsBtn = shell.querySelector('[data-action="fullscreen"]');
  fsBtn.addEventListener("click", async () => {
    try {
      if (!document.fullscreenElement) {
        await shell.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (e) {
      console.warn("Fullscreen unavailable:", e);
    }
  });

  const onResize = () => {
    const w = Math.max(1, canvasWrap.clientWidth);
    const h = Math.max(1, canvasWrap.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };

  const resizeObserver = new ResizeObserver(onResize);
  resizeObserver.observe(canvasWrap);
  document.addEventListener("fullscreenchange", () => {
    fsBtn.classList.toggle("is-active", document.fullscreenElement === shell);
    onResize();
  });

  let rafId = 0;
  const animate = () => {
    rafId = requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  };
  animate();

  return () => {
    cancelAnimationFrame(rafId);
    resizeObserver.disconnect();
    renderer.dispose();
  };
}
