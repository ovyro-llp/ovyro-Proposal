"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useScrollContext } from "./smooth-scroll-provider";

export function ThreeEngine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollProgress } = useScrollContext();
  const scrollRef = useRef(0);

  // Sync scrollRef with scrollProgress
  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Detect capabilities
    const isMobile = window.innerWidth < 768;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060608, 0.015);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 12);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: !isMobile,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(pixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const pointLightCyan = new THREE.PointLight(0x38bdf8, 3, 25);
    pointLightCyan.position.set(5, 4, 6);
    scene.add(pointLightCyan);

    const pointLightPurple = new THREE.PointLight(0x818cf8, 2.5, 25);
    pointLightPurple.position.set(-6, -4, 4);
    scene.add(pointLightPurple);

    const pointLightEmerald = new THREE.PointLight(0x10b981, 1.8, 20);
    pointLightEmerald.position.set(0, 6, -3);
    scene.add(pointLightEmerald);

    // Root Group for 3D Elements
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Central Faceted Polyhedron Core (The OVYRO Engine)
    const coreGroup = new THREE.Group();
    worldGroup.add(coreGroup);

    // Inner faceted solid
    const innerGeom = new THREE.IcosahedronGeometry(2.2, 1);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      emissive: 0x1e1b4b,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.8,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      wireframe: false,
      flatShading: true,
    });
    const innerMesh = new THREE.Mesh(innerGeom, innerMat);
    coreGroup.add(innerMesh);

    // Outer cyber wireframe cage
    const wireGeom = new THREE.IcosahedronGeometry(2.35, 1);
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeom, wireMat);
    coreGroup.add(wireMesh);

    // Core glowing core center point
    const nucleusGeom = new THREE.SphereGeometry(0.6, 16, 16);
    const nucleusMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.8,
    });
    const nucleusMesh = new THREE.Mesh(nucleusGeom, nucleusMat);
    coreGroup.add(nucleusMesh);

    // 2. Concentric Orbital Gyro Rings
    const ring1Geom = new THREE.TorusGeometry(3.6, 0.02, 16, 80);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.4,
    });
    const ring1 = new THREE.Mesh(ring1Geom, ring1Mat);
    ring1.rotation.x = Math.PI * 0.25;
    ring1.rotation.y = Math.PI * 0.15;
    coreGroup.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(4.4, 0.015, 16, 80);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.3,
    });
    const ring2 = new THREE.Mesh(ring2Geom, ring2Mat);
    ring2.rotation.x = -Math.PI * 0.35;
    ring2.rotation.z = Math.PI * 0.2;
    coreGroup.add(ring2);

    // 3. Funnel Particle Field (Vortex stream representing high-intent prospect volume)
    const particleCount = isMobile ? 800 : 2000;
    const particleGeom = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorPalette = [
      new THREE.Color(0x38bdf8), // Cyan
      new THREE.Color(0x818cf8), // Indigo
      new THREE.Color(0x10b981), // Emerald
      new THREE.Color(0xffffff), // Bright white
    ];

    for (let i = 0; i < particleCount; i++) {
      // Cylinder / Cone spiral distribution
      const theta = Math.random() * Math.PI * 2;
      const radius = 2 + Math.random() * 9;
      const y = (Math.random() - 0.5) * 24;
      const x = Math.cos(theta) * radius;
      const z = Math.sin(theta) * radius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const col = colorPalette[Math.floor(Math.random() * colorPalette.length)];
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    particleGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeom.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: isMobile ? 0.06 : 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    worldGroup.add(particles);

    // 4. Stepped Floating Monoliths (Ascending acquisition stages)
    const stepsGroup = new THREE.Group();
    const stepCount = 5;
    const stepGeom = new THREE.BoxGeometry(2.4, 0.15, 1.2);
    const stepMat = new THREE.MeshPhysicalMaterial({
      color: 0x111827,
      emissive: 0x1f2937,
      emissiveIntensity: 0.3,
      roughness: 0.3,
      metalness: 0.7,
      transparent: true,
      opacity: 0.75,
    });

    for (let i = 0; i < stepCount; i++) {
      const stepMesh = new THREE.Mesh(stepGeom, stepMat);
      stepMesh.position.set(-3.5 + i * 1.8, -4 - i * 1.6, -1 + i * 0.8);
      stepMesh.rotation.y = 0.2 + i * 0.1;

      // Add a subtle glowing top line to each step
      const edgeGeom = new THREE.BoxGeometry(2.42, 0.03, 1.22);
      const edgeMat = new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0x38bdf8 : 0x818cf8,
        transparent: true,
        opacity: 0.5,
      });
      const edgeMesh = new THREE.Mesh(edgeGeom, edgeMat);
      stepMesh.add(edgeMesh);

      stepsGroup.add(stepMesh);
    }
    worldGroup.add(stepsGroup);

    // Mouse parallax tracking
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Window resize handler
    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    };
    window.addEventListener("resize", handleResize);

    // Animation Loop with Smooth Interpolation
    let animId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerp
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Rotate central engine
      coreGroup.rotation.y = elapsedTime * 0.2;
      coreGroup.rotation.x = Math.sin(elapsedTime * 0.15) * 0.2;

      // Orbit gyros
      ring1.rotation.z = elapsedTime * 0.35;
      ring2.rotation.y = -elapsedTime * 0.25;

      // Pulse nucleus
      const scale = 1 + Math.sin(elapsedTime * 2.5) * 0.12;
      nucleusMesh.scale.set(scale, scale, scale);

      // Rotate particle cloud gently
      particles.rotation.y = elapsedTime * 0.04;

      // Slowly float steps
      stepsGroup.position.y = Math.sin(elapsedTime * 0.6) * 0.15;

      // Scroll-linked camera translation and tilt
      const scroll = scrollRef.current; // 0.0 to 1.0

      // Dynamic pathing based on scroll progress
      // At Hero (0.0): Core centered, straight-on perspective
      // Mid scroll (0.5): Ascending down through particle vortex
      // Bottom scroll (1.0): Camera angled looking upward at the summit monoliths
      const targetCamY = -scroll * 14 + (mouse.y * 0.8);
      const targetCamX = Math.sin(scroll * Math.PI) * 2.5 + (mouse.x * 1.2);
      const targetCamZ = 12 - scroll * 4;

      camera.position.x += (targetCamX - camera.position.x) * 0.08;
      camera.position.y += (targetCamY - camera.position.y) * 0.08;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;

      // Camera focal point shifts subtly down the pipeline
      const lookAtTargetY = -scroll * 12;
      camera.lookAt(0, lookAtTargetY, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      // Clean up geometries and materials
      innerGeom.dispose();
      innerMat.dispose();
      wireGeom.dispose();
      wireMat.dispose();
      nucleusGeom.dispose();
      nucleusMat.dispose();
      ring1Geom.dispose();
      ring1Mat.dispose();
      ring2Geom.dispose();
      ring2Mat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      stepGeom.dispose();
      stepMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ opacity: 0.85 }}
      aria-hidden="true"
    />
  );
}
