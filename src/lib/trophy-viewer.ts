import {
  ACESFilmicToneMapping,
  Box3,
  DirectionalLight,
  Group,
  HemisphereLight,
  Material,
  PerspectiveCamera,
  Scene,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  Texture,
} from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

export interface TrophyViewerControls {
  rotate(deltaX: number, deltaY: number): void;
  reset(): void;
  setVisible(visible: boolean): void;
  dispose(): void;
}

export function createTrophyViewer(
  canvas: HTMLCanvasElement,
  host: HTMLDivElement,
  reducedMotion: boolean,
  onReady: () => void,
  onError: () => void,
): TrophyViewerControls {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: window.innerWidth > 720,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 720 ? 1 : 1.5));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.1, 30);
  camera.position.set(0, 0, 2.15);
  scene.add(new HemisphereLight(0xfff3dc, 0x28304a, 2.0));

  const keyLight = new DirectionalLight(0xffe1a3, 3.2);
  keyLight.position.set(-3, 4, 5);
  scene.add(keyLight);
  const fillLight = new DirectionalLight(0xe4ecff, 2.0);
  fillLight.position.set(4, 1, 3);
  scene.add(fillLight);
  const rimLight = new DirectionalLight(0xffd37d, 2.6);
  rimLight.position.set(1, 3, -4);
  scene.add(rimLight);

  let model: Group | null = null;
  let modelRoot: Group | undefined;
  let animationFrame = 0;
  let lastRender = 0;
  let disposed = false;
  let visible = true;
  const render = () => renderer.render(scene, camera);

  const resize = () => {
    const { width, height } = host.getBoundingClientRect();
    if (!width || !height || disposed) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    render();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(host);
  resize();

  const stopAnimation = () => {
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  };
  const animate = (now: number) => {
    animationFrame = 0;
    if (disposed || reducedMotion || !visible || document.hidden || !model) return;
    if (now - lastRender >= 1000 / 30) {
      lastRender = now;
      model.rotation.y += 0.0018;
      render();
    }
    animationFrame = window.requestAnimationFrame(animate);
  };
  const startAnimation = () => {
    if (!animationFrame && !reducedMotion && visible && !document.hidden && model) {
      animationFrame = window.requestAnimationFrame(animate);
    }
  };
  const onVisibilityChange = () => {
    if (document.hidden) stopAnimation();
    else startAnimation();
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  const controls: TrophyViewerControls = {
    rotate(deltaX, deltaY) {
      if (!model) return;
      model.rotation.y += deltaX * 0.008;
      model.rotation.x = Math.max(-0.35, Math.min(0.35, model.rotation.x + deltaY * 0.004));
      render();
    },
    reset() {
      if (!model) return;
      model.rotation.set(0, 0, 0);
      render();
    },
    setVisible(isVisible) {
      visible = isVisible;
      if (visible) startAnimation();
      else stopAnimation();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      stopAnimation();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      modelRoot?.traverse((object) => {
        if ("geometry" in object && object.geometry) {
          (object.geometry as { dispose?: () => void }).dispose?.();
        }
        if ("material" in object && object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((candidate) => {
            if (!(candidate instanceof Material)) return;
            Object.values(candidate).forEach((value) => {
              if (value instanceof Texture) value.dispose();
            });
            candidate.dispose();
          });
        }
      });
      model = null;
      modelRoot = undefined;
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };

  new GLTFLoader().load(
    "/models/sra-trophy.glb",
    (gltf) => {
      if (disposed) return;
      const root = gltf.scene;
      const bounds = new Box3().setFromObject(root);
      const size = bounds.getSize(new Vector3());
      const center = bounds.getCenter(new Vector3());
      if (!size.y) {
        controls.dispose();
        onError();
        return;
      }
      root.scale.setScalar(1 / size.y);
      root.position.set(-center.x / size.y, -center.y / size.y, -center.z / size.y);
      modelRoot = root;
      model = root;
      scene.add(root);
      resize();
      onReady();
      startAnimation();
    },
    undefined,
    () => {
      if (disposed) return;
      controls.dispose();
      onError();
    },
  );

  return controls;
}
