"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const PARTICLE_COUNT_DESKTOP = 80;
const PARTICLE_COUNT_MOBILE = 0; // disabled on mobile

interface Props {
  className?: string;
}

export default function ParticleNetwork({ className }: Props) {
  const mountRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? PARTICLE_COUNT_MOBILE : PARTICLE_COUNT_DESKTOP;

    if (particleCount === 0) return; // disabled on mobile

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // Scene + Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // Particles
    const positions: THREE.Vector3[] = [];
    const velocities: THREE.Vector3[] = [];

    for (let i = 0; i < particleCount; i++) {
      const x = (Math.random() - 0.5) * 10;
      const y = (Math.random() - 0.5) * 10;
      const z = (Math.random() - 0.5) * 2;
      positions.push(new THREE.Vector3(x, y, z));
      velocities.push(
        new THREE.Vector3(
          (Math.random() - 0.5) * 0.003,
          (Math.random() - 0.5) * 0.003,
          0
        )
      );
    }

    // Particle dots
    const geometry = new THREE.BufferGeometry();
    const posArray = new Float32Array(particleCount * 3);
    geometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));

    const dotMaterial = new THREE.PointsMaterial({
      color: 0x4169e1,
      size: 0.06,
      transparent: true,
      opacity: 0.7,
    });
    const dots = new THREE.Points(geometry, dotMaterial);
    scene.add(dots);

    // Lines
    const MAX_DIST = 2.5;
    const linePositions: number[] = [];
    const lineGeometry = new THREE.BufferGeometry();
    const lineMaterial = new THREE.LineSegments(
      lineGeometry,
      new THREE.LineBasicMaterial({
        color: 0x4169e1,
        transparent: true,
        opacity: 0.15,
        vertexColors: false,
      })
    );
    scene.add(lineMaterial);

    // Mouse tracking
    const handleMouseMove = (e: MouseEvent) => {
      const rect = mount.getBoundingClientRect();
      mouseRef.current = {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: -((e.clientY - rect.top) / rect.height) * 2 + 1,
      };
    };
    mount.addEventListener("mousemove", handleMouseMove);

    // Resize
    const handleResize = () => {
      if (!mount) return;
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("resize", handleResize);

    // Animation loop
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      const mouse3d = new THREE.Vector3(
        mouseRef.current.x * 5,
        mouseRef.current.y * 5,
        0
      );

      // Update positions
      for (let i = 0; i < particleCount; i++) {
        const p = positions[i];
        const v = velocities[i];

        // Slight attraction to cursor
        const dist = p.distanceTo(mouse3d);
        if (dist < 2.5) {
          const pull = 0.0005 / (dist + 0.1);
          p.x += (mouse3d.x - p.x) * pull;
          p.y += (mouse3d.y - p.y) * pull;
        }

        p.add(v);

        // Wrap
        if (p.x > 5) p.x = -5;
        if (p.x < -5) p.x = 5;
        if (p.y > 5) p.y = -5;
        if (p.y < -5) p.y = 5;

        posArray[i * 3] = p.x;
        posArray[i * 3 + 1] = p.y;
        posArray[i * 3 + 2] = p.z;
      }
      geometry.attributes.position.needsUpdate = true;

      // Build lines
      linePositions.length = 0;
      for (let i = 0; i < particleCount; i++) {
        for (let j = i + 1; j < particleCount; j++) {
          const d = positions[i].distanceTo(positions[j]);
          if (d < MAX_DIST) {
            linePositions.push(
              positions[i].x, positions[i].y, positions[i].z,
              positions[j].x, positions[j].y, positions[j].z
            );
          }
        }
      }
      lineGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(linePositions, 3)
      );

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      mount.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={className}
      style={{ width: "100%", height: "100%" }}
    />
  );
}
