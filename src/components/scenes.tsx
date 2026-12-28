"use client";
import { useMemo, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Edges, Environment, Lightformer, Icosahedron, TorusKnot, Torus, RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { SceneCanvas } from "./ui";
import { useApp, useCssColors } from "@/lib/store";

let _dot: THREE.Texture | null = null;
function dotTex() {
  if (_dot || typeof document === "undefined") return _dot;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)");
  gr.addColorStop(0.45, "rgba(255,255,255,.9)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  _dot = new THREE.CanvasTexture(c);
  return _dot;
}

function Rig({ children, k = 0.35, speed = 0 }: { children: ReactNode; k?: number; speed?: number }) {
  const g = useRef<THREE.Group>(null!);
  useFrame((s, d) => {
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, s.pointer.x * k + (speed ? s.clock.elapsedTime * speed : 0), 4, d);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -s.pointer.y * k, 4, d);
  });
  return <group ref={g}>{children}</group>;
}

function Particles({ count = 900, radius = 6, size = 0.06, color, additive = true, speed = 0.02 }: { count?: number; radius?: number; size?: number; color: string; additive?: boolean; speed?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const pos = useMemo(() => {
    const a = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = radius * (0.4 + Math.random() * 0.8);
      const t = Math.random() * Math.PI * 2;
      const p = Math.acos(2 * Math.random() - 1);
      a[i * 3] = r * Math.sin(p) * Math.cos(t);
      a[i * 3 + 1] = r * Math.sin(p) * Math.sin(t);
      a[i * 3 + 2] = r * Math.cos(p);
    }
    return a;
  }, [count, radius]);
  useFrame((_, d) => {
    ref.current.rotation.y += d * speed;
    ref.current.rotation.x += d * speed * 0.4;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[pos, 3]} />
      </bufferGeometry>
      <pointsMaterial key={String(additive)} map={dotTex()} alphaTest={0.02} size={size} color={color} transparent opacity={0.85} depthWrite={false} sizeAttenuation blending={additive ? THREE.AdditiveBlending : THREE.NormalBlending} />
    </points>
  );
}

/* 1 — Aurora: distorted energy sphere, orbit rings, particles */
export function AuroraScene({ className = "" }: { className?: string }) {
  const { accent, accent2 } = useCssColors();
  const { theme } = useApp();
  return (
    <SceneCanvas className={className}>
      <ambientLight intensity={0.8} />
      <pointLight position={[4, 4, 5]} intensity={60} color={accent2} />
      <pointLight position={[-4, -3, 3]} intensity={40} color={accent} />
      <group scale={0.78} position={[0.9, 0, 0]}>
      <Rig k={0.5}>
        <Float speed={2} rotationIntensity={0.4} floatIntensity={1}>
          <mesh scale={1.55}>
            <icosahedronGeometry args={[1, 24]} />
            <MeshDistortMaterial color={accent} distort={0.38} speed={2.2} roughness={0.2} metalness={0.4} emissive={accent} emissiveIntensity={0.25} />
          </mesh>
        </Float>
        <Torus args={[2.5, 0.015, 16, 160]} rotation={[Math.PI / 2.3, 0.2, 0]}>
          <meshBasicMaterial color={accent2} />
        </Torus>
        <Torus args={[3.1, 0.01, 16, 160]} rotation={[Math.PI / 1.8, -0.3, 0.4]}>
          <meshBasicMaterial color={accent} transparent opacity={0.7} />
        </Torus>
        {[0, 1, 2, 3].map((i) => (
          <Float key={i} speed={1.5 + i * 0.4} floatIntensity={2}>
            <mesh position={[Math.cos(i * 1.6) * 3, Math.sin(i * 2.1) * 1.8, Math.sin(i * 1.6) * 1.2]}>
              <boxGeometry args={[0.28, 0.28, 0.28]} />
              <meshStandardMaterial color={i % 2 ? accent : accent2} metalness={0.6} roughness={0.25} />
            </mesh>
          </Float>
        ))}
      </Rig>
      </group>
      <Particles color={accent2} additive={theme !== "light"} count={700} radius={7} />
    </SceneCanvas>
  );
}

function GlassMat({ c }: { c: string }) {
  return (
    <>
      <meshPhysicalMaterial color={c} transparent opacity={0.28} roughness={0.06} metalness={0.1} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={2} />
      <Edges color={c} threshold={20} />
    </>
  );
}

/* 2 — Glass: refractive floating shapes */
export function GlassScene({ className = "" }: { className?: string }) {
  const { accent, accent2 } = useCssColors();
  return (
    <SceneCanvas className={className} camera={[0, 0, 7]}>
            <ambientLight intensity={0.6} />
      <pointLight position={[3, 3, 4]} intensity={50} color={accent} />
      <Environment resolution={128}>
        <Lightformer form="rect" intensity={4} position={[0, 4, 3]} scale={[8, 2, 1]} color="#ffffff" />
        <Lightformer form="ring" intensity={3} position={[-4, 0, 2]} scale={3} color={accent} />
        <Lightformer form="rect" intensity={2.5} position={[4, -2, 2]} scale={[2, 6, 1]} color={accent2} />
      </Environment>
      <group scale={1.05}>
      <Rig k={0.45}>
        {(
          [
            [-2.8, 1.2, -0.5, 1.1, "box"],
            [2.9, 1.5, -1, 0.9, "ico"],
            [0.2, -1.6, 0.4, 1.3, "box"],
            [-3.4, -1.6, -1, 0.7, "ico"],
            [3.2, -1.2, 0.2, 0.8, "box"],
            [0.4, 1.8, -2, 0.6, "ico"],
          ] as [number, number, number, number, string][]
        ).map(([x, y, z, s, k], i) => (
          <Float key={i} speed={1.2 + i * 0.25} rotationIntensity={1.2} floatIntensity={1.6}>
            {k === "box" ? (
              <RoundedBox args={[1, 1, 1]} radius={0.14} smoothness={4} position={[x, y, z]} scale={s}>
                <GlassMat c={i % 2 ? accent : accent2} />
              </RoundedBox>
            ) : (
              <Icosahedron args={[0.8, 0]} position={[x, y, z]} scale={s}>
                <GlassMat c={accent} />
              </Icosahedron>
            )}
          </Float>
        ))}
      </Rig>
      </group>
    </SceneCanvas>
  );
}

/* 5 — Terminal: dotted globe with Ouagadougou marker */
function Globe() {
  const { accent, accent2 } = useCssColors();
  const { theme } = useApp();
  const globe = useRef<THREE.Group>(null!);
  const R = 2;
  const pts = useMemo(() => {
    const a: number[] = [];
    const n = 2600;
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const t = Math.PI * (3 - Math.sqrt(5)) * i;
      a.push(Math.cos(t) * r * R, y * R, Math.sin(t) * r * R);
    }
    return new Float32Array(a);
  }, []);
  const marker = useMemo(() => {
    const lat = (12.37 * Math.PI) / 180;
    const lon = (-1.52 * Math.PI) / 180;
    return new THREE.Vector3(R * Math.cos(lat) * Math.sin(lon + Math.PI / 2 - Math.PI / 2), R * Math.sin(lat), R * Math.cos(lat) * Math.cos(lon));
  }, []);
  useFrame((s, d) => {
    globe.current.rotation.y += d * 0.15;
    globe.current.rotation.x = THREE.MathUtils.damp(globe.current.rotation.x, -s.pointer.y * 0.4, 4, d);
  });
  return (
      <group ref={globe} rotation={[0.2, -0.1, 0.1]}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[pts, 3]} />
          </bufferGeometry>
          <pointsMaterial key={theme} map={dotTex()} alphaTest={0.02} size={0.05} color={accent} transparent opacity={0.9} sizeAttenuation depthWrite={false} blending={theme === "light" ? THREE.NormalBlending : THREE.AdditiveBlending} />
        </points>
        <mesh>
          <sphereGeometry args={[R * 0.985, 32, 32]} />
          <meshBasicMaterial color={accent2} wireframe transparent opacity={0.07} />
        </mesh>
        <mesh position={marker}>
          <sphereGeometry args={[0.07, 16, 16]} />
          <meshBasicMaterial color="#ff5a3c" />
        </mesh>
      </group>
  );
}
export function TerminalScene({ className = "" }: { className?: string }) {
  return (
    <SceneCanvas className={className} camera={[0, 0, 6.2]}>
      <Globe />
    </SceneCanvas>
  );
}

