"use client";

import * as THREE from "three";
import {
  Canvas,
  useFrame,
  useThree,
} from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";

/**
 * RT Perfumes 3D hero bottle.
 *
 * Modelled glass bottle with transmission/refraction, rose-gold cap and an
 * RT label. Floats, slowly rotates, and responds to pointer movement.
 * Falls back to a 2D illustration when WebGL is unavailable.
 */

interface BottleSceneProps {
  onReady?: () => void;
  scrollProgress?: number; // 0..1 scroll within hero
}

function createLabelTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#080706";
  ctx.fillRect(0, 0, 512, 256);
  // Fine champagne divider lines
  ctx.strokeStyle = "#D7BEA2";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(40, 90);
  ctx.lineTo(472, 90);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(40, 166);
  ctx.lineTo(472, 166);
  ctx.stroke();
  // RT monogram
  ctx.fillStyle = "#B98C73";
  ctx.font = "bold 110px 'Cormorant Garamond', serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("RT", 256, 128);
  // wordmark
  ctx.fillStyle = "#D7BEA2";
  ctx.font = "18px 'DM Sans', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("RT PERFUMES", 256, 200);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function Bottle() {
  const { size, viewport } = useThree();
  const pointer = useRef(new THREE.Vector2(0, 0));
  const targetPointer = useRef(new THREE.Vector2(0, 0));
  const groupRef = useRef<THREE.Group>(null!);
  const bodyRef = useRef<THREE.Mesh>(null!);
  const capRef = useRef<THREE.Mesh>(null!);
  const labelTexRef = useRef(createLabelTexture());
  const clockRef = useRef(0);

  const [ready, setReady] = useState(false);

  // Pointer reaction
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetPointer.current.set(x * 0.15, y * 0.15);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    clockRef.current += delta;

    // Ease pointer
    pointer.current.lerp(targetPointer.current, 0.08);

    // Float (subtle vertical bob)
    const floatY = Math.sin(clockRef.current * 0.7) * 0.04;

    // Slow auto rotation
    const autoRotY = clockRef.current * 0.06;

    groupRef.current.rotation.y = autoRotY + pointer.current.x * 0.5;
    groupRef.current.rotation.x = pointer.current.y * 0.4;
    groupRef.current.position.y = floatY;
    groupRef.current.position.x = pointer.current.x * 0.03;

    if (bodyRef.current) {
      // Subtle glass shimmer via material tweak not needed each frame
    }

    // Respond to scroll via shader-ish uniform would be ideal; handled by parent opacity
  });

  useEffect(() => {
    setReady(true);
  }, []);

  // Bottle profile for lathe (radius, height)
  const points = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    let r = 0;
    let y = t * 2.5;
    if (t < 0.16) {
      // base
      r = 0.9 + Math.sin((t / 0.16) * Math.PI) * 0.15;
      y = t * 0.45;
    } else if (t < 0.42) {
      // body curve
      const s = (t - 0.16) / 0.26;
      r = 1.0 + Math.sin(s * Math.PI) * 0.18;
      y = 0.45 + s * 0.75;
    } else if (t < 0.62) {
      // shoulder taper
      const s = (t - 0.42) / 0.2;
      r = 1.13 - s * 0.55;
      y = 1.2 + s * 0.7;
    } else if (t < 0.78) {
      // neck
      r = 0.58 - (t - 0.62) / 0.16 * 0.08;
      y = 1.9 + (t - 0.62) / 0.16 * 0.35;
    } else {
      // cap
      const s = (t - 0.78) / 0.22;
      r = 0.5 + s * 0.18;
      y = 2.25 + s * 0.3;
    }
    points.push(new THREE.Vector2(r, y));
  }

  const latheGeo = new THREE.LatheGeometry(points, 32);
  // Flip normals inward for transmission thickness to render well
  latheGeo.scale(1, 1, 1);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.92,
    thickness: 0.9,
    roughness: 0.025,
    metalness: 0.0,
    ior: 1.5,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    transparent: false,
    side: THREE.DoubleSide,
  });

  const capMat = new THREE.MeshPhysicalMaterial({
    color: 0xb98c73,
    metalness: 0.9,
    roughness: 0.18,
    clearcoat: 0.6,
    clearcoatRoughness: 0.1,
  });

  const labelMat = new THREE.MeshStandardMaterial({
    map: labelTexRef.current,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
  });

  const capHeight = 0.55;
  const capGeo = new THREE.CylinderGeometry(0.52, 0.62, capHeight, 24);
  const capTipGeo = new THREE.CylinderGeometry(0.44, 0.54, 0.18, 24);

  return (
    <group ref={groupRef} dispose={null}>
      <primitive object={latheGeo} material={glassMat} ref={bodyRef} />
      <mesh
        ref={capRef}
        position={[0, 2.52, 0]}
        rotation={[Math.PI, 0, 0]}
        material={capMat}
      >
        <cylinderGeometry args={[0.52, 0.62, capHeight, 24]} />
      </mesh>
      <mesh
        position={[0, 2.78, 0]}
        rotation={[Math.PI, 0, 0]}
        material={capMat}
      >
        <cylinderGeometry args={[0.44, 0.54, 0.18, 24]} />
      </mesh>
      {/* Label wrapped on front face */}
      <mesh
        position={[0, 1.18, 1.005]}
        rotation={[0, 0, 0]}
        material={labelMat}
      >
        <planeGeometry args={[1.75, 1.0]} />
      </mesh>
    </group>
  );
}

export function BottleScene({ onReady }: BottleSceneProps) {
  const [webgl, setWebgl] = useState<boolean | null>(null);

  useEffect(() => {
    // Detect WebGL support
    const c = document.createElement("canvas");
    const gl =
      c.getContext("webgl") || c.getContext("experimental-webgl");
    const supported = !!gl;
    setWebgl(supported);
    if (supported && onReady) onReady();
  }, [onReady]);

  if (webgl === false) {
    // Fallback: elegant 2D bottle silhouette
    return (
      <div className="w-full h-full flex items-center justify-center bg-obsidian/80">
        <svg
          width={260}
          height={360}
          viewBox="0 0 64 88"
          className="text-champagne/20 animate-[float_4s_ease-in-out-infinite]"
        >
          <path
            d="M20 16c3 0 8 0 10 4l4 4 4 12c0 12 0 20-8 24-4 2-8 2-12 2s-8 0-12-2c-8-4-8-24-8-24l4-12 4-4c4-4 9-4 12-4Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 16c2 0 6 0 8 2l2 2 2 8c0 6 0 10-4 12s-6 2-8 2-6 0-8-2c-4-2-4-10-4-10l2-8 2-2c2-2 4-2 6-2Z"
            fill="none"
            stroke="#D7BEA2"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.5"
          />
          <path
            d="M26 40c3 0 6 0 8-2s4-2 4-4 0-4-2-4-4 0-6 2c-2 2-4 4-4 4s0 4 2 4 4 2 6 2Z"
            fill="none"
            stroke="#B98C73"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.8"
          />
        </svg>
      </div>
    );
  }

  if (webgl === null) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-obsidian">
        <div className="text-champagne/30 text-xs font-body uppercase tracking-widest">Initializing studio…</div>
      </div>
    );
  }

  return (
    <div
      className="w-full h-full bg-obsidian"
      style={{ touchAction: "none" }}
    >
      <Canvas
        shadows
        camera={{ position: [0, 0, 4.6], fov: 40 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          preserveDrawingBuffer: false,
        }}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
      >
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate={false}
          enableDamping={false}
        />
        <ambientLight intensity={0.35} color="#ffffff" />
        <directionalLight
          position={[-2, 4, 3]}
          intensity={1.6}
          color="#ffffff"
          castShadow
        />
        <directionalLight
          position={[2, 1, -2]}
          intensity={0.7}
          color="#b98c73"
        />
        <spotLight
          position={[0, 6, 2]}
          intensity={4}
          color="#d7bea2"
          penumbra={0.6}
          decay={1.5}
          distance={12}
          angle={0.45}
        />
        <hemisphereLight
          position={[0, 1, 0]}
          intensity={0.25}
          color="#14100e"
          groundColor="#080706"
        />
        <Bottle />
        <fog attach="fog" args={["#080706", 4, 14]} />
      </Canvas>
    </div>
  );
}
