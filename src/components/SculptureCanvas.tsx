import React, { Component, useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import './SculptureCanvas.css';

// ─── WebGL Capability Detection ──────────────────────────────
function detectWebGL(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

// ─── Static Architectural Fallback (No WebGL / Error) ────────
function SculptureStaticFallback() {
  return (
    <div className="sculpture__fallback" aria-hidden="true">
      <svg viewBox="0 0 360 360" fill="none" className="sculpture__fallback-svg">
        <defs>
          <linearGradient id="chromeGrad" x1="40" y1="40" x2="320" y2="320" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#111111" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#8E929B" stopOpacity="0.65" />
            <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#2457FF" stopOpacity="0.55" />
          </linearGradient>
          <radialGradient id="shadowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#111111" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#111111" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="180" cy="306" rx="100" ry="16" fill="url(#shadowGrad)" />
        <ellipse cx="180" cy="170" rx="116" ry="44" transform="rotate(-24 180 170)" stroke="url(#chromeGrad)" strokeWidth="2.5" />
        <path
          d="M110 170 C110 96, 250 96, 250 170 C250 244, 110 244, 110 170 Z"
          stroke="#111111"
          strokeOpacity="0.25"
          strokeWidth="1.5"
        />
        <circle cx="180" cy="170" r="56" stroke="#2457FF" strokeOpacity="0.45" strokeWidth="1.25" />
      </svg>
    </div>
  );
}

// ─── Isolated Error Boundary ─────────────────────────────────
class SculptureErrorBoundary extends Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    console.warn('[SculptureCanvas] Fallback triggered due to render error:', error.message);
  }

  render() {
    if (this.state.hasError) {
      return <SculptureStaticFallback />;
    }
    return this.props.children;
  }
}

// ─── Contact Shadow Texture ──────────────────────────────────
function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    grad.addColorStop(0, 'rgba(17, 17, 17, 0.16)');
    grad.addColorStop(0.45, 'rgba(17, 17, 17, 0.06)');
    grad.addColorStop(1, 'rgba(17, 17, 17, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

// ─── Core Three.js Metallic Sculpture ────────────────────────
function MetallicSculptureScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null!);
  const wrapperRef = useRef<HTMLDivElement>(null!);
  const pointerRef = useRef({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0, offsetX: 0, offsetY: 0 });
  const [webglOk, setWebglOk] = useState<boolean>(() => detectWebGL());

  useEffect(() => {
    if (!webglOk || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglOk(false);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 50);
    camera.position.set(0, 0.15, 6.85);

    // Studio environment map for crisp chrome & brushed aluminum reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    pmremGenerator.compileEquirectangularShader();
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.035);
    scene.environment = envTarget.texture;
    roomEnv.dispose();

    // Soft studio lighting
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4.5, 5.5, 4.0);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xeef2ff, 0.75);
    fillLight.position.set(-4.0, 2.0, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xf6f4ee, 0.9);
    rimLight.position.set(0, -3.0, -4.0);
    scene.add(rimLight);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Primary architectural chrome ribbon (smooth trefoil Möbius knot)
    const chromeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#f4f5f7'),
        metalness: 1.0,
        roughness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.55,
      })
    );
    const knotGeo = trackGeo(new THREE.TorusKnotGeometry(1.04, 0.21, 240, 48, 2, 3));
    const knotMesh = new THREE.Mesh(knotGeo, chromeMat);
    sculptureGroup.add(knotMesh);

    // 2. Brushed aluminum orbital frame ring (calm architectural counterpoint)
    const brushedMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#d2d6de'),
        metalness: 0.92,
        roughness: 0.28,
        anisotropy: 0.75,
        envMapIntensity: 1.25,
      })
    );
    const outerRingGeo = trackGeo(new THREE.TorusGeometry(1.66, 0.038, 28, 160));
    const outerRing = new THREE.Mesh(outerRingGeo, brushedMat);
    outerRing.rotation.set(Math.PI * 0.34, -Math.PI * 0.14, 0.2);
    sculptureGroup.add(outerRing);

    // 3. Subtle Cobalt Anodized inner filament (#2457FF editorial accent)
    const curvePts: THREE.Vector3[] = [];
    const steps = 72;
    for (let i = 0; i < steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      curvePts.push(
        new THREE.Vector3(
          Math.cos(t) * 1.42 + Math.cos(t * 2) * 0.14,
          Math.sin(t * 2) * 0.32,
          Math.sin(t) * 1.42 + Math.sin(t * 2) * 0.14
        )
      );
    }
    const accentCurve = new THREE.CatmullRomCurve3(curvePts, true);
    const accentGeo = trackGeo(new THREE.TubeGeometry(accentCurve, 140, 0.014, 14, true));
    const accentMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#2457FF'),
        metalness: 0.85,
        roughness: 0.18,
        clearcoat: 0.6,
        envMapIntensity: 1.2,
      })
    );
    const accentMesh = new THREE.Mesh(accentGeo, accentMat);
    accentMesh.rotation.set(-0.35, 0.2, 0.25);
    sculptureGroup.add(accentMesh);

    // 4. Subtle floor contact shadow
    const shadowTex = createContactShadowTexture();
    textures.push(shadowTex);
    const shadowMat = trackMat(
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      })
    );
    const shadowPlane = new THREE.Mesh(trackGeo(new THREE.PlaneGeometry(3.8, 2.2)), shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.02;
    scene.add(shadowPlane);

    // Resize handling
    function resize() {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Scroll-linked subtle parallax
    let scrollProgress = 0;
    const handleScroll = () => {
      const vh = window.innerHeight || 800;
      scrollProgress = Math.min(Math.max(window.scrollY / vh, 0), 1);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();
    let curRotX = 0.12;
    let curRotY = -0.35;

    function tick() {
      rafId = requestAnimationFrame(tick);
      const t = clock.getElapsedTime();

      const targetRotY =
        (reducedMotion ? -0.35 : t * 0.14 - 0.35) +
        pointerRef.current.x * 0.38 +
        dragRef.current.offsetY;
      const targetRotX =
        (reducedMotion ? 0.12 : Math.sin(t * 0.28) * 0.1 + 0.12) -
        pointerRef.current.y * 0.24 +
        dragRef.current.offsetX +
        scrollProgress * 0.26;

      curRotY += (targetRotY - curRotY) * 0.045;
      curRotX += (targetRotX - curRotX) * 0.045;

      sculptureGroup.rotation.y = curRotY;
      sculptureGroup.rotation.x = curRotX;

      const floatOffset = reducedMotion ? 0 : Math.sin(t * 0.85) * 0.075;
      sculptureGroup.position.y = floatOffset + scrollProgress * 0.35;

      // Subtle architectural counter-motion on the outer ring
      if (!reducedMotion) {
        outerRing.rotation.z = 0.2 + Math.sin(t * 0.32) * 0.06;
      }

      // Carefully controlled camera breathing + scroll depth
      camera.position.x += (pointerRef.current.x * 0.16 - camera.position.x) * 0.04;
      camera.position.y += (0.15 - pointerRef.current.y * 0.1 - scrollProgress * 0.28 - camera.position.y) * 0.04;
      camera.position.z += (6.85 + scrollProgress * 0.55 - camera.position.z) * 0.05;
      camera.lookAt(0, 0, 0);

      // Sync contact shadow with vertical float
      const shadowScale = 1 - floatOffset * 0.45 - scrollProgress * 0.18;
      shadowPlane.scale.set(shadowScale, shadowScale, 1);
      shadowMat.opacity = Math.max(0.25, 0.85 - scrollProgress * 0.55 - floatOffset * 0.6);

      renderer.render(scene, camera);
    }

    tick();

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(rafId);
    };
    const onContextRestored = () => {
      clock.start();
      tick();
    };
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('scroll', handleScroll);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      for (const g of geometries) g.dispose();
      for (const m of materials) m.dispose();
      for (const tex of textures) tex.dispose();
      envTarget.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
    };
  }, [webglOk]);

  const handlePointerDown = useCallback((e: React.PointerEvent) => {
    dragRef.current.active = true;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    if (!wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * -2,
    };
    if (dragRef.current.active) {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      dragRef.current.offsetY += dx * 0.008;
      dragRef.current.offsetX += dy * 0.006;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    }
  }, []);

  const handlePointerUp = useCallback(() => {
    dragRef.current.active = false;
  }, []);

  const handlePointerLeave = useCallback(() => {
    dragRef.current.active = false;
    pointerRef.current = { x: 0, y: 0 };
  }, []);

  if (!webglOk) {
    return <SculptureStaticFallback />;
  }

  return (
    <div
      ref={wrapperRef}
      className="sculpture"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="sculpture__canvas" />
    </div>
  );
}

export default function SculptureCanvas() {
  return (
    <SculptureErrorBoundary>
      <MetallicSculptureScene />
    </SculptureErrorBoundary>
  );
}
