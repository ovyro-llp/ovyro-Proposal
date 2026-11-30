"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useSmoothScroll } from "./smooth-scroll-provider";

interface CameraWaypoint {
  p: number;
  pos: THREE.Vector3;
  look: THREE.Vector3;
}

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
    scene.background = new THREE.Color(0xf8f7f5);
    scene.fog = new THREE.FogExp2(0xf8f7f5, 0.015);

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      200
    );
    camera.position.set(0, 1.5, 24);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // ----------------------------------------------------
    // Gallery Studio Lighting
    // ----------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.35);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.1);
    keyLight.position.set(12, 18, 14);
    scene.add(keyLight);

    const warmRimLight = new THREE.DirectionalLight(0xd95f2d, 1.7);
    warmRimLight.position.set(-14, 6, -8);
    scene.add(warmRimLight);

    const coolFillLight = new THREE.DirectionalLight(0x94a3b8, 0.9);
    coolFillLight.position.set(8, -12, 10);
    scene.add(coolFillLight);

    // Shared Architectural Materials
    const marbleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.16,
      metalness: 0.08,
      flatShading: true,
    });

    const limestoneMat = new THREE.MeshStandardMaterial({
      color: 0xe8e4dd,
      roughness: 0.28,
      metalness: 0.12,
      flatShading: true,
    });

    const terracottaMat = new THREE.MeshStandardMaterial({
      color: 0xd95f2d,
      roughness: 0.22,
      metalness: 0.22,
      flatShading: true,
    });

    const slateMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.3,
      metalness: 0.2,
      flatShading: true,
    });

    const wireLineMat = new THREE.LineBasicMaterial({
      color: 0xd95f2d,
      transparent: true,
      opacity: 0.3,
    });

    const subtleLineMat = new THREE.LineBasicMaterial({
      color: 0xb8b2a8,
      transparent: true,
      opacity: 0.38,
    });

    const funnelGroup = new THREE.Group();
    scene.add(funnelGroup);

    // ----------------------------------------------------
    // LAYER 1 (y = 11.5): 5 TOP-OF-FUNNEL TRAFFIC ENTRY NODES
    // ----------------------------------------------------
    const trafficGroup = new THREE.Group();
    trafficGroup.position.set(0, 11.5, 0);
    const trafficNodes: THREE.Mesh[] = [];
    const nodeGeo = new THREE.OctahedronGeometry(0.6, 0);
    const topRadius = 5.8;

    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, i === 0 ? terracottaMat : limestoneMat);
      node.position.set(Math.cos(angle) * topRadius, 0, Math.sin(angle) * topRadius);
      trafficGroup.add(node);
      trafficNodes.push(node);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(Math.cos(angle) * topRadius, 0, Math.sin(angle) * topRadius),
        new THREE.Vector3(Math.cos(angle) * 2.0, -5.5, Math.sin(angle) * 2.0),
      ]);
      trafficGroup.add(new THREE.Line(lineGeo, subtleLineMat));
    }

    const outerRingGeo = new THREE.TorusGeometry(topRadius, 0.035, 12, 80);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xc4bfb6,
      transparent: true,
      opacity: 0.55,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = Math.PI / 2;
    trafficGroup.add(outerRing);
    funnelGroup.add(trafficGroup);

    // ----------------------------------------------------
    // LAYER 2 (y = 5.5): GOOGLE 7-11-4 ORBITAL RINGS + 11 TOUCHPOINT SATELLITES
    // ----------------------------------------------------
    const ringsGroup = new THREE.Group();
    ringsGroup.position.set(0, 5.5, 0);
    const orbitalRings: { mesh: THREE.Mesh; speedX: number; speedY: number }[] = [];

    for (let i = 0; i < 7; i++) {
      const radius = 4.2 - i * 0.32;
      const rGeo = new THREE.TorusGeometry(radius, 0.03, 12, 72);
      const rMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xd95f2d : 0xd6d1c9,
        roughness: 0.3,
        metalness: 0.25,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.x = Math.PI / 2 + (i - 3) * 0.14;
      rMesh.rotation.y = i * 0.4;
      ringsGroup.add(rMesh);
      orbitalRings.push({
        mesh: rMesh,
        speedX: (i % 2 === 0 ? 1 : -1) * (0.002 + i * 0.0004),
        speedY: 0.004 + i * 0.0007,
      });
    }

    // 11 Touchpoint Satellites orbiting the 7-11-4 engine
    const satGeo = new THREE.SphereGeometry(0.16, 12, 12);
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; tilt: number }[] = [];
    for (let i = 0; i < 11; i++) {
      const sat = new THREE.Mesh(satGeo, i % 3 === 0 ? terracottaMat : slateMat);
      const radius = 2.4 + (i % 4) * 0.5;
      ringsGroup.add(sat);
      satellites.push({
        mesh: sat,
        radius,
        speed: 0.6 + (i % 5) * 0.18,
        offset: (i / 11) * Math.PI * 2,
        tilt: ((i % 3) - 1) * 0.45,
      });
    }
    funnelGroup.add(ringsGroup);

    // ----------------------------------------------------
    // LAYER 3 (y = -0.5): YOUTUBE BINGE ENGINE
    // (3D Play-Prism Core + Algorithmic Ripple Rings + 4 Platform Monoliths)
    // ----------------------------------------------------
    const youtubeGroup = new THREE.Group();
    youtubeGroup.position.set(0, -0.5, 0);

    // 3D Play-Button Prism (Extruded Triangle)
    const playShape = new THREE.Shape();
    playShape.moveTo(-0.7, -0.9);
    playShape.lineTo(1.05, 0);
    playShape.lineTo(-0.7, 0.9);
    playShape.closePath();

    const playPrismGeo = new THREE.ExtrudeGeometry(playShape, {
      depth: 0.45,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.08,
      bevelSegments: 2,
    });
    playPrismGeo.center();
    const playPrism = new THREE.Mesh(playPrismGeo, terracottaMat);
    youtubeGroup.add(playPrism);

    // Translucent faceted containment shell around the Play Prism
    const shellGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const shellWireGeo = new THREE.WireframeGeometry(shellGeo);
    const shellWire = new THREE.LineSegments(shellWireGeo, wireLineMat);
    youtubeGroup.add(shellWire);

    // Algorithmic Ripple Rings expanding horizontally
    const rippleGeo = new THREE.TorusGeometry(2.4, 0.02, 8, 64);
    const ripples: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const rp = new THREE.Mesh(rippleGeo, outerRingMat);
      rp.rotation.x = Math.PI / 2;
      rp.position.y = (i - 1) * 0.9;
      youtubeGroup.add(rp);
      ripples.push(rp);
    }

    // 4 Tall Monoliths (4 Locations / Platforms)
    const pillarGeo = new THREE.BoxGeometry(0.55, 4.4, 0.55);
    const pillarRadius = 3.0;
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 2 + Math.PI / 4;
      const pillar = new THREE.Mesh(pillarGeo, limestoneMat);
      pillar.position.set(
        Math.cos(angle) * pillarRadius,
        0,
        Math.sin(angle) * pillarRadius
      );
      pillar.rotation.y = -angle;
      youtubeGroup.add(pillar);
    }

    const coreLight = new THREE.PointLight(0xd95f2d, 3.2, 24);
    youtubeGroup.add(coreLight);
    funnelGroup.add(youtubeGroup);

    // ----------------------------------------------------
    // LAYER 4 (y = -6.5): QUALIFICATION APERTURE GATES
    // ----------------------------------------------------
    const filterGroup = new THREE.Group();
    filterGroup.position.set(0, -6.5, 0);

    const gate1Geo = new THREE.TorusGeometry(2.2, 0.08, 16, 64);
    const gate1 = new THREE.Mesh(gate1Geo, limestoneMat);
    gate1.rotation.x = Math.PI / 2;
    filterGroup.add(gate1);

    const gate2Geo = new THREE.TorusGeometry(1.35, 0.06, 16, 64);
    const gate2 = new THREE.Mesh(gate2Geo, terracottaMat);
    gate2.rotation.x = Math.PI / 2;
    gate2.position.y = -1.2;
    filterGroup.add(gate2);

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const ribGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(Math.cos(angle) * 3.0, 4.5, Math.sin(angle) * 3.0),
        new THREE.Vector3(Math.cos(angle) * 2.2, 0, Math.sin(angle) * 2.2),
        new THREE.Vector3(Math.cos(angle) * 1.35, -1.2, Math.sin(angle) * 1.35),
        new THREE.Vector3(Math.cos(angle) * 0.85, -4.8, Math.sin(angle) * 0.85),
      ]);
      filterGroup.add(new THREE.Line(ribGeo, subtleLineMat));
    }
    funnelGroup.add(filterGroup);

    // ----------------------------------------------------
    // LAYER 5 (y = -11.5): PRE-SOLD CONVERSION CORE & CLIENT CONVEYOR
    // ----------------------------------------------------
    const closeGroup = new THREE.Group();
    closeGroup.position.set(0, -11.5, 0);

    const closeCoreGeo = new THREE.OctahedronGeometry(1.1, 0);
    const closeCore = new THREE.Mesh(closeCoreGeo, terracottaMat);
    closeGroup.add(closeCore);

    const closeRingGeo = new THREE.TorusGeometry(2.1, 0.025, 12, 64);
    const closeRing = new THREE.Mesh(closeRingGeo, limestoneMat);
    closeRing.rotation.x = Math.PI / 2;
    closeGroup.add(closeRing);

    // Client Conveyor: 6 evenly spaced pre-sold client spheres orbiting cleanly
    const clientGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const conveyorClients: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const client = new THREE.Mesh(clientGeo, marbleMat);
      client.position.set(Math.cos(angle) * 2.1, 0, Math.sin(angle) * 2.1);
      closeGroup.add(client);
      conveyorClients.push(client);
    }
    funnelGroup.add(closeGroup);

    // ----------------------------------------------------
    // LIVE DUAL-STREAM PARTICLE PHYSICS
    // Qualified terracotta leads pass straight through; cold slate noise deflects at Gate 4!
    // ----------------------------------------------------
    const particleCount = 260;
    const pGeo = new THREE.BufferGeometry();
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);

    const coldColor = new THREE.Color(0x94a3b8);
    const warmColor = new THREE.Color(0xd95f2d);

    interface LeadParticle {
      y: number;
      angle: number;
      speed: number;
      radialJitter: number;
      isQualified: boolean;
    }

    const leadParticles: LeadParticle[] = [];
    for (let i = 0; i < particleCount; i++) {
      leadParticles.push({
        y: -12 + Math.random() * 25,
        angle: Math.random() * Math.PI * 2,
        speed: 0.032 + Math.random() * 0.038,
        radialJitter: 0.65 + Math.random() * 0.55,
        isQualified: i % 3 !== 0, // ~67% qualify into YouTube/Close stream, 33% deflect at gate
      });
    }

    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
    });
    const particleSystem = new THREE.Points(pGeo, pMat);
    funnelGroup.add(particleSystem);

    // ----------------------------------------------------
    // ASYMMETRIC SPLIT-STAGE CAMERA WAYPOINTS
    // Stage 0: Centered Hero; Stages 1-5: Camera shifts left so 3D Funnel sits cleanly on the RIGHT!
    // ----------------------------------------------------
    const waypoints: CameraWaypoint[] = [
      // 0.0: Wide Centered Overview
      { p: 0.0, pos: new THREE.Vector3(0, 1.2, 23.5), look: new THREE.Vector3(0, 0, 0) },
      // 0.2: Layer 1 - Traffic Entry (shifted right in viewport via lookAt x = -2.8)
      { p: 0.2, pos: new THREE.Vector3(-2.6, 12.0, 12.8), look: new THREE.Vector3(-2.8, 11.0, 0) },
      // 0.4: Layer 2 - 7-11-4 Orbital Rings & 11 Satellites
      { p: 0.4, pos: new THREE.Vector3(-2.4, 6.2, 10.6), look: new THREE.Vector3(-2.6, 5.3, 0) },
      // 0.6: Layer 3 - YouTube Binge Engine (Play-Prism Core)
      { p: 0.6, pos: new THREE.Vector3(-2.2, 0.2, 9.8), look: new THREE.Vector3(-2.5, -0.5, 0) },
      // 0.8: Layer 4 - Qualification Gateways
      { p: 0.8, pos: new THREE.Vector3(-2.2, -5.6, 9.2), look: new THREE.Vector3(-2.4, -6.7, 0) },
      // 1.0: Layer 5 - Conversion Core & Client Conveyor
      { p: 1.0, pos: new THREE.Vector3(-2.0, -10.8, 8.6), look: new THREE.Vector3(-2.2, -11.5, 0) },
    ];

    function sampleWaypoints(p: number) {
      const clamped = Math.max(0, Math.min(1, p));
      let segIdx = 0;
      for (let i = 0; i < waypoints.length - 1; i++) {
        if (clamped >= waypoints[i].p && clamped <= waypoints[i + 1].p) {
          segIdx = i;
          break;
        }
      }
      const w0 = waypoints[segIdx];
      const w1 = waypoints[segIdx + 1];
      const t = (clamped - w0.p) / Math.max(0.0001, w1.p - w0.p);
      const ease = t * t * (3 - 2 * t);

      const pos = new THREE.Vector3().lerpVectors(w0.pos, w1.pos, ease);
      const look = new THREE.Vector3().lerpVectors(w0.look, w1.look, ease);
      return { pos, look };
    }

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
      const elapsed = clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      currentScroll += (scrollTargetRef.current - currentScroll) * 0.07;

      // Animate Traffic Layer
      trafficGroup.rotation.y = elapsed * 0.08;
      trafficNodes.forEach((n, idx) => {
        n.rotation.y = elapsed * 0.4 + idx;
        n.rotation.x = elapsed * 0.25;
      });

      // Animate 7-11-4 Orbital Rings & 11 Touchpoint Satellites
      orbitalRings.forEach((r) => {
        r.mesh.rotation.z += r.speedY;
        r.mesh.rotation.x += r.speedX;
      });
      satellites.forEach((s) => {
        const a = elapsed * s.speed + s.offset;
        s.mesh.position.set(
          Math.cos(a) * s.radius,
          Math.sin(a) * Math.sin(s.tilt) * s.radius,
          Math.sin(a) * Math.cos(s.tilt) * s.radius
        );
      });

      // Animate YouTube Binge Core (Play-Prism & Algorithmic Ripples)
      youtubeGroup.rotation.y = -elapsed * 0.05;
      playPrism.rotation.y = elapsed * 0.45;
      shellWire.rotation.y = elapsed * 0.15;
      shellWire.rotation.x = Math.sin(elapsed * 0.3) * 0.1;
      ripples.forEach((rp, idx) => {
        const scale = 1 + ((elapsed * 0.35 + idx * 0.33) % 1) * 0.45;
        rp.scale.set(scale, scale, 1);
      });
      coreLight.intensity = 3.0 + Math.sin(elapsed * 1.5) * 0.4;

      // Animate Conversion Core & Client Conveyor
      closeCore.rotation.y = elapsed * 0.35;
      closeGroup.rotation.y = elapsed * 0.22;

      // Update Dual-Stream Lead Particles
      const posArr = pGeo.attributes.position.array as Float32Array;
      const colArr = pGeo.attributes.color.array as Float32Array;
      const tempColor = new THREE.Color();

      for (let i = 0; i < particleCount; i++) {
        const lp = leadParticles[i];
        lp.y -= lp.speed;
        lp.angle += 0.015;

        if (lp.y < -12) {
          lp.y = 13;
        }

        const normH = Math.max(0, Math.min(1, (lp.y + 12) / 25));
        let funnelRadius = (0.45 + Math.pow(normH, 1.45) * 5.6) * lp.radialJitter;

        // Unqualified cold particles deflect outward at the Qualification Gate (y < -5.5)
        if (!lp.isQualified && lp.y < -5.5) {
          const deflect = (-5.5 - lp.y) * 0.85;
          funnelRadius += deflect;
        }

        posArr[i * 3] = Math.cos(lp.angle) * funnelRadius;
        posArr[i * 3 + 1] = lp.y;
        posArr[i * 3 + 2] = Math.sin(lp.angle) * funnelRadius;

        const trustProgress = lp.isQualified
          ? Math.max(0, Math.min(1, (1 - normH) * 1.35))
          : 0.05;
        tempColor.lerpColors(coldColor, warmColor, trustProgress);
        colArr[i * 3] = tempColor.r;
        colArr[i * 3 + 1] = tempColor.g;
        colArr[i * 3 + 2] = tempColor.b;
      }
      pGeo.attributes.position.needsUpdate = true;
      pGeo.attributes.color.needsUpdate = true;

      // Sample Camera Waypoints (Responsive: center on mobile, split-right on desktop)
      const { pos, look } = sampleWaypoints(currentScroll);
      const isMobile = window.innerWidth < 1024;
      const xOffset = isMobile ? -look.x : 0; // On mobile keep centered

      camera.position.set(
        pos.x + xOffset + mouseX * 0.7,
        pos.y - mouseY * 0.5,
        isMobile && currentScroll > 0.1 ? pos.z + 2.5 : pos.z
      );
      camera.lookAt(look.x + xOffset, look.y, look.z);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      nodeGeo.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      satGeo.dispose();
      playPrismGeo.dispose();
      shellGeo.dispose();
      shellWireGeo.dispose();
      rippleGeo.dispose();
      pillarGeo.dispose();
      gate1Geo.dispose();
      gate2Geo.dispose();
      closeCoreGeo.dispose();
      closeRingGeo.dispose();
      clientGeo.dispose();
      pGeo.dispose();
      pMat.dispose();
      marbleMat.dispose();
      limestoneMat.dispose();
      terracottaMat.dispose();
      slateMat.dispose();
      wireLineMat.dispose();
      subtleLineMat.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[55vw] h-[55vw] rounded-full bg-[#d95f2d]/[0.04] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#94a3b8]/[0.06] blur-[140px] pointer-events-none" />
      <div ref={containerRef} className="absolute inset-0 w-full h-full" aria-hidden="true" />
    </div>
  );
}
