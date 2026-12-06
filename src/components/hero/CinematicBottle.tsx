"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Float, RoundedBox } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function BottleModel() {
  const bottle = useRef<THREE.Group>(null);
  const pointer = useRef(new THREE.Vector2());

  const labelTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 320;
    const ctx = canvas.getContext("2d");
    if (!ctx) return new THREE.CanvasTexture(canvas);
    ctx.fillStyle = "#100d0b";
    ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = "#c8a47d";
    ctx.lineWidth = 2;
    ctx.strokeRect(22, 22, 468, 276);
    ctx.font = "italic 154px Georgia, serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = "#d4b28d";
    ctx.fillText("RT", 256, 137);
    ctx.fillStyle = "#e8dfd2";
    ctx.font = "500 25px Arial, sans-serif";
    ctx.letterSpacing = "9px";
    ctx.fillText("PERFUMES", 256, 244);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    return texture;
  }, []);

  const glass = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#d5c0a7",
    metalness: 0.12,
    roughness: 0.1,
    transmission: 0.36,
    thickness: 1.25,
    ior: 1.48,
    clearcoat: 1,
    clearcoatRoughness: 0.045,
    transparent: true,
    opacity: 0.95,
  }), []);

  const gold = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#b58b65",
    metalness: 0.92,
    roughness: 0.18,
    clearcoat: 0.8,
  }), []);

  const labelMaterial = useMemo(() => new THREE.MeshStandardMaterial({
    map: labelTexture,
    metalness: 0.18,
    roughness: 0.38,
  }), [labelTexture]);

  useFrame((state, delta) => {
    if (!bottle.current) return;
    const targetY = state.pointer.x * 0.28;
    const targetX = -state.pointer.y * 0.12;
    bottle.current.rotation.y = THREE.MathUtils.damp(bottle.current.rotation.y, targetY, 3, delta);
    bottle.current.rotation.x = THREE.MathUtils.damp(bottle.current.rotation.x, targetX, 3, delta);
    pointer.current.copy(state.pointer);
  });

  return (
    <Float speed={1} rotationIntensity={0.035} floatIntensity={0.12}>
      <group ref={bottle} position={[0, -0.08, 0]} scale={1.02}>
        {/* Thick, softly bevelled glass body */}
        <RoundedBox args={[1.58, 2.12, 0.72]} radius={0.17} smoothness={8} material={glass} castShadow receiveShadow position={[0, -0.2, 0]} />
        {/* Shoulder and neck */}
        <mesh position={[0, 0.91, 0]} material={glass} castShadow>
          <cylinderGeometry args={[0.35, 0.68, 0.42, 8, 1]} />
        </mesh>
        <mesh position={[0, 1.2, 0]} material={glass}>
          <cylinderGeometry args={[0.31, 0.31, 0.24, 32]} />
        </mesh>
        {/* Heavy base and gold collar */}
        <mesh position={[0, -1.25, 0]} material={gold}>
          <boxGeometry args={[1.48, 0.1, 0.66]} />
        </mesh>
        <mesh position={[0, 1.38, 0]} material={gold}>
          <cylinderGeometry args={[0.38, 0.38, 0.15, 40]} />
        </mesh>
        {/* Sculptural metallic cap */}
        <mesh position={[0, 1.77, 0]} material={gold} castShadow>
          <cylinderGeometry args={[0.42, 0.46, 0.62, 48, 1]} />
        </mesh>
        <mesh position={[0, 2.1, 0]} material={gold}>
          <cylinderGeometry args={[0.37, 0.42, 0.07, 48]} />
        </mesh>
        {/* Printed RT monogram label */}
        <mesh position={[0, -0.2, 0.365]} material={labelMaterial}>
          <planeGeometry args={[1.14, 0.72]} />
        </mesh>
        {/* Fine metallic label pinstripes */}
        <mesh position={[0, 0.19, 0.37]}>
          <planeGeometry args={[1.02, 0.008]} />
          <meshBasicMaterial color="#c8a47d" />
        </mesh>
        <mesh position={[0, -0.59, 0.37]}>
          <planeGeometry args={[1.02, 0.008]} />
          <meshBasicMaterial color="#c8a47d" />
        </mesh>
      </group>
    </Float>
  );
}

export default function CinematicBottle() {
  return (
    <div className="cinematic-bottle" aria-label="Interactive three-dimensional RT Perfumes bottle">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0.12, 5.8], fov: 34 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.setClearColor("#080706", 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.12;
        }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[-4, 5, 4]} intensity={3.1} color="#fff0dd" />
        <pointLight position={[3, 1, 2]} intensity={30} distance={8} color="#c89b72" />
        <pointLight position={[-3, -1, -2]} intensity={21} distance={7} color="#8c5b42" />
        <spotLight position={[0, 5, 1]} intensity={52} angle={0.42} penumbra={0.8} color="#f5dfc4" />
        <BottleModel />
        <ContactShadows position={[0, -1.4, 0]} opacity={0.36} scale={5} blur={2.8} far={3} />
      </Canvas>
    </div>
  );
}
