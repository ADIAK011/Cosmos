"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { Html, OrbitControls } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import * as THREE from "three";
import { SOLAR_SYSTEM_BODIES } from "@/data/planets";
import type { CelestialBody } from "@/types/cosmos";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useInViewport } from "@/hooks/useInViewport";
import { WebGLBoundary } from "@/components/ui/WebGLBoundary";
import { createRadialGlowTexture } from "@/lib/procedural-textures";

const SCALE_MULT = {
  illustrative: 1,
  compact: 0.78,
};

function createRadialRingGeometry(innerR: number, outerR: number, segments = 96) {
  const geometry = new THREE.RingGeometry(innerR, outerR, segments);
  const pos = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  const v3 = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v3.fromBufferAttribute(pos, i);
    const radius = v3.length();
    const u = (radius - innerR) / (outerR - innerR);
    uv.setXY(i, THREE.MathUtils.clamp(u, 0, 1), 0.5);
  }
  uv.needsUpdate = true;
  return geometry;
}

function StarDome({ count = 1400 }: { count?: number }) {
  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#F5F7FA"),
      new THREE.Color("#BFD8FF"),
      new THREE.Color("#FFE0B2"),
    ];
    for (let i = 0; i < count; i++) {
      const u = ((Math.sin(i * 19.31 + 3.1) * 43758.5453) % 1 + 1) % 1;
      const v = ((Math.sin(i * 71.73 + 9.2) * 43758.5453) % 1 + 1) % 1;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 95 + (i % 11) * 5;
      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);
      const c = palette[i % palette.length];
      const b = 0.4 + ((i * 29) % 100) / 170;
      col[i * 3] = c.r * b;
      col[i * 3 + 1] = c.g * b;
      col[i * 3 + 2] = c.b * b;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
    return geo;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.28} vertexColors transparent opacity={0.8} depthWrite={false} />
    </points>
  );
}

function OrbitRing({ radius, selected }: { radius: number; selected: boolean }) {
  const geometry = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const segs = 128;
    for (let i = 0; i <= segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * radius, 0, Math.sin(a) * radius));
    }
    return new THREE.BufferGeometry().setFromPoints(pts);
  }, [radius]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <lineLoop geometry={geometry}>
      <lineBasicMaterial
        color={selected ? "#65D9FF" : "#A4B0C3"}
        transparent
        opacity={selected ? 0.55 : 0.16}
      />
    </lineLoop>
  );
}

function EarthClouds({ radius }: { radius: number }) {
  const rawCloud = useLoader(THREE.TextureLoader, "/textures/earth_clouds.jpg");
  const cloudTexture = useMemo(() => {
    const t = rawCloud.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [rawCloud]);

  useEffect(() => () => cloudTexture.dispose(), [cloudTexture]);

  return (
    <mesh scale={1.02}>
      <sphereGeometry args={[radius, 28, 28]} />
      <meshStandardMaterial
        map={cloudTexture}
        transparent
        opacity={0.36}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
}

function TexturedRing({
  innerR,
  outerR,
  texturePath,
}: {
  innerR: number;
  outerR: number;
  texturePath: string;
}) {
  const rawRing = useLoader(THREE.TextureLoader, texturePath);
  const ringTexture = useMemo(() => {
    const t = rawRing.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  }, [rawRing]);

  const ringGeo = useMemo(() => createRadialRingGeometry(innerR, outerR, 96), [innerR, outerR]);

  useEffect(() => {
    return () => {
      ringTexture.dispose();
      ringGeo.dispose();
    };
  }, [ringTexture, ringGeo]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} geometry={ringGeo}>
      <meshBasicMaterial
        map={ringTexture}
        transparent
        opacity={0.95}
        side={THREE.DoubleSide}
        color="#F0E2C6"
        depthWrite={false}
      />
    </mesh>
  );
}

function SunMesh({
  body,
  selected,
  onSelect,
  showLabels,
  paused,
  positionRef,
}: {
  body: CelestialBody;
  selected: boolean;
  onSelect: (id: string) => void;
  showLabels: boolean;
  paused: boolean;
  positionRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  const meshRef = useRef<THREE.Mesh | null>(null);
  const rawTexture = useLoader(THREE.TextureLoader, body.texturePath);
  const texture = useMemo(() => {
    const t = rawTexture.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [rawTexture]);
  const glowTexture = useMemo(
    () =>
      createRadialGlowTexture(
        "rgba(255, 224, 150, 0.95)",
        "rgba(255, 165, 65, 0.34)",
        "rgba(0, 0, 0, 0)"
      ),
    []
  );

  useEffect(() => {
    if (!positionRef.current[body.id]) {
      positionRef.current[body.id] = new THREE.Vector3(0, 0, 0);
    } else {
      positionRef.current[body.id].set(0, 0, 0);
    }
    return () => {
      texture.dispose();
      glowTexture.dispose();
      document.body.style.cursor = "auto";
    };
  }, [texture, glowTexture, body.id, positionRef]);

  useFrame((_, rawDelta) => {
    if (!paused && meshRef.current) {
      meshRef.current.rotation.y += Math.min(rawDelta, 0.05) * body.vizRotationSpeed;
    }
  });

  return (
    <group>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(body.id);
        }}
        onPointerOver={() => {
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[body.vizRadius, 48, 48]} />
        <meshBasicMaterial map={texture} />
      </mesh>

      <sprite scale={[body.vizRadius * 4.2, body.vizRadius * 4.2, 1]}>
        <spriteMaterial
          map={glowTexture}
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>

      {showLabels && !selected && (
        <Html position={[0, body.vizRadius + 0.95, 0]} center>
          <button
            type="button"
            onClick={() => onSelect(body.id)}
            className="whitespace-nowrap rounded-full border border-solar-amber/40 bg-[#03050B]/80 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-solar-amber transition-colors hover:border-solar-amber"
          >
            {body.name}
          </button>
        </Html>
      )}
    </group>
  );
}

function PlanetMesh({
  body,
  selected,
  anySelected,
  onSelect,
  showOrbits,
  showLabels,
  paused,
  speedMultiplier,
  orbitScale,
  initialAngle,
  positionRef,
}: {
  body: CelestialBody;
  selected: boolean;
  anySelected: boolean;
  onSelect: (id: string) => void;
  showOrbits: boolean;
  showLabels: boolean;
  paused: boolean;
  speedMultiplier: number;
  orbitScale: number;
  initialAngle: number;
  positionRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  const orbitGroupRef = useRef<THREE.Group | null>(null);
  const planetRef = useRef<THREE.Mesh | null>(null);
  const angleRef = useRef(initialAngle);
  const effectiveOrbit = body.vizOrbitRadius * orbitScale;

  const rawTexture = useLoader(THREE.TextureLoader, body.texturePath);
  const texture = useMemo(() => {
    const t = rawTexture.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 2;
    t.needsUpdate = true;
    return t;
  }, [rawTexture]);

  useEffect(() => {
    const initX = Math.cos(angleRef.current) * effectiveOrbit;
    const initZ = Math.sin(angleRef.current) * effectiveOrbit;
    if (!positionRef.current[body.id]) {
      positionRef.current[body.id] = new THREE.Vector3(initX, 0, initZ);
    } else {
      positionRef.current[body.id].set(initX, 0, initZ);
    }
    return () => {
      texture.dispose();
      document.body.style.cursor = "auto";
    };
  }, [texture, body.id, effectiveOrbit, positionRef]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!paused) {
      angleRef.current += delta * body.vizOrbitSpeed * 0.18 * speedMultiplier;
      if (planetRef.current) {
        planetRef.current.rotation.y += delta * body.vizRotationSpeed * 0.8;
      }
    }
    const x = Math.cos(angleRef.current) * effectiveOrbit;
    const z = Math.sin(angleRef.current) * effectiveOrbit;
    if (orbitGroupRef.current) {
      orbitGroupRef.current.position.set(x, 0, z);
    }
    if (!positionRef.current[body.id]) {
      positionRef.current[body.id] = new THREE.Vector3(x, 0, z);
    } else {
      positionRef.current[body.id].set(x, 0, z);
    }
  });

  // Hide zoomed planet's label so it never covers the planet when inspected; dim others
  const showThisLabel = showLabels && !selected && (!anySelected || body.vizOrbitRadius >= 8);

  return (
    <group>
      {showOrbits && <OrbitRing radius={effectiveOrbit} selected={selected} />}

      <group ref={orbitGroupRef}>
        <group rotation={[0, 0, THREE.MathUtils.degToRad(body.axialTiltDeg)]}>
          <mesh
            ref={planetRef}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(body.id);
            }}
            onPointerOver={() => {
              document.body.style.cursor = "pointer";
            }}
            onPointerOut={() => {
              document.body.style.cursor = "auto";
            }}
          >
            <sphereGeometry args={[body.vizRadius, 40, 40]} />
            <meshStandardMaterial
              map={texture}
              roughness={body.id === "earth" ? 0.65 : 0.85}
              metalness={0.04}
            />
          </mesh>

          {body.cloudTexturePath && <EarthClouds radius={body.vizRadius} />}

          {body.hasAtmosphereGlow && (
            <mesh scale={1.08}>
              <sphereGeometry args={[body.vizRadius, 24, 24]} />
              <meshBasicMaterial
                color={body.accentColor}
                transparent
                opacity={0.14}
                side={THREE.BackSide}
                depthWrite={false}
              />
            </mesh>
          )}

          {body.ringInnerRatio && body.ringOuterRatio && body.ringTexturePath && (
            <TexturedRing
              innerR={body.vizRadius * body.ringInnerRatio}
              outerR={body.vizRadius * body.ringOuterRatio}
              texturePath={body.ringTexturePath}
            />
          )}

          {body.ringInnerRatio && body.ringOuterRatio && !body.ringTexturePath && (
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry
                args={[
                  body.vizRadius * body.ringInnerRatio,
                  body.vizRadius * body.ringOuterRatio,
                  64,
                ]}
              />
              <meshBasicMaterial
                color="#9EDCE8"
                transparent
                opacity={0.28}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          )}
        </group>

        {selected && (
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[body.vizRadius * (body.ringOuterRatio ? body.ringOuterRatio + 0.14 : 1.45), body.vizRadius * (body.ringOuterRatio ? body.ringOuterRatio + 0.18 : 1.5), 64]} />
            <meshBasicMaterial
              color="#65D9FF"
              transparent
              opacity={0.35}
              side={THREE.DoubleSide}
            />
          </mesh>
        )}

        {showThisLabel && (
          <Html position={[0, body.vizRadius + 0.58, 0]} center>
            <button
              type="button"
              onClick={() => onSelect(body.id)}
              className="whitespace-nowrap rounded-full border border-white/15 bg-[#03050B]/78 px-2 py-0.5 font-mono text-[10px] tracking-[0.06em] text-ink-secondary transition-colors hover:border-stellar-cyan/60 hover:text-ink-primary"
            >
              {body.name}
            </button>
          </Html>
        )}
      </group>
    </group>
  );
}

function CameraRig({
  selectedId,
  resetSignal,
  positionRef,
}: {
  selectedId: string | null;
  resetSignal: number;
  positionRef: React.MutableRefObject<Record<string, THREE.Vector3>>;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const isTransitioning = useRef(false);
  const desiredOffset = useRef(new THREE.Vector3(0, 22, 44));
  const currentOffset = useRef(new THREE.Vector3());
  const deltaVec = useRef(new THREE.Vector3());
  const prevTargetPos = useRef(new THREE.Vector3(0, 0, 0));

  useEffect(() => {
    if (!selectedId) return;
    const body = SOLAR_SYSTEM_BODIES.find((b) => b.id === selectedId);
    if (!body) return;
    const dist = Math.max(body.vizRadius * 5.2, 3.6);
    desiredOffset.current.set(dist * 0.78, dist * 0.48, dist * 0.88);
    isTransitioning.current = true;
    const pos = positionRef.current[selectedId];
    if (pos) prevTargetPos.current.copy(pos);
  }, [selectedId, positionRef]);

  useEffect(() => {
    if (resetSignal === 0) return;
    desiredOffset.current.set(0, 22, 44);
    isTransitioning.current = true;
  }, [resetSignal]);

  useFrame(() => {
    const controls = controlsRef.current;
    if (!controls) return;

    if (selectedId && positionRef.current[selectedId]) {
      const targetPos = positionRef.current[selectedId];
      // Carry camera smoothly by planet's orbital displacement each frame
      deltaVec.current.copy(targetPos).sub(prevTargetPos.current);
      if (deltaVec.current.lengthSq() < 16) {
        camera.position.add(deltaVec.current);
        controls.target.add(deltaVec.current);
      }
      prevTargetPos.current.copy(targetPos);

      if (isTransitioning.current) {
        controls.target.lerp(targetPos, 0.1);
        currentOffset.current.copy(camera.position).sub(targetPos);
        currentOffset.current.lerp(desiredOffset.current, 0.08);
        camera.position.copy(targetPos).add(currentOffset.current);

        if (
          controls.target.distanceTo(targetPos) < 0.04 &&
          currentOffset.current.distanceTo(desiredOffset.current) < 0.06
        ) {
          isTransitioning.current = false;
        }
      }
    } else if (isTransitioning.current) {
      deltaVec.current.set(0, 0, 0);
      controls.target.lerp(deltaVec.current, 0.09);
      camera.position.lerp(desiredOffset.current, 0.08);
      if (
        controls.target.length() < 0.05 &&
        camera.position.distanceTo(desiredOffset.current) < 0.1
      ) {
        isTransitioning.current = false;
      }
    }
    controls.update();
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.06}
      minDistance={1.6}
      maxDistance={88}
      onStart={() => {
        isTransitioning.current = false;
      }}
    />
  );
}

export function SolarSystemFallback({
  onSelect,
}: {
  onSelect: (id: string) => void;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-[#03050B] p-8 text-center">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-stellar-cyan">
        Interactive Schematic Fallback
      </p>
      <p className="mt-2 max-w-md text-sm text-ink-secondary">
        3D WebGL rendering is initializing or unavailable on this device. Select any world below to
        inspect its verified scientific profile.
      </p>
      <div className="mt-8 flex max-w-2xl flex-wrap justify-center gap-3">
        {SOLAR_SYSTEM_BODIES.map((body) => (
          <button
            key={body.id}
            type="button"
            onClick={() => onSelect(body.id)}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs text-ink-primary hover:border-stellar-cyan/50"
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: body.color }}
              aria-hidden="true"
            />
            {body.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function SolarSystemScene({
  selectedId,
  onSelect,
  paused,
  showOrbits,
  showLabels,
  speedMultiplier,
  scaleMode,
  resetSignal,
}: {
  selectedId: string | null;
  onSelect: (id: string) => void;
  paused: boolean;
  showOrbits: boolean;
  showLabels: boolean;
  speedMultiplier: number;
  scaleMode: "illustrative" | "compact";
  resetSignal: number;
}) {
  const reduced = useReducedMotion();
  const { ref, inView } = useInViewport<HTMLDivElement>("180px");
  const positionRef = useRef<Record<string, THREE.Vector3>>({});
  const [contextLost, setContextLost] = useState(false);

  if (contextLost) {
    return <SolarSystemFallback onSelect={onSelect} />;
  }

  const sun = SOLAR_SYSTEM_BODIES[0];
  const planets = SOLAR_SYSTEM_BODIES.slice(1);
  const orbitScale = SCALE_MULT[scaleMode];

  return (
    <div ref={ref} className="relative h-full min-h-[420px] w-full">
      <WebGLBoundary fallback={<SolarSystemFallback onSelect={onSelect} />}>
        <Canvas
          camera={{ position: [0, 22, 44], fov: 46 }}
          dpr={[1, 1.5]}
          frameloop={inView ? "always" : "never"}
          gl={{ antialias: true, powerPreference: "high-performance" }}
          onCreated={({ gl }) => {
            const onLost = (e: Event) => {
              e.preventDefault();
              setContextLost(true);
            };
            gl.domElement.addEventListener("webglcontextlost", onLost);
          }}
          style={{ width: "100%", height: "100%", display: "block" }}
        >
          <color attach="background" args={["#03050B"]} />
          <ambientLight intensity={0.3} />
          <pointLight position={[0, 0, 0]} intensity={3.1} decay={0.22} color="#FFF3DC" />
          <hemisphereLight args={["#5B8CFF", "#080D1A", 0.2]} />

          <StarDome count={1400} />

          <SunMesh
            body={sun}
            selected={selectedId === sun.id}
            onSelect={onSelect}
            showLabels={showLabels}
            paused={paused || reduced}
            positionRef={positionRef}
          />

          {planets.map((body, idx) => (
            <PlanetMesh
              key={body.id}
              body={body}
              selected={selectedId === body.id}
              anySelected={Boolean(selectedId)}
              onSelect={onSelect}
              showOrbits={showOrbits}
              showLabels={showLabels}
              paused={paused || reduced}
              speedMultiplier={speedMultiplier}
              orbitScale={orbitScale}
              initialAngle={idx * 1.45 + 0.35}
              positionRef={positionRef}
            />
          ))}

          <CameraRig
            selectedId={selectedId}
            resetSignal={resetSignal}
            positionRef={positionRef}
          />
        </Canvas>
      </WebGLBoundary>
    </div>
  );
}
