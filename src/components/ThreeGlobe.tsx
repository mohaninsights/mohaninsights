import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth || 320;
    let height = container.clientHeight || 320;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 14;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setSize(width, height);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Latitude/longitude dot sphere representing international search markets
    const dotGeometry = new THREE.SphereGeometry(4.1, 32, 24);
    const dotMaterial = new THREE.PointsMaterial({
      color: 0x4f7cff,
      size: 0.085,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dotSphere = new THREE.Points(dotGeometry, dotMaterial);
    globeGroup.add(dotSphere);

    // Subtle wireframe core
    const wireGeometry = new THREE.SphereGeometry(4.02, 16, 12);
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: 0x8b6cff,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
    });
    const wireSphere = new THREE.Mesh(wireGeometry, wireMaterial);
    globeGroup.add(wireSphere);

    // Two restrained orbital rings
    const ringConfigs = [
      { radius: 4.85, color: 0x4f7cff, opacity: 0.3, rx: 1.15, ry: 0.35 },
      { radius: 5.25, color: 0x8b6cff, opacity: 0.2, rx: -0.95, ry: 0.7 },
    ];
    const rings: THREE.LineLoop[] = [];
    ringConfigs.forEach((cfg) => {
      const curvePts: THREE.Vector3[] = [];
      const segments = 96;
      for (let i = 0; i < segments; i++) {
        const angle = (i / segments) * Math.PI * 2;
        curvePts.push(
          new THREE.Vector3(
            Math.cos(angle) * cfg.radius,
            0,
            Math.sin(angle) * cfg.radius
          )
        );
      }
      const ringGeom = new THREE.BufferGeometry().setFromPoints(curvePts);
      const ringMat = new THREE.LineBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      });
      const ring = new THREE.LineLoop(ringGeom, ringMat);
      ring.rotation.x = cfg.rx;
      ring.rotation.y = cfg.ry;
      globeGroup.add(ring);
      rings.push(ring);
    });

    // Subtle market node pins (Delhi, Dubai, London, New York approximations on sphere)
    const latLonToVec3 = (lat: number, lon: number, radius: number) => {
      const phi = ((90 - lat) * Math.PI) / 180;
      const theta = ((lon + 180) * Math.PI) / 180;
      return new THREE.Vector3(
        -(radius * Math.sin(phi) * Math.cos(theta)),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
      );
    };

    const hubs = [
      latLonToVec3(28.6, 77.2, 4.18), // Delhi
      latLonToVec3(25.2, 55.3, 4.18), // Dubai
      latLonToVec3(51.5, -0.1, 4.18), // London
      latLonToVec3(40.7, -74.0, 4.18), // New York
    ];

    const hubGeo = new THREE.SphereGeometry(0.14, 12, 12);
    const hubMat = new THREE.MeshBasicMaterial({ color: 0xf4f6fb });
    hubs.forEach((pos) => {
      const pin = new THREE.Mesh(hubGeo, hubMat);
      pin.position.copy(pos);
      globeGroup.add(pin);
    });

    // Arcs connecting Delhi hub to international markets
    const arcGeoms: THREE.BufferGeometry[] = [];
    const arcMat = new THREE.LineBasicMaterial({
      color: 0x93b4ff,
      transparent: true,
      opacity: 0.55,
    });
    const origin = hubs[0];
    hubs.slice(1).forEach((dest) => {
      const mid = origin.clone().add(dest).multiplyScalar(0.5);
      mid.normalize().multiplyScalar(5.5);
      const curve = new THREE.QuadraticBezierCurve3(origin, mid, dest);
      const pts = curve.getPoints(32);
      const g = new THREE.BufferGeometry().setFromPoints(pts);
      arcGeoms.push(g);
      globeGroup.add(new THREE.Line(g, arcMat));
    });

    // Start rotated nicely toward Europe / Middle East / India
    globeGroup.rotation.y = -2.25;
    globeGroup.rotation.x = 0.35;

    renderer.render(scene, camera);

    if (prefersReducedMotion) {
      return () => {
        dotGeometry.dispose();
        dotMaterial.dispose();
        wireGeometry.dispose();
        wireMaterial.dispose();
        hubGeo.dispose();
        hubMat.dispose();
        arcMat.dispose();
        arcGeoms.forEach((g) => g.dispose());
        rings.forEach((r) => {
          r.geometry.dispose();
          (r.material as THREE.Material).dispose();
        });
        renderer.dispose();
      };
    }

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      globeGroup.rotation.y += dx * 0.006;
      globeGroup.rotation.x = Math.max(
        -0.9,
        Math.min(0.9, globeGroup.rotation.x + dy * 0.005)
      );
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width || 320;
        height = entry.contentRect.height || 320;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible || document.hidden) return;

      if (!isDragging) {
        globeGroup.rotation.y += 0.0022;
      }
      rings.forEach((ring, i) => {
        ring.rotation.z += i === 0 ? 0.0012 : -0.001;
      });
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      container.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      dotGeometry.dispose();
      dotMaterial.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      hubGeo.dispose();
      hubMat.dispose();
      arcMat.dispose();
      arcGeoms.forEach((g) => g.dispose());
      rings.forEach((r) => {
        r.geometry.dispose();
        (r.material as THREE.Material).dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label="Interactive 3D globe illustrating remote SEO collaboration across Delhi, Dubai, London, and New York"
      className="relative w-full h-[290px] sm:h-[340px] cursor-grab active:cursor-grabbing select-none"
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      <p className="mt-2 text-center font-mono text-[11px] text-[var(--text-muted)] pointer-events-none">
        Drag to rotate · Delhi · Dubai · London · New York
      </p>
    </div>
  );
}
