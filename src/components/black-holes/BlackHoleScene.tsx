"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { BLACK_HOLE_HOTSPOTS } from "@/data/black-holes";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLBoundary } from "@/components/ui/WebGLBoundary";

const DISK_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vPos;
  void main() {
    vUv = uv;
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const DISK_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uInnerR;
  uniform float uOuterR;
  varying vec2 vUv;
  varying vec3 vPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 3; i++) {
      v += a * noise(p);
      p *= 2.05;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    float r = length(vPos.xy);
    float innerR = uInnerR;
    float outerR = uOuterR;
    float normR = clamp((r - innerR) / (outerR - innerR), 0.0, 1.0);

    // Discard outside ring bounds cleanly
    if (r < innerR || r > outerR) discard;

    float angle = atan(vPos.y, vPos.x);
    float spiral = angle + normR * 7.5 - uTime * (1.25 - normR * 0.65);

    float bands = fbm(vec2(normR * 11.0, spiral * 1.4));
    float fineStreaks = fbm(vec2(normR * 24.0 - uTime * 0.35, spiral * 2.8));
    float intensity = mix(0.45, 1.35, bands) * (0.65 + 0.55 * fineStreaks);

    // Hot white-cyan core edge fading through amber into deep crimson-blue outer haze
    vec3 innerCol = vec3(1.0, 0.94, 0.80);
    vec3 midCol = vec3(1.0, 0.66, 0.24);
    vec3 outerCol = vec3(0.42, 0.16, 0.06);
    vec3 col = mix(innerCol, midCol, smoothstep(0.0, 0.36, normR));
    col = mix(col, outerCol, smoothstep(0.32, 0.95, normR));

    // Relativistic Doppler beaming: approaching left side brighter
    float doppler = 1.0 + 0.48 * clamp(-vPos.x / outerR, -1.0, 1.0);
    col *= doppler;

    // Soft radial fade-in and fade-out
    float alpha = smoothstep(0.0, 0.08, normR) * (1.0 - smoothstep(0.55, 1.0, normR));
    alpha *= clamp(intensity * 0.95, 0.0, 1.0);

    gl_FragColor = vec4(col * intensity, alpha * 0.92);
  }
`;

const HALO_FRAGMENT = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vec3 V = normalize(vViewPos);
    float rim = 1.0 - max(dot(vNormal, V), 0.0);
    float photonRing = pow(clamp(rim, 0.0, 1.0), 6.5);
    float subtleGlow = pow(clamp(rim, 0.0, 1.0), 2.8);
    vec3 col = vec3(1.0, 0.86, 0.62) * photonRing * 2.1 + vec3(0.38, 0.58, 1.0) * subtleGlow * 0.32;
    float flicker = 0.95 + 0.05 * sin(uTime * 2.0);
    gl_FragColor = vec4(col * flicker, clamp(photonRing * 0.95 + subtleGlow * 0.24, 0.0, 1.0));
  }
`;

const HALO_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

function AccretionParticles({ paused, count = 900 }: { paused: boolean; count?: number }) {
  const ref = useRef<THREE.Points | null>(null);

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const hot = new THREE.Color("#FFE5B4");
    const amber = new THREE.Color("#FFB454");
    const cool = new THREE.Color("#65D9FF");

    for (let i = 0; i < count; i++) {
      const u = ((Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1 + 1) % 1;
      const v = ((Math.sin(i * 78.233 + 1.9) * 43758.5453) % 1 + 1) % 1;
      const r = 1.7 + Math.pow(u, 0.85) * 4.2;
      const angle = v * Math.PI * 2;
      const height = ((((Math.sin(i * 37.1) * 1999) % 1) + 1) % 1 - 0.5) * 0.22 * (r / 4);
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = height;
      pos[i * 3 + 2] = Math.sin(angle) * r;

      const c = i % 11 === 0 ? cool : u < 0.35 ? hot : amber;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((_, rawDelta) => {
    if (!paused && ref.current) {
      ref.current.rotation.y += Math.min(rawDelta, 0.05) * 0.19;
    }
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.045}
        vertexColors
        transparent
        opacity={0.75}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function BackgroundStars({ count = 1000 }: { count?: number }) {
  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const u = ((Math.sin(i * 15.1 + 7.4) * 43758.5453) % 1 + 1) % 1;
      const v = ((Math.sin(i * 63.7 + 2.1) * 43758.5453) % 1 + 1) % 1;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 28 + (i % 9) * 3;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.075} color="#DCE6F5" transparent opacity={0.65} depthWrite={false} />
    </points>
  );
}

function BlackHoleCore({
  paused,
  showJets,
  showHotspots,
  selectedHotspotId,
  onSelectHotspot,
}: {
  paused: boolean;
  showJets: boolean;
  showHotspots: boolean;
  selectedHotspotId: string;
  onSelectHotspot: (id: string) => void;
}) {
  const timeRef = useRef(0);
  const diskMatRef = useRef<THREE.ShaderMaterial | null>(null);
  const lensedMatRef = useRef<THREE.ShaderMaterial | null>(null);
  const haloMatRef = useRef<THREE.ShaderMaterial | null>(null);

  const diskUniforms = useMemo(
    () => ({ uTime: { value: 0 }, uInnerR: { value: 1.48 }, uOuterR: { value: 4.95 } }),
    []
  );
  const lensedUniforms = useMemo(
    () => ({ uTime: { value: 0 }, uInnerR: { value: 1.48 }, uOuterR: { value: 3.6 } }),
    []
  );
  const haloUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((_, rawDelta) => {
    if (!paused) {
      timeRef.current += Math.min(rawDelta, 0.05);
    }
    if (diskMatRef.current) diskMatRef.current.uniforms.uTime.value = timeRef.current;
    if (lensedMatRef.current) lensedMatRef.current.uniforms.uTime.value = timeRef.current * 0.85;
    if (haloMatRef.current) haloMatRef.current.uniforms.uTime.value = timeRef.current;
  });

  return (
    <group rotation={[0.16, 0, -0.14]}>
      {/* Event horizon — absolute black void */}
      <mesh>
        <sphereGeometry args={[1.28, 48, 48]} />
        <meshBasicMaterial color="#000000" />
      </mesh>

      {/* Photon sphere Fresnel ring */}
      <mesh scale={1.16}>
        <sphereGeometry args={[1.28, 48, 48]} />
        <shaderMaterial
          ref={haloMatRef}
          vertexShader={HALO_VERTEX}
          fragmentShader={HALO_FRAGMENT}
          uniforms={haloUniforms}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Primary equatorial accretion disk */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.46, 5.0, 96, 1]} />
        <shaderMaterial
          ref={diskMatRef}
          vertexShader={DISK_VERTEX}
          fragmentShader={DISK_FRAGMENT}
          uniforms={diskUniforms}
          transparent
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Gravitational-lensing-inspired vertical halo (far side bent over top/bottom) */}
      <mesh rotation={[0.08, 0, 0]} scale={[0.92, 0.72, 1]}>
        <ringGeometry args={[1.48, 3.65, 96, 1]} />
        <shaderMaterial
          ref={lensedMatRef}
          vertexShader={DISK_VERTEX}
          fragmentShader={DISK_FRAGMENT}
          uniforms={lensedUniforms}
          transparent
          side={THREE.DoubleSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Orbiting superheated plasma particles */}
      <AccretionParticles paused={paused} count={900} />

      {/* Relativistic polar jets (optional toggle) */}
      {showJets && (
        <group>
          <mesh position={[0, 3.1, 0]}>
            <coneGeometry args={[0.38, 4.4, 24, 1, true]} />
            <meshBasicMaterial
              color="#65D9FF"
              transparent
              opacity={0.14}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh position={[0, -3.1, 0]} rotation={[Math.PI, 0, 0]}>
            <coneGeometry args={[0.38, 4.4, 24, 1, true]} />
            <meshBasicMaterial
              color="#65D9FF"
              transparent
              opacity={0.14}
              side={THREE.DoubleSide}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}

      {/* Interactive 3D Hotspot Markers */}
      {showHotspots &&
        BLACK_HOLE_HOTSPOTS.map((hs, idx) => {
          const isSelected = hs.id === selectedHotspotId;
          return (
            <Html key={hs.id} position={hs.position} center zIndexRange={[10, 0]}>
              <button
                type="button"
                onClick={() => onSelectHotspot(hs.id)}
                className={`group flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] backdrop-blur-md transition-all ${
                  isSelected
                    ? "border-stellar-cyan bg-[#03050B]/92 text-stellar-cyan shadow-[0_0_16px_rgba(101,217,255,0.35)]"
                    : "border-white/25 bg-[#03050B]/75 text-ink-primary hover:border-stellar-cyan/70"
                }`}
              >
                <span
                  className="flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-semibold text-space-black"
                  style={{ backgroundColor: hs.accent }}
                >
                  {idx + 1}
                </span>
                <span>{hs.shortLabel}</span>
              </button>
            </Html>
          );
        })}
    </group>
  );
}

export function BlackHoleFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-black">
      <div
        className="relative h-64 w-64 rounded-full sm:h-80 sm:w-80"
        style={{
          background:
            "radial-gradient(circle, #000 32%, rgba(255,205,120,0.92) 36%, rgba(255,140,40,0.5) 48%, rgba(40,60,120,0.12) 66%, transparent 78%)",
        }}
        role="img"
        aria-label="Stylized gravitational lensing diagram of a black hole event horizon and accretion disk"
      >
        <div
          className="absolute inset-x-[-35%] top-1/2 h-6 -translate-y-1/2 rounded-full blur-sm"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255,180,84,0.85) 30%, #fff 50%, rgba(255,120,40,0.65) 70%, transparent 100%)",
          }}
        />
      </div>
    </div>
  );
}

export default function BlackHoleScene({
  paused,
  showJets,
  showHotspots,
  selectedHotspotId,
  onSelectHotspot,
  inView = true,
}: {
  paused: boolean;
  showJets: boolean;
  showHotspots: boolean;
  selectedHotspotId: string;
  onSelectHotspot: (id: string) => void;
  inView?: boolean;
}) {
  const reduced = useReducedMotion();
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <BlackHoleFallback />;
  }

  return (
    <WebGLBoundary fallback={<BlackHoleFallback />}>
      <Canvas
        camera={{ position: [0, 1.85, 8.9], fov: 44 }}
        dpr={[1, 1.5]}
        frameloop={inView ? "always" : "never"}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
        className="h-full w-full"
      >
        <color attach="background" args={["#020307"]} />
        <BackgroundStars count={1000} />
        <BlackHoleCore
          paused={paused || reduced}
          showJets={showJets}
          showHotspots={showHotspots}
          selectedHotspotId={selectedHotspotId}
          onSelectHotspot={onSelectHotspot}
        />
        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={5.2}
          maxDistance={16}
          enablePan={false}
        />
      </Canvas>
    </WebGLBoundary>
  );
}
