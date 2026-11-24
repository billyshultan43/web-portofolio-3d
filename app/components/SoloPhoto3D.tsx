"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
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
        vignette.addColorStop(1, "rgba(2, 6, 23, 0.48)");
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

function SoloCardMesh({
  scale = 1,
  showFrame = true,
}: {
  scale?: number;
  showFrame?: boolean;
}) {
  const cardRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const photoTexture = useSoloPhotoTexture(0.1, !showFrame);

  useFrame((state) => {
    if (!cardRef.current) return;

    const targetRotY = state.pointer.x * 0.42;
    const targetRotX = -state.pointer.y * 0.28;
    const targetZ = hovered ? 0.38 : 0;
    const targetScale = hovered ? scale * 1.05 : scale;

    cardRef.current.rotation.y = THREE.MathUtils.lerp(cardRef.current.rotation.y, targetRotY, 0.09);
    cardRef.current.rotation.x = THREE.MathUtils.lerp(cardRef.current.rotation.x, targetRotX, 0.09);
    cardRef.current.position.z = THREE.MathUtils.lerp(cardRef.current.position.z, targetZ, 0.1);
    cardRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
  });

  return (
    <Float speed={2.3} rotationIntensity={0.16} floatIntensity={0.45}>
      <group
        ref={cardRef}
        scale={scale}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "default";
        }}
      >
        {showFrame ? (
          <>
            {/* Bodi Metalik Tebal */}
            <RoundedBox args={[1.82, 2.42, 0.18]} radius={0.14} smoothness={4}>
              <meshStandardMaterial color="#0b132b" metalness={0.85} roughness={0.22} />
            </RoundedBox>

            {/* Bingkai Neon Biru-Oranye */}
            <RoundedBox args={[1.89, 2.49, 0.07]} radius={0.15} smoothness={4} position={[0, 0, -0.02]}>
              <meshStandardMaterial
                color={hovered ? "#f97316" : "#38bdf8"}
                emissive={hovered ? "#f97316" : "#38bdf8"}
                emissiveIntensity={hovered ? 1.05 : 0.65}
                roughness={0.2}
              />
            </RoundedBox>

            {/* Foto Utama */}
            {photoTexture && (
              <mesh position={[0, 0, 0.095]}>
                <planeGeometry args={[1.64, 2.24]} />
                <meshStandardMaterial map={photoTexture} roughness={0.25} metalness={0.05} />
              </mesh>
            )}

            {/* Lapisan Kaca Mengilap */}
            <mesh position={[0, 0, 0.105]}>
              <planeGeometry args={[1.66, 2.26]} />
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

            {/* Klip Atas */}
            <RoundedBox args={[0.52, 0.12, 0.24]} radius={0.03} position={[0, 1.21, 0.02]}>
              <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.18} />
            </RoundedBox>
            <mesh position={[0, 1.21, 0.145]}>
              <boxGeometry args={[0.28, 0.035, 0.02]} />
              <meshBasicMaterial color="#f97316" />
            </mesh>
          </>
        ) : (
          <>
            {/* Mode Tanpa Bingkai (Splash Screen) */}
            {photoTexture && (
              <mesh position={[0, 0, 0]}>
                <planeGeometry args={[1.95, 2.6]} />
                <meshStandardMaterial
                  map={photoTexture}
                  transparent
                  roughness={0.25}
                  metalness={0.05}
                />
              </mesh>
            )}
          </>
        )}
      </group>
    </Float>
  );
}

export default function SoloPhoto3D({
  className = "w-full h-[440px]",
  scale = 1,
  showFrame = true,
}: {
  className?: string;
  scale?: number;
  showFrame?: boolean;
}) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0, showFrame ? 4.3 : 3.9], fov: 42 }}>
        <ambientLight intensity={1.25} />
        <directionalLight position={[4, 6, 6]} intensity={2.2} color="#ffffff" />
        <directionalLight position={[-5, 3, 4]} intensity={1.4} color="#38bdf8" />
        <directionalLight position={[5, -3, 4]} intensity={1.4} color="#f97316" />
        <SoloCardMesh scale={scale} showFrame={showFrame} />
      </Canvas>
    </div>
  );
}