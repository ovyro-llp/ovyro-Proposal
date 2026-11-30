"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useSmoothScroll } from "./smooth-scroll-provider";

export function ThreeEngine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollProgress } = useSmoothScroll();
  const scrollTargetRef = useRef(0);

  useEffect(() => {
    scrollTargetRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        powerPreference: "high-performance",
        antialias: true,
        alpha: false,
      });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf6f5f2);
    scene.fog = new THREE.FogExp2(0xf6f5f2, 0.024);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      250
    );
    camera.position.set(0, 0, 11);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // ----------------------------------------------------
    // Lighting (Luminous Gallery Aesthetic)
    // ----------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    // Warm sun key light from upper right
    const keyLight = new THREE.DirectionalLight(0xfff5ea, 2.2);
    keyLight.position.set(10, 16, 12);
    scene.add(keyLight);

    // Terracotta ember rim light
    const emberRimLight = new THREE.DirectionalLight(0xd95f2d, 1.8);
    emberRimLight.position.set(-10, 12, 6);
    scene.add(emberRimLight);

    // Soft architectural fill light from below
    const fillLight = new THREE.DirectionalLight(0x94a3b8, 1.0);
    fillLight.position.set(0, -8, -6);
    scene.add(fillLight);

    // Radiant Sun Orb (Apex signature icon in daylight)
    const orbGroup = new THREE.Group();
    const orbGeo = new THREE.SphereGeometry(0.85, 32, 32);
    const orbMat = new THREE.MeshBasicMaterial({ color: 0xff6f3c });
    const orbMesh = new THREE.Mesh(orbGeo, orbMat);
    orbGroup.add(orbMesh);

    const orbLight = new THREE.PointLight(0xff6f3c, 4.0, 55, 1.2);
    orbGroup.add(orbLight);
    orbGroup.position.set(3.2, 18, -15);
    scene.add(orbGroup);

    // ----------------------------------------------------
    // Base Crystal Polyhedron (Carrara White Marble Facets)
    // ----------------------------------------------------
    const polyGroup = new THREE.Group();
    const polyGeo = new THREE.IcosahedronGeometry(3.0, 1);
    const polyMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.08,
      flatShading: true,
    });
    const polyMesh = new THREE.Mesh(polyGeo, polyMat);
    polyGroup.add(polyMesh);

    // Delicate warm copper/terracotta wireframe cage
    const wireGeo = new THREE.WireframeGeometry(polyGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0xd95f2d,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.LineSegments(wireGeo, wireMat);
    polyGroup.add(wireMesh);

    polyGroup.position.set(0, -0.3, 0);
    scene.add(polyGroup);

    // ----------------------------------------------------
    // Monolithic Helical Staircase (Sculpted Limestone Slabs)
    // ----------------------------------------------------
    const stairsGroup = new THREE.Group();
    const stepCount = 30;
    const stepGeo = new THREE.BoxGeometry(2.8, 0.24, 1.2);
    const stepMat = new THREE.MeshStandardMaterial({
      color: 0xeeece8,
      roughness: 0.22,
      metalness: 0.12,
      flatShading: true,
    });

    for (let i = 0; i < stepCount; i++) {
      const stepMesh = new THREE.Mesh(stepGeo, stepMat);
      const angle = (i / stepCount) * Math.PI * 2.6 - 0.3;
      const radius = 3.8 + Math.sin(i * 0.12) * 0.8;
      const x = Math.sin(angle) * radius;
      const y = 3.6 + i * 1.35;
      const z = Math.cos(angle) * radius - 2;

      stepMesh.position.set(x, y, z);
      stepMesh.rotation.y = -angle + Math.PI / 2;
      stepMesh.rotation.x = 0.04;
      stairsGroup.add(stepMesh);
    }
    scene.add(stairsGroup);

    // ----------------------------------------------------
    // Floating Architectural Shards
    // ----------------------------------------------------
    const shardGroup = new THREE.Group();
    const shardGeo = new THREE.TetrahedronGeometry(0.28, 0);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xdedad4,
      roughness: 0.2,
      metalness: 0.2,
      flatShading: true,
    });

    const shards: { mesh: THREE.Mesh; rotSpeed: number; yBase: number; floatSpeed: number }[] = [];
    for (let i = 0; i < 60; i++) {
      const mesh = new THREE.Mesh(shardGeo, shardMat);
      const theta = Math.random() * Math.PI * 2;
      const dist = 3.2 + Math.random() * 8.5;
      const yPos = -2 + Math.random() * 44;
      mesh.position.set(
        Math.cos(theta) * dist,
        yPos,
        Math.sin(theta) * dist - 2
      );
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      const scale = 0.4 + Math.random() * 1.4;
      mesh.scale.set(scale, scale, scale);
      shardGroup.add(mesh);
      shards.push({
        mesh,
        rotSpeed: (Math.random() - 0.5) * 0.016,
        yBase: yPos,
        floatSpeed: 0.6 + Math.random() * 1.2,
      });
    }
    scene.add(shardGroup);

    // ----------------------------------------------------
    // Floating Dust Particles
    // ----------------------------------------------------
    const starCount = 160;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i += 3) {
      starPositions[i] = (Math.random() - 0.5) * 40;
      starPositions[i + 1] = -5 + Math.random() * 55;
      starPositions[i + 2] = -15 + (Math.random() - 0.5) * 30;
    }
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: 0x9c968f,
      size: 0.08,
      transparent: true,
      opacity: 0.45,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // ----------------------------------------------------
    // Mouse Parallax & Resize Handlers
    // ----------------------------------------------------
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    const handleResize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener("resize", handleResize, { passive: true });

    // ----------------------------------------------------
    // Animation Loop
    // ----------------------------------------------------
    let animationFrameId: number;
    let currentScroll = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      currentScroll += (scrollTargetRef.current - currentScroll) * 0.08;

      // Base crystal slow majestic rotation
      polyGroup.rotation.y = elapsedTime * 0.12;
      polyGroup.rotation.x = Math.sin(elapsedTime * 0.08) * 0.14;

      // Orb pulse
      orbMesh.position.y = 18 + Math.sin(elapsedTime * 0.5) * 0.3;
      orbLight.intensity = 4.0 + Math.sin(elapsedTime * 1.0) * 0.5;

      // Shards animation
      shards.forEach((s) => {
        s.mesh.rotation.y += s.rotSpeed;
        s.mesh.rotation.x += s.rotSpeed * 0.7;
        s.mesh.position.y = s.yBase + Math.sin(elapsedTime * s.floatSpeed) * 0.35;
      });

      // Camera ascent trajectory
      const p = currentScroll;
      const targetY = THREE.MathUtils.lerp(0, 38, p);
      const targetZ = THREE.MathUtils.lerp(11, 7.5, p);
      const targetX = Math.sin(p * Math.PI * 1.5) * 2.2 + mouseX * 0.8;

      camera.position.x = targetX;
      camera.position.y = targetY - mouseY * 0.5;
      camera.position.z = targetZ;

      const lookAtY = targetY + 1.2;
      camera.lookAt(0, lookAtY, 0);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      polyGeo.dispose();
      polyMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      orbGeo.dispose();
      orbMat.dispose();
      stepGeo.dispose();
      stepMat.dispose();
      shardGeo.dispose();
      shardMat.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Subtle atmospheric light gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] rounded-full bg-[#e0794f]/[0.05] blur-[140px] pointer-events-none" />
      <div className="absolute top-[10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#38bdf8]/[0.04] blur-[150px] pointer-events-none" />

      {/* WebGL Canvas */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
    </div>
  );
}
