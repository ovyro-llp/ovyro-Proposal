"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useSmoothScroll } from "./smooth-scroll-provider";

interface CameraWaypoint {
  p: number;
  pos: THREE.Vector3;
  look: THREE.Vector3;
  anchorWorld: THREE.Vector3;
  tag: string;
}

function createCircleSpriteTexture(): THREE.CanvasTexture | null {
  const canvas = document.createElement("canvas");
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255, 255, 255, 1)");
  grad.addColorStop(0.45, "rgba(255, 255, 255, 0.92)");
  grad.addColorStop(0.8, "rgba(255, 255, 255, 0.25)");
  grad.addColorStop(1, "rgba(255, 255, 255, 0)");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function ThreeEngine() {
  const containerRef = useRef<HTMLDivElement>(null);
  const tagRef = useRef<HTMLDivElement>(null);
  const tagTextRef = useRef<HTMLSpanElement>(null);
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
    scene.fog = new THREE.FogExp2(0xf8f7f5, 0.013);

    const camera = new THREE.PerspectiveCamera(
      44,
      window.innerWidth / window.innerHeight,
      0.1,
      220
    );
    camera.position.set(0, -2, 32);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;

    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // ----------------------------------------------------
    // Gallery Studio Lighting
    // ----------------------------------------------------
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.38);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.05);
    keyLight.position.set(12, 20, 14);
    scene.add(keyLight);

    const warmRimLight = new THREE.DirectionalLight(0xd95f2d, 1.65);
    warmRimLight.position.set(-14, 6, -8);
    scene.add(warmRimLight);

    const coolFillLight = new THREE.DirectionalLight(0x94a3b8, 0.9);
    coolFillLight.position.set(8, -14, 10);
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

    const glassCardMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.12,
      metalness: 0.15,
      transparent: true,
      opacity: 0.88,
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
    // 01 (y = 16.5): THE 1-HOUR FUNNEL FAILURE (Fractured Leaky Ring)
    // ----------------------------------------------------
    const failureGroup = new THREE.Group();
    failureGroup.position.set(0, 16.5, 0);
    const brokenArcGeo = new THREE.TorusGeometry(2.6, 0.06, 12, 24, Math.PI * 0.34);
    for (let i = 0; i < 4; i++) {
      const arc = new THREE.Mesh(brokenArcGeo, slateMat);
      arc.rotation.x = Math.PI / 2;
      arc.rotation.z = (i / 4) * Math.PI * 2 + 0.15;
      failureGroup.add(arc);
    }
    const leakGeo = new THREE.SphereGeometry(0.16, 12, 12);
    const leakOrbs: { mesh: THREE.Mesh; angle: number; phase: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const orb = new THREE.Mesh(leakGeo, slateMat);
      failureGroup.add(orb);
      leakOrbs.push({
        mesh: orb,
        angle: (i / 12) * Math.PI * 2,
        phase: (i / 12) * Math.PI * 2,
      });
    }
    funnelGroup.add(failureGroup);

    // ----------------------------------------------------
    // 02 (y = 11.5): 5-CHANNEL TRAFFIC COLLECTOR (Compact r = 3.5)
    // ----------------------------------------------------
    const trafficGroup = new THREE.Group();
    trafficGroup.position.set(0, 11.5, 0);
    const trafficNodes: THREE.Mesh[] = [];
    const nodeGeo = new THREE.OctahedronGeometry(0.48, 0);
    const topRadius = 3.5;

    for (let i = 0; i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const node = new THREE.Mesh(nodeGeo, i === 0 ? terracottaMat : limestoneMat);
      node.position.set(Math.cos(angle) * topRadius, 0, Math.sin(angle) * topRadius);
      trafficGroup.add(node);
      trafficNodes.push(node);

      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(Math.cos(angle) * topRadius, 0, Math.sin(angle) * topRadius),
        new THREE.Vector3(Math.cos(angle) * 1.6, -5.0, Math.sin(angle) * 1.6),
      ]);
      trafficGroup.add(new THREE.Line(lineGeo, subtleLineMat));
    }

    const outerRingGeo = new THREE.TorusGeometry(topRadius, 0.032, 12, 80);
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
    // 03 (y = 6.2): GOOGLE 7-11-4 GYROSCOPE + 11 TOUCHPOINT SATELLITES
    // ----------------------------------------------------
    const ringsGroup = new THREE.Group();
    ringsGroup.position.set(0, 6.2, 0);
    const orbitalRings: { mesh: THREE.Mesh; speedX: number; speedY: number }[] = [];

    for (let i = 0; i < 7; i++) {
      const radius = 3.2 - i * 0.26;
      const rGeo = new THREE.TorusGeometry(radius, 0.028, 12, 72);
      const rMat = new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0xd95f2d : 0xd6d1c9,
        roughness: 0.3,
        metalness: 0.25,
      });
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.x = Math.PI / 2 + (i - 3) * 0.15;
      rMesh.rotation.y = i * 0.4;
      ringsGroup.add(rMesh);
      orbitalRings.push({
        mesh: rMesh,
        speedX: (i % 2 === 0 ? 1 : -1) * (0.002 + i * 0.0004),
        speedY: 0.004 + i * 0.0007,
      });
    }

    const satGeo = new THREE.SphereGeometry(0.13, 12, 12);
    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; tilt: number }[] = [];
    for (let i = 0; i < 11; i++) {
      const sat = new THREE.Mesh(satGeo, i % 3 === 0 ? terracottaMat : slateMat);
      const radius = 1.9 + (i % 4) * 0.38;
      ringsGroup.add(sat);
      satellites.push({
        mesh: sat,
        radius,
        speed: 0.65 + (i % 5) * 0.16,
        offset: (i / 11) * Math.PI * 2,
        tilt: ((i % 3) - 1) * 0.45,
      });
    }
    funnelGroup.add(ringsGroup);

    // ----------------------------------------------------
    // 04 (y = 0.8): YOUTUBE BINGE ENGINE (Play-Prism + Ripples + 4 Monoliths)
    // ----------------------------------------------------
    const youtubeGroup = new THREE.Group();
    youtubeGroup.position.set(0, 0.8, 0);

    const playShape = new THREE.Shape();
    playShape.moveTo(-0.65, -0.85);
    playShape.lineTo(1.0, 0);
    playShape.lineTo(-0.65, 0.85);
    playShape.closePath();

    const playPrismGeo = new THREE.ExtrudeGeometry(playShape, {
      depth: 0.4,
      bevelEnabled: true,
      bevelThickness: 0.07,
      bevelSize: 0.07,
      bevelSegments: 2,
    });
    playPrismGeo.center();
    const playPrism = new THREE.Mesh(playPrismGeo, terracottaMat);
    youtubeGroup.add(playPrism);

    const shellGeo = new THREE.IcosahedronGeometry(1.55, 1);
    const shellWireGeo = new THREE.WireframeGeometry(shellGeo);
    const shellWire = new THREE.LineSegments(shellWireGeo, wireLineMat);
    youtubeGroup.add(shellWire);

    const rippleGeo = new THREE.TorusGeometry(2.1, 0.02, 8, 64);
    const ripples: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const rp = new THREE.Mesh(rippleGeo, outerRingMat);
      rp.rotation.x = Math.PI / 2;
      rp.position.y = (i - 1) * 0.8;
      youtubeGroup.add(rp);
      ripples.push(rp);
    }

    const pillarGeo = new THREE.BoxGeometry(0.45, 3.8, 0.45);
    const pillarRadius = 2.55;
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

    const coreLight = new THREE.PointLight(0xd95f2d, 2.8, 22);
    youtubeGroup.add(coreLight);
    funnelGroup.add(youtubeGroup);

    // ----------------------------------------------------
    // 05 (y = -4.5): THE 6 FORTRESS PILLARS (Hexagonal Citadel Shield)
    // ----------------------------------------------------
    const fortressGroup = new THREE.Group();
    fortressGroup.position.set(0, -4.5, 0);
    const shieldGeo = new THREE.BoxGeometry(0.95, 2.6, 0.22);
    const shieldRadius = 2.15;
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const shield = new THREE.Mesh(shieldGeo, i % 2 === 0 ? marbleMat : limestoneMat);
      shield.position.set(
        Math.cos(angle) * shieldRadius,
        0,
        Math.sin(angle) * shieldRadius
      );
      shield.rotation.y = -angle + Math.PI / 2;
      fortressGroup.add(shield);
    }
    const fortressCoreGeo = new THREE.OctahedronGeometry(0.75, 0);
    const fortressCore = new THREE.Mesh(fortressCoreGeo, terracottaMat);
    fortressGroup.add(fortressCore);
    funnelGroup.add(fortressGroup);

    // ----------------------------------------------------
    // 06 (y = -9.5): PRECISION QUALIFICATION & ROI (Dual-Aperture Iris Gate)
    // ----------------------------------------------------
    const filterGroup = new THREE.Group();
    filterGroup.position.set(0, -9.5, 0);

    const gate1Geo = new THREE.TorusGeometry(2.05, 0.075, 16, 64);
    const gate1 = new THREE.Mesh(gate1Geo, limestoneMat);
    gate1.rotation.x = Math.PI / 2;
    filterGroup.add(gate1);

    const gate2Geo = new THREE.TorusGeometry(1.25, 0.055, 16, 64);
    const gate2 = new THREE.Mesh(gate2Geo, terracottaMat);
    gate2.rotation.x = Math.PI / 2;
    gate2.position.y = -1.0;
    filterGroup.add(gate2);

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const ribGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(Math.cos(angle) * 2.4, 3.2, Math.sin(angle) * 2.4),
        new THREE.Vector3(Math.cos(angle) * 2.05, 0, Math.sin(angle) * 2.05),
        new THREE.Vector3(Math.cos(angle) * 1.25, -1.0, Math.sin(angle) * 1.25),
        new THREE.Vector3(Math.cos(angle) * 0.9, -3.5, Math.sin(angle) * 0.9),
      ]);
      filterGroup.add(new THREE.Line(ribGeo, subtleLineMat));
    }
    funnelGroup.add(filterGroup);

    // ----------------------------------------------------
    // 07 (y = -14.2): 14-30 DAY DELIVERY ROADMAP (4-Stage Helical Pads)
    // ----------------------------------------------------
    const deliveryGroup = new THREE.Group();
    deliveryGroup.position.set(0, -14.2, 0);
    const padGeo = new THREE.BoxGeometry(1.3, 0.16, 0.85);
    for (let i = 0; i < 4; i++) {
      const angle = (i / 4) * Math.PI * 1.5 - 0.5;
      const r = 1.9;
      const pad = new THREE.Mesh(padGeo, i === 3 ? terracottaMat : marbleMat);
      pad.position.set(Math.cos(angle) * r, (1.5 - i) * 0.75, Math.sin(angle) * r);
      pad.rotation.y = -angle;
      deliveryGroup.add(pad);
    }
    funnelGroup.add(deliveryGroup);

    // ----------------------------------------------------
    // 08 (y = -18.2): VERIFIED PROOF & 30 CLIENT WINS (Orbital Proof Halo)
    // ----------------------------------------------------
    const proofGroup = new THREE.Group();
    proofGroup.position.set(0, -18.2, 0);
    const cardGeo = new THREE.BoxGeometry(0.68, 0.96, 0.07);
    const proofRadius = 2.6;
    const proofCards: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const card = new THREE.Mesh(cardGeo, i % 3 === 0 ? terracottaMat : glassCardMat);
      card.position.set(
        Math.cos(angle) * proofRadius,
        Math.sin(i * 1.2) * 0.35,
        Math.sin(angle) * proofRadius
      );
      card.rotation.y = -angle + Math.PI / 2;
      proofGroup.add(card);
      proofCards.push(card);
    }
    funnelGroup.add(proofGroup);

    // ----------------------------------------------------
    // 09 (y = -22.2): 20-MIN ORDER CALLS & CONVERSION CORE
    // ----------------------------------------------------
    const closeGroup = new THREE.Group();
    closeGroup.position.set(0, -22.2, 0);

    const closeCoreGeo = new THREE.OctahedronGeometry(1.05, 0);
    const closeCore = new THREE.Mesh(closeCoreGeo, terracottaMat);
    closeGroup.add(closeCore);

    const closeRingGeo = new THREE.TorusGeometry(2.0, 0.025, 12, 64);
    const closeRing = new THREE.Mesh(closeRingGeo, limestoneMat);
    closeRing.rotation.x = Math.PI / 2;
    closeGroup.add(closeRing);

    const clientGeo = new THREE.SphereGeometry(0.18, 16, 16);
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const client = new THREE.Mesh(clientGeo, marbleMat);
      client.position.set(Math.cos(angle) * 2.0, 0, Math.sin(angle) * 2.0);
      closeGroup.add(client);
    }
    funnelGroup.add(closeGroup);

    // ----------------------------------------------------
    // CIRCULAR LUMINOUS PARTICLE STREAM (Dual-Stream Physics)
    // ----------------------------------------------------
    const circleTexture = createCircleSpriteTexture();
    const particleCount = 280;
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
        y: -23 + Math.random() * 41,
        angle: Math.random() * Math.PI * 2,
        speed: 0.036 + Math.random() * 0.04,
        radialJitter: 0.65 + Math.random() * 0.5,
        isQualified: i % 3 !== 0,
      });
    }

    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute("color", new THREE.BufferAttribute(pColors, 3));

    const pMat = new THREE.PointsMaterial({
      size: 0.24,
      map: circleTexture || undefined,
      vertexColors: true,
      transparent: true,
      alphaTest: 0.05,
      depthWrite: false,
      opacity: 0.92,
    });
    const particleSystem = new THREE.Points(pGeo, pMat);
    funnelGroup.add(particleSystem);

    // ----------------------------------------------------
    // 10 TOPIC-DRIVEN CAMERA WAYPOINTS (Overlap-Free Split Framing)
    // ----------------------------------------------------
    const waypoints: CameraWaypoint[] = [
      {
        p: 0.0,
        pos: new THREE.Vector3(0, -2.0, 32.0),
        look: new THREE.Vector3(0, -2.5, 0),
        anchorWorld: new THREE.Vector3(0, 0.8, 0),
        tag: "",
      },
      {
        p: 1 / 9,
        pos: new THREE.Vector3(-2.1, 17.0, 10.8),
        look: new THREE.Vector3(-2.2, 16.5, 0),
        anchorWorld: new THREE.Vector3(0, 18.8, 0),
        tag: "1-HOUR FUNNEL LEAKAGE",
      },
      {
        p: 2 / 9,
        pos: new THREE.Vector3(-2.2, 12.2, 11.4),
        look: new THREE.Vector3(-2.3, 11.5, 0),
        anchorWorld: new THREE.Vector3(0, 13.6, 0),
        tag: "5 TRAFFIC COLLECTORS",
      },
      {
        p: 3 / 9,
        pos: new THREE.Vector3(-2.1, 6.8, 10.4),
        look: new THREE.Vector3(-2.2, 6.2, 0),
        anchorWorld: new THREE.Vector3(0, 9.2, 0),
        tag: "7-11-4 TRUST GYROSCOPE",
      },
      {
        p: 4 / 9,
        pos: new THREE.Vector3(-2.1, 1.4, 9.8),
        look: new THREE.Vector3(-2.2, 0.8, 0),
        anchorWorld: new THREE.Vector3(0, 3.6, 0),
        tag: "YOUTUBE PLAY-PRISM CORE",
      },
      {
        p: 5 / 9,
        pos: new THREE.Vector3(-2.0, -3.9, 9.4),
        look: new THREE.Vector3(-2.1, -4.5, 0),
        anchorWorld: new THREE.Vector3(0, -2.1, 0),
        tag: "6-PILLAR CITADEL SHIELD",
      },
      {
        p: 6 / 9,
        pos: new THREE.Vector3(-2.0, -8.8, 9.2),
        look: new THREE.Vector3(-2.1, -9.5, 0),
        anchorWorld: new THREE.Vector3(0, -7.2, 0),
        tag: "REVENUE QUALIFICATION GATE",
      },
      {
        p: 7 / 9,
        pos: new THREE.Vector3(-2.0, -13.6, 9.0),
        look: new THREE.Vector3(-2.1, -14.2, 0),
        anchorWorld: new THREE.Vector3(0, -11.9, 0),
        tag: "14-30 DAY DELIVERY TRACK",
      },
      {
        p: 8 / 9,
        pos: new THREE.Vector3(-2.1, -17.6, 9.6),
        look: new THREE.Vector3(-2.2, -18.2, 0),
        anchorWorld: new THREE.Vector3(0, -15.8, 0),
        tag: "30 VERIFIED CLIENT WINS",
      },
      {
        p: 1.0,
        pos: new THREE.Vector3(-1.9, -21.5, 8.6),
        look: new THREE.Vector3(-2.0, -22.2, 0),
        anchorWorld: new THREE.Vector3(0, -19.8, 0),
        tag: "20-MIN ORDER CALL CORE",
      },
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

      // Nearest waypoint for world-anchored 3D tag
      const nearestWp = t < 0.5 ? w0 : w1;
      return { pos, look, nearestWp };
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
    const projVec = new THREE.Vector3();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;
      currentScroll += (scrollTargetRef.current - currentScroll) * 0.08;

      // 01: Failure ring slow rotation & outward leak spheres
      failureGroup.rotation.y = elapsed * 0.1;
      leakOrbs.forEach((lo) => {
        const cycle = (elapsed * 0.6 + lo.phase) % 2.4;
        const r = 1.2 + cycle * 1.4;
        lo.mesh.position.set(
          Math.cos(lo.angle) * r,
          Math.sin(cycle * 1.5) * 0.4,
          Math.sin(lo.angle) * r
        );
      });

      // 02: Traffic Collector
      trafficGroup.rotation.y = elapsed * 0.08;
      trafficNodes.forEach((n, idx) => {
        n.rotation.y = elapsed * 0.4 + idx;
        n.rotation.x = elapsed * 0.25;
      });

      // 03: 7-11-4 Gyroscope & 11 Satellites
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

      // 04: YouTube Play-Prism Core
      youtubeGroup.rotation.y = -elapsed * 0.05;
      playPrism.rotation.y = elapsed * 0.45;
      shellWire.rotation.y = elapsed * 0.15;
      shellWire.rotation.x = Math.sin(elapsed * 0.3) * 0.1;
      ripples.forEach((rp, idx) => {
        const scale = 1 + ((elapsed * 0.35 + idx * 0.33) % 1) * 0.4;
        rp.scale.set(scale, scale, 1);
      });
      coreLight.intensity = 2.8 + Math.sin(elapsed * 1.5) * 0.4;

      // 05: 6 Fortress Pillars
      fortressGroup.rotation.y = elapsed * 0.09;
      fortressCore.rotation.y = -elapsed * 0.3;

      // 07: Delivery Conveyor
      deliveryGroup.rotation.y = elapsed * 0.12;

      // 08: Proof Halo
      proofGroup.rotation.y = -elapsed * 0.1;

      // 09: Conversion Close Core
      closeCore.rotation.y = elapsed * 0.35;
      closeGroup.rotation.y = elapsed * 0.22;

      // Update Dual-Stream Circular Particles
      const posArr = pGeo.attributes.position.array as Float32Array;
      const colArr = pGeo.attributes.color.array as Float32Array;
      const tempColor = new THREE.Color();

      for (let i = 0; i < particleCount; i++) {
        const lp = leadParticles[i];
        lp.y -= lp.speed;
        lp.angle += 0.015;

        if (lp.y < -23) {
          lp.y = 18;
        }

        const normH = Math.max(0, Math.min(1, (lp.y + 23) / 41));
        let funnelRadius = (0.45 + Math.pow(normH, 1.35) * 3.8) * lp.radialJitter;

        // Unqualified cold particles deflect outward at the Qualification Gate (y < -8.8)
        if (!lp.isQualified && lp.y < -8.8) {
          const deflect = (-8.8 - lp.y) * 0.7;
          funnelRadius += deflect;
        }

        posArr[i * 3] = Math.cos(lp.angle) * funnelRadius;
        posArr[i * 3 + 1] = lp.y;
        posArr[i * 3 + 2] = Math.sin(lp.angle) * funnelRadius;

        const trustProgress = lp.isQualified
          ? Math.max(0, Math.min(1, (1 - normH) * 1.4))
          : 0.05;
        tempColor.lerpColors(coldColor, warmColor, trustProgress);
        colArr[i * 3] = tempColor.r;
        colArr[i * 3 + 1] = tempColor.g;
        colArr[i * 3 + 2] = tempColor.b;
      }
      pGeo.attributes.position.needsUpdate = true;
      pGeo.attributes.color.needsUpdate = true;

      // Camera Waypoint Framing
      const { pos, look, nearestWp } = sampleWaypoints(currentScroll);
      const isMobile = window.innerWidth < 1024;
      const xOffset = isMobile ? -look.x : 0;

      camera.position.set(
        pos.x + xOffset + mouseX * 0.65,
        pos.y - mouseY * 0.45,
        isMobile && currentScroll > 0.05 ? pos.z + 2.6 : pos.z
      );
      camera.lookAt(look.x + xOffset, look.y, look.z);

      renderer.render(scene, camera);

      // Update world-anchored floating 3D label (0 React re-renders!)
      if (tagRef.current && tagTextRef.current) {
        if (!nearestWp.tag || isMobile) {
          tagRef.current.style.opacity = "0";
        } else {
          projVec.copy(nearestWp.anchorWorld).project(camera);
          const sx = (projVec.x * 0.5 + 0.5) * window.innerWidth;
          const sy = (-projVec.y * 0.5 + 0.5) * window.innerHeight;
          tagTextRef.current.textContent = nearestWp.tag;
          tagRef.current.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%)`;
          tagRef.current.style.opacity = "1";
        }
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      if (circleTexture) circleTexture.dispose();
      brokenArcGeo.dispose();
      leakGeo.dispose();
      nodeGeo.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      satGeo.dispose();
      playPrismGeo.dispose();
      shellGeo.dispose();
      shellWireGeo.dispose();
      rippleGeo.dispose();
      pillarGeo.dispose();
      shieldGeo.dispose();
      fortressCoreGeo.dispose();
      gate1Geo.dispose();
      gate2Geo.dispose();
      padGeo.dispose();
      cardGeo.dispose();
      closeCoreGeo.dispose();
      closeRingGeo.dispose();
      clientGeo.dispose();
      pGeo.dispose();
      pMat.dispose();
      marbleMat.dispose();
      limestoneMat.dispose();
      terracottaMat.dispose();
      slateMat.dispose();
      glassCardMat.dispose();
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

      {/* World-Anchored 3D Asset Annotation Pill */}
      <div
        ref={tagRef}
        style={{ opacity: 0 }}
        className="hidden lg:inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#e6e3dd] shadow-sm pointer-events-none fixed top-0 left-0 z-10 transition-opacity duration-300"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-[#d95f2d]" />
        <span
          ref={tagTextRef}
          className="font-mono-apex text-[10px] uppercase tracking-[0.22em] text-[#111015] font-medium whitespace-nowrap"
        />
      </div>
    </div>
  );
}
