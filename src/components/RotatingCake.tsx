import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function makeCake() {
  const cake = new THREE.Group();
  const sponge = new THREE.MeshPhysicalMaterial({ color: "#4a1d27", roughness: 0.34, clearcoat: 0.22 });
  const ganache = new THREE.MeshPhysicalMaterial({ color: "#321017", roughness: 0.2, clearcoat: 0.75, clearcoatRoughness: 0.16 });
  const cream = new THREE.MeshPhysicalMaterial({ color: "#f2e5d2", roughness: 0.42, clearcoat: 0.18 });
  const gold = new THREE.MeshStandardMaterial({ color: "#c6a66a", metalness: 0.78, roughness: 0.25 });
  const berry = new THREE.MeshPhysicalMaterial({ color: "#7b172d", roughness: 0.25, clearcoat: 0.7 });
  const makeCylinder = (radiusTop: number, radiusBottom: number, height: number, material: THREE.Material, y: number, radial = 96) => {
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radiusTop, radiusBottom, height, radial), material);
    mesh.position.y = y;
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    cake.add(mesh);
    return mesh;
  };
  const makeTorus = (radius: number, tube: number, y: number, material: THREE.Material) => {
    const mesh = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 12, 100), material);
    mesh.rotation.x = Math.PI / 2;
    mesh.position.y = y;
    mesh.castShadow = true;
    cake.add(mesh);
    return mesh;
  };

  // Two rich sponge tiers with smooth ivory buttercream caps.
  makeCylinder(1.02, 1.02, 0.86, sponge, 0.68);
  makeCylinder(0.73, 0.73, 0.68, sponge, 1.42);
  makeCylinder(1.035, 1.035, 0.10, cream, 1.13);
  makeCylinder(0.745, 0.745, 0.09, cream, 1.80);

  // Glossy ganache caps and soft drips around each tier.
  makeCylinder(1.025, 1.025, 0.075, ganache, 1.205);
  makeCylinder(0.735, 0.735, 0.065, ganache, 1.865);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const r = 1.015;
    const drip = new THREE.Mesh(new THREE.SphereGeometry(0.075 + (i % 3) * 0.012, 18, 14), ganache);
    drip.scale.set(0.8, 1.8 + (i % 4) * 0.45, 0.8);
    drip.position.set(Math.cos(a) * r, 1.13 - (i % 4) * 0.045, Math.sin(a) * r);
    drip.castShadow = true;
    cake.add(drip);
    const topDrip = new THREE.Mesh(new THREE.SphereGeometry(0.052 + (i % 2) * 0.012, 16, 12), ganache);
    topDrip.scale.y = 1.8;
    topDrip.position.set(Math.cos(a) * 0.728, 1.79 - (i % 3) * 0.035, Math.sin(a) * 0.728);
    cake.add(topDrip);
  }

  // Delicate piped buttercream borders and fine gold bands.
  makeTorus(1.018, 0.035, 0.28, cream);
  makeTorus(1.018, 0.025, 1.04, cream);
  makeTorus(0.73, 0.028, 1.52, cream);
  makeTorus(0.73, 0.022, 1.78, cream);
  makeTorus(1.025, 0.012, 0.47, gold);
  makeTorus(0.735, 0.012, 1.37, gold);

  // Gold pearls around the base and upper tier.
  for (let i = 0; i < 28; i++) {
    const a = (i / 28) * Math.PI * 2;
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.027, 12, 10), gold);
    pearl.position.set(Math.cos(a) * 1.035, 0.34, Math.sin(a) * 1.035);
    pearl.castShadow = true;
    cake.add(pearl);
  }

  // Small berries and ivory sugar pearls on the top surface.
  const toppings = [
    [-0.28, 2.00, 0.12], [0.02, 2.015, 0.30], [0.30, 2.005, 0.08],
    [-0.12, 2.01, -0.26], [0.28, 2.00, -0.20], [-0.40, 2.00, -0.12]
  ];
  toppings.forEach(([x, y, z], i) => {
    const fruit = new THREE.Mesh(new THREE.SphereGeometry(i % 2 ? 0.075 : 0.09, 20, 16), i % 2 ? berry : cream);
    fruit.position.set(x, y, z);
    fruit.scale.set(1, 0.85, 1);
    fruit.castShadow = true;
    cake.add(fruit);
  });

  // Fine gold leaf accents.
  for (let i = 0; i < 7; i++) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), gold);
    leaf.scale.set(0.55, 0.12, 1.8);
    leaf.position.set(-0.08 + i * 0.055, 2.07, 0.03 + Math.sin(i) * 0.18);
    leaf.rotation.y = i * 0.7;
    cake.add(leaf);
  }

  // A thin gold cake board gives the model a finished patisserie display.
  const board = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.075, 96), gold);
  board.position.y = 0.17;
  board.castShadow = true;
  board.receiveShadow = true;
  cake.add(board);
  const boardTop = new THREE.Mesh(new THREE.CylinderGeometry(1.19, 1.19, 0.035, 96), new THREE.MeshStandardMaterial({ color: "#2b1019", roughness: 0.32 }));
  boardTop.position.y = 0.215;
  cake.add(boardTop);
  cake.position.y = -0.16;
  return cake;
}

export default function RotatingCake() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = mountRef.current;
    if (!host) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#260d16");
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(4.2, 3.1, 5.4);
    camera.lookAt(0, 1.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight("#fff0dc", "#35121d", 2.0));
    const key = new THREE.DirectionalLight("#fff0d8", 4.0);
    key.position.set(3, 6, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);
    const rim = new THREE.PointLight("#d6a85e", 34, 12);
    rim.position.set(-3, 3, -2);
    scene.add(rim);
    const fill = new THREE.PointLight("#f7d9c0", 15, 10);
    fill.position.set(2, 1.8, 4);
    scene.add(fill);

    const cake = makeCake();
    scene.add(cake);
    const floor = new THREE.Mesh(new THREE.CircleGeometry(5, 64), new THREE.MeshStandardMaterial({ color: "#260d16", roughness: 0.88 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.08;
    floor.receiveShadow = true;
    scene.add(floor);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.02, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.055;
    controls.enablePan = false;
    controls.minDistance = 4.5;
    controls.maxDistance = 8.5;
    controls.minPolarAngle = 0.65;
    controls.maxPolarAngle = 1.75;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.05;

    const resize = () => {
      const width = host.clientWidth || 600;
      const height = host.clientHeight || 520;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    let frame = 0;
    let running = true;
    const animate = () => {
      if (!running) return;
      frame = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div className="cake-3d-shell">
      <div className="cake-3d-canvas" ref={mountRef} aria-label="Interactive rotating two-tier chocolate cake in three dimensions" />
      <div className="cake-3d-hint"><span>✧</span> Drag to explore · Scroll to zoom</div>
    </div>
  );
}
