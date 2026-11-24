"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { RoundedBox, Float } from "@react-three/drei";
import * as THREE from "three";

function createFallbackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 800;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 600, 800);
  grad.addColorStop(0, "#0f172a");
  grad.addColorStop(1, "#020617");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 800);

  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(300, 310, 95, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 36px Arial";
  ctx.textAlign = "center";
  ctx.fillText("BILLY SHULTAN", 300, 490);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLanyardStrapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  // Warna dasar tali lanyard navy gelap
  ctx.fillStyle = "#0b1630";
  ctx.fillRect(0, 0, 256, 1024);

  // Garis tepi cyan & oranye khas identitas
  ctx.fillStyle = "#38bdf8";
  ctx.fillRect(14, 0, 12, 1024);
  ctx.fillStyle = "#f97316";
  ctx.fillRect(230, 0, 12, 1024);

  // Tekstur anyaman halus
  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  for (let y = 0; y < 1024; y += 12) {
    ctx.fillRect(26, y, 204, 4);
  }

  // Tulisan vertikal di sepanjang tali lanyard
  ctx.save();
  ctx.translate(128, 512);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 28px monospace";
  ctx.textAlign = "center";
  ctx.fillText("BILLY SHULTAN  •  EE & IOT", 0, 10);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2);
  return tex;
}

function createCardBackTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 600;
  canvas.height = 800;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 600, 800);
  grad.addColorStop(0, "#081126");
  grad.addColorStop(1, "#030712");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 600, 800);

  // Garis aksen
  ctx.strokeStyle = "rgba(56, 189, 248, 0.35)";
  ctx.lineWidth = 4;
  ctx.strokeRect(36, 36, 528, 728);

  // Inisial BS
  ctx.fillStyle = "#f97316";
  ctx.font = "900 96px Arial";
  ctx.textAlign = "center";
  ctx.fillText("BS", 300, 320);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px Arial";
  ctx.fillText("BILLY SHULTAN AL HADIY", 300, 405);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "bold 22px monospace";
  ctx.fillText("ELECTRICAL & IOT ENGINEER", 300, 450);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "20px monospace";
  ctx.fillText("BNSP LEVEL 6 CERTIFIED", 300, 510);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function useSoloPhotoTexture(verticalFocus = 0.1, roundedClip = false) {
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    let isMounted = true;
    setTexture(createFallbackTexture());

    const candidates = ["/billy.jpg", "/billy.png", "/foto1.jpg", "/foto2.jpg"];

    const tryLoad = (index: number) => {
      if (index >= candidates.length) return;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (!isMounted) return;
        const canvas = document.createElement("canvas");
        canvas.width = 600;
        canvas.height = 800;
        const ctx = canvas.getContext("2d")!;

        if (roundedClip) {
          ctx.beginPath();
          ctx.roundRect(0, 0, canvas.width, canvas.height, 48);
          ctx.clip();
        }

        const targetRatio = canvas.width / canvas.height;
        const imgRatio = img.width / img.height;
        let sx = 0,
          sy = 0,
          sw = img.width,
          sh = img.height;

        if (imgRatio > targetRatio) {
          sw = img.height * targetRatio;
          sx = (img.width - sw) / 2;
        } else {
          sh = img.width / targetRatio;
          sy = (img.height - sh) * verticalFocus;
        }

        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);

        const vignette = ctx.createLinearGradient(0, 580, 0, 800);
        vignette.addColorStop(0, "rgba(2, 6, 23, 0)");
        vignette.addColorStop(1, "rgba(2, 6, 23, 0.5)");
        ctx.fillStyle = vignette;
        ctx.fillRect(0, 580, 600, 220);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        tex.needsUpdate = true;
        setTexture(tex);
      };
      img.onerror = () => tryLoad(index + 1);
      img.src = candidates[index];
    };

    tryLoad(0);

    return () => {
      isMounted = false;
    };
  }, [verticalFocus, roundedClip]);

  return texture;
}

/* Mode Tanpa Bingkai (Khusus Splash Screen) */
function FramelessFloatingCard({ scale = 1 }: { scale?: number }) {
  const cardRef = useRef<THREE.Group>(null);
  const photoTexture = useSoloPhotoTexture(0.1, true);

  useFrame((state) => {
    if (!cardRef.current) return;
    cardRef.current.rotation.y = THREE.MathUtils.lerp(
      cardRef.current.rotation.y,
      state.pointer.x * 0.35,
      0.08
    );
    cardRef.current.rotation.x = THREE.MathUtils.lerp(
      cardRef.current.rotation.x,
      -state.pointer.y * 0.22,
      0.08
    );
  });

  return (
    <Float speed={2.3} rotationIntensity={0.14} floatIntensity={0.4}>
      <group ref={cardRef} scale={scale}>
        {photoTexture && (
          <mesh>
            <planeGeometry args={[1.95, 2.6]} />
            <meshStandardMaterial
              map={photoTexture}
              transparent
              roughness={0.25}
              metalness={0.05}
            />
          </mesh>
        )}
      </group>
    </Float>
  );
}

/* Mode ID Card Lanyard Menggantung & Bisa Ditarik (Hero Section) */
function HangingLanyardCard({ scale = 1 }: { scale?: number }) {
  const cardRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const { viewport, camera } = useThree();

  const photoTexture = useSoloPhotoTexture(0.1, false);
  const strapTexture = useMemo(() => createLanyardStrapTexture(), []);
  const backTexture = useMemo(() => createCardBackTexture(), []);

  // State fisika pegas & posisi kartu
  const restPos = useMemo(() => new THREE.Vector3(0, -0.38, 0), []);
  const anchorPos = useMemo(() => new THREE.Vector3(0, 2.45, -0.04), []);
  const pos = useRef(new THREE.Vector3(0, -0.38, 0));
  const vel = useRef(new THREE.Vector3(0, 0, 0));
  const dragTarget = useRef(new THREE.Vector3(0, -0.38, 0));
  const dragOffset = useRef(new THREE.Vector2(0, 0));

  // Geometri pita tali lanyard dinamis (24 segmen)
  const segments = 24;
  const strapGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertexCount = (segments + 1) * 2;
    const positions = new Float32Array(vertexCount * 3);
    const uvs = new Float32Array(vertexCount * 2);
    const indices: number[] = [];

    for (let i = 0; i <= segments; i++) {
      const v = i / segments;
      uvs[i * 4 + 0] = 0;
      uvs[i * 4 + 1] = v;
      uvs[i * 4 + 2] = 1;
      uvs[i * 4 + 3] = v;

      if (i < segments) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }, []);

  // Lepas tarikan jika pointer dilepas di mana saja di window
  useEffect(() => {
    const handleWindowUp = () => {
      if (isDragging) {
        setIsDragging(false);
        document.body.style.cursor = hovered ? "grab" : "default";
      }
    };
    window.addEventListener("pointerup", handleWindowUp);
    return () => window.removeEventListener("pointerup", handleWindowUp);
  }, [isDragging, hovered]);

  // Helper konversi pointer layar ke koordinat dunia 3D pada z = 0
  const pointerToWorld = (px: number, py: number) => {
    const persp = camera as THREE.PerspectiveCamera;
    const dist = persp.position.z;
    const halfH = dist * Math.tan(THREE.MathUtils.degToRad(persp.fov / 2));
    const halfW = halfH * viewport.aspect;
    return new THREE.Vector2(
      px * halfW,
      persp.position.y + py * halfH
    );
  };

  useFrame((state, delta) => {
    if (!cardRef.current) return;
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    if (isDragging) {
      const worldPt = pointerToWorld(state.pointer.x, state.pointer.y);
      const targetX = THREE.MathUtils.clamp(worldPt.x - dragOffset.current.x, -2.1, 2.1);
      const targetY = THREE.MathUtils.clamp(worldPt.y - dragOffset.current.y, -1.45, 1.35);

      dragTarget.current.set(targetX, targetY, 0.25);

      const prevX = pos.current.x;
      const prevY = pos.current.y;

      pos.current.x = THREE.MathUtils.lerp(pos.current.x, dragTarget.current.x, 0.28);
      pos.current.y = THREE.MathUtils.lerp(pos.current.y, dragTarget.current.y, 0.28);
      pos.current.z = THREE.MathUtils.lerp(pos.current.z, 0.25, 0.2);

      // Simpan kecepatan tarikan untuk momentum saat dilepas
      vel.current.set(
        (pos.current.x - prevX) / Math.max(dt, 0.008),
        (pos.current.y - prevY) / Math.max(dt, 0.008),
        0
      );
    } else {
      // Gerakan ayunan angin lembut saat diam
      const idleSwayX = Math.sin(elapsed * 1.15) * 0.045;
      const idleSwayY = Math.cos(elapsed * 0.9) * 0.025;

      const targetX = restPos.x + idleSwayX;
      const targetY = restPos.y + idleSwayY;

      // Hukum Hooke Pegas + Redaman (Spring-Damper)
      const stiffness = 82;
      const damping = 6.8;

      const ax = (targetX - pos.current.x) * stiffness - vel.current.x * damping;
      const ay = (targetY - pos.current.y) * stiffness - vel.current.y * damping;

      vel.current.x += ax * dt;
      vel.current.y += ay * dt;

      pos.current.x += vel.current.x * dt;
      pos.current.y += vel.current.y * dt;
      pos.current.z = THREE.MathUtils.lerp(pos.current.z, hovered ? 0.14 : 0, 0.12);
    }

    cardRef.current.position.copy(pos.current);

    // Hitung kemiringan alami kartu mengikuti sudut tali & kecepatan ayunan
    const dx = anchorPos.x - pos.current.x;
    const dy = Math.max(anchorPos.y - (pos.current.y + 1.15 * scale), 0.35);
    const pendulumAngleZ = -Math.atan2(dx, dy) * 0.85 - vel.current.x * 0.025;

    const hoverTiltY = !isDragging && hovered ? state.pointer.x * 0.25 : 0;
    const targetRotY = pos.current.x * 0.32 + vel.current.x * 0.035 + hoverTiltY;
    const targetRotX = -(pos.current.y - restPos.y) * 0.14 - vel.current.y * 0.02;

    cardRef.current.rotation.z = THREE.MathUtils.lerp(
      cardRef.current.rotation.z,
      pendulumAngleZ,
      0.16
    );
    cardRef.current.rotation.y = THREE.MathUtils.lerp(
      cardRef.current.rotation.y,
      targetRotY,
      0.14
    );
    cardRef.current.rotation.x = THREE.MathUtils.lerp(
      cardRef.current.rotation.x,
      targetRotX,
      0.14
    );

    // Update posisi titik ujung atas klip kartu dalam ruang 3D
    const clipWorldPos = new THREE.Vector3(0, 1.24 * scale, 0)
      .applyEuler(cardRef.current.rotation)
      .add(cardRef.current.position);

    // Kurva tali lanyard dari titik gantung atas ke klip kartu
    const dist = anchorPos.distanceTo(clipWorldPos);
    const slack = Math.max(0, 1.55 - dist) * 0.28;
    const midPoint = anchorPos.clone().lerp(clipWorldPos, 0.5);
    midPoint.z += 0.06 + slack;

    const curve = new THREE.CatmullRomCurve3([anchorPos, midPoint, clipWorldPos]);
    const posAttr = strapGeometry.getAttribute("position") as THREE.BufferAttribute;
    const strapHalfWidth = 0.115;

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const pt = curve.getPoint(t);
      const tangent = curve.getTangent(t).normalize();

      // Tali ikut terpelintir halus mengikuti rotasi Y kartu di bagian bawah
      const twistAngle = cardRef.current.rotation.y * t * 0.85;
      const normal = new THREE.Vector3(Math.sin(twistAngle), 0, Math.cos(twistAngle)).normalize();
      const sideVec = new THREE.Vector3().crossVectors(normal, tangent).normalize().multiplyScalar(strapHalfWidth);

      const leftPt = pt.clone().sub(sideVec);
      const rightPt = pt.clone().add(sideVec);

      posAttr.setXYZ(i * 2, leftPt.x, leftPt.y, leftPt.z);
      posAttr.setXYZ(i * 2 + 1, rightPt.x, rightPt.y, rightPt.z);
    }

    posAttr.needsUpdate = true;
    strapGeometry.computeVertexNormals();
  });

  return (
    <group>
      {/* Tali Lanyard 3D */}
      <mesh geometry={strapGeometry}>
        <meshStandardMaterial
          map={strapTexture}
          roughness={0.65}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Kartu ID Card Utama */}
      <group
        ref={cardRef}
        scale={scale}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          if (!isDragging) document.body.style.cursor = "grab";
        }}
        onPointerOut={() => {
          setHovered(false);
          if (!isDragging) document.body.style.cursor = "default";
        }}
        onPointerDown={(e) => {
          e.stopPropagation();
          setIsDragging(true);
          document.body.style.cursor = "grabbing";
          const worldPt = pointerToWorld(e.pointer.x, e.pointer.y);
          dragOffset.current.set(
            worldPt.x - pos.current.x,
            worldPt.y - pos.current.y
          );
        }}
      >
        {/* Bodi Kartu Metalik */}
        <RoundedBox args={[1.68, 2.26, 0.14]} radius={0.13} smoothness={4}>
          <meshStandardMaterial color="#0b132b" metalness={0.85} roughness={0.22} />
        </RoundedBox>

        {/* Bingkai Neon Biru / Oranye */}
        <RoundedBox args={[1.75, 2.33, 0.06]} radius={0.14} smoothness={4} position={[0, 0, -0.015]}>
          <meshStandardMaterial
            color={isDragging || hovered ? "#f97316" : "#38bdf8"}
            emissive={isDragging || hovered ? "#f97316" : "#38bdf8"}
            emissiveIntensity={isDragging ? 1.2 : hovered ? 0.95 : 0.6}
            roughness={0.2}
          />
        </RoundedBox>

        {/* Foto Depan */}
        {photoTexture && (
          <mesh position={[0, 0, 0.075]}>
            <planeGeometry args={[1.52, 2.1]} />
            <meshStandardMaterial map={photoTexture} roughness={0.25} metalness={0.05} />
          </mesh>
        )}

        {/* Sisi Belakang Kartu (Terlihat saat berputar) */}
        <mesh position={[0, 0, -0.075]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[1.52, 2.1]} />
          <meshStandardMaterial map={backTexture} roughness={0.3} metalness={0.15} />
        </mesh>

        {/* Lapisan Kaca Mengilap Depan */}
        <mesh position={[0, 0, 0.085]}>
          <planeGeometry args={[1.54, 2.12]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transparent
            opacity={0.12}
            roughness={0.06}
            metalness={0.1}
            clearcoat={1}
            clearcoatRoughness={0.04}
          />
        </mesh>

        {/* Penjepit Logam Atas Kartu */}
        <RoundedBox args={[0.48, 0.12, 0.2]} radius={0.03} position={[0, 1.13, 0.01]}>
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.18} />
        </RoundedBox>
        <mesh position={[0, 1.13, 0.115]}>
          <boxGeometry args={[0.26, 0.032, 0.02]} />
          <meshBasicMaterial color="#f97316" />
        </mesh>

        {/* Ring / Pengait Carabiner Penghubung ke Tali */}
        <mesh position={[0, 1.24, 0]}>
          <torusGeometry args={[0.075, 0.022, 12, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.15} />
        </mesh>
      </group>
    </group>
  );
}

export default function SoloPhoto3D({
  className = "w-full h-[460px]",
  scale = 1,
  showFrame = true,
}: {
  className?: string;
  scale?: number;
  showFrame?: boolean;
}) {
  return (
    <div className={`${className} select-none touch-none`}>
      <Canvas camera={{ position: [0, 0.22, showFrame ? 4.85 : 3.9], fov: 42 }}>
        <ambientLight intensity={1.3} />
        <directionalLight position={[4, 6, 6]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-5, 3, 4]} intensity={1.4} color="#38bdf8" />
        <directionalLight position={[5, -3, 4]} intensity={1.4} color="#f97316" />
        {showFrame ? (
          <HangingLanyardCard scale={scale} />
        ) : (
          <FramelessFloatingCard scale={scale} />
        )}
      </Canvas>
    </div>
  );
}