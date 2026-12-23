import React, { useEffect, useId, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const loader = new GLTFLoader();

type ModelProps = {
  modelPaths: string[];
  label?: string;
  contactPanel?: React.RefObject<HTMLDivElement>;
};

// The assets have different origins and units. Normalize before positioning them.
function centerModel(model: THREE.Object3D) {
  const bounds = new THREE.Box3().setFromObject(model, true);
  const size = bounds.getSize(new THREE.Vector3());
  model.position.sub(bounds.getCenter(new THREE.Vector3()));
  const centered = new THREE.Group();
  centered.add(model);
  centered.scale.setScalar(1 / Math.max(size.x, size.y, size.z));
  return new THREE.Group().add(centered);
}

function disposeModel(model: THREE.Object3D) {
  model.traverse(child => {
    if (!(child instanceof THREE.Mesh)) return;
    child.geometry.dispose();
    const materials = Array.isArray(child.material) ? child.material : [child.material];
    materials.forEach(material => {
      Object.values(material).forEach(value => {
        if (value instanceof THREE.Texture) value.dispose();
      });
      material.dispose();
    });
  });
}

function RenderModel({ modelPaths, label, contactPanel }: ModelProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const instructions = useId();
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || unavailable) return;

    const panel = contactPanel?.current;
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2', { antialias: true });
    if (!context) {
      setUnavailable(true);
      return;
    }

    const scene = new THREE.Scene();
    // Keep the full-width icon row free of perspective distortion near its edges.
    const camera = panel
      ? new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 2000)
      : new THREE.PerspectiveCamera(50, 1, 0.01, 100);
    camera.position.z = panel ? 1000 : 3.5;
    const renderer = new THREE.WebGLRenderer({ canvas, context });
    // Let the Contact page's background show through behind the icons.
    renderer.setClearColor('#414a4c', panel ? 0 : 1);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(canvas);

    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(0, 5, 5);
    scene.add(light, new THREE.AmbientLight(0x404040, 30));

    const models: THREE.Group[] = [];
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    const render = () => renderer.render(scene, camera);
    const controls = panel ? null : new OrbitControls(camera, canvas);

    function handleKey(event: KeyboardEvent) {
      if (!controls || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Home') {
        controls.reset();
      } else if (['+', '=', '-'].includes(event.key)) {
        const zoom = event.key === '-' ? 1.1 : 1 / 1.1;
        camera.position.sub(controls.target).multiplyScalar(zoom).add(controls.target);
        controls.update();
      } else {
        return;
      }
      event.preventDefault();
    }

    if (controls) {
      canvas.tabIndex = 0;
      canvas.setAttribute('role', 'img');
      canvas.setAttribute('aria-label', label || 'Interactive 3D model');
      canvas.setAttribute('aria-describedby', instructions);
      controls.zoomSpeed = 1.2;
      controls.keyRotateSpeed = 8;
      // Allow vertical swipes to continue down the project list on touch screens.
      canvas.style.touchAction = 'pan-y';
      controls.listenToKeyEvents(canvas);
      controls.addEventListener('change', render);
      canvas.addEventListener('keydown', handleKey);
    }

    // Keep the icons in the free space beside the links, or in one row below them.
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = mount;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      if (camera instanceof THREE.PerspectiveCamera) {
        camera.aspect = width / height;
      } else if (panel) {
        camera.left = -width / 2;
        camera.right = width / 2;
        camera.top = height / 2;
        camera.bottom = -height / 2;
        const below = mount.getBoundingClientRect().top >= panel.getBoundingClientRect().bottom;
        const space = below ? width / modelPaths.length : (width - panel.clientWidth) / 2;
        const iconSize = Math.min(space * 0.7, height * (below ? 0.72 : 0.23));
        models.forEach((model, index) => {
          const side = index % 2 === 0 ? -1 : 1;
          const x = below ? (index + 0.5) * space - width / 2 : side * (width - space) / 2;
          const y = below ? 0 : (index < 2 ? 1 : -1) * height / 4;
          model.scale.setScalar(iconSize);
          model.position.set(x, y, 0);
        });
      }
      camera.updateProjectionMatrix();
      render();
    };

    function animate(time: number) {
      const phase = time / 3750 + window.scrollY * 0.005;
      models.forEach(model => {
        model.rotation.set(0.45 * Math.sin(phase), 0.45 * Math.cos(phase), 0);
      });
      render();
    }

    function updateMotion() {
      renderer.setAnimationLoop(motion.matches ? null : animate);
    }

    if (panel) {
      motion.addEventListener('change', updateMotion);
      updateMotion();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(mount);
    if (panel) observer.observe(panel);
    resize();

    modelPaths.forEach((path, index) => {
      loader.load(path, ({ scene: model }) => {
        if (disposed) {
          disposeModel(model);
          return;
        }
        const centered = centerModel(model);
        if (!panel) centered.scale.setScalar(2.7);
        models[index] = centered;
        scene.add(centered);
        resize();
      }, undefined, () => {
        if (!disposed && !panel) setUnavailable(true);
      });
    });

    return () => {
      disposed = true;
      observer.disconnect();
      motion.removeEventListener('change', updateMotion);
      renderer.setAnimationLoop(null);
      canvas.removeEventListener('keydown', handleKey);
      controls?.dispose();
      disposeModel(scene);
      renderer.dispose();
      canvas.remove();
    };
  }, [modelPaths, label, contactPanel, instructions, unavailable]);

  if (unavailable) {
    return label ? <p className="model-fallback">{label} is unavailable.</p> : null;
  }

  return (
    <div className="model-viewer" ref={mountRef}>
      {!contactPanel && (
        <span className="visually-hidden" id={instructions}>
          Drag to rotate, or use Shift and arrow keys. Arrow keys pan.
          Plus and minus zoom. Home resets the view.
        </span>
      )}
    </div>
  );
}

export default RenderModel;
