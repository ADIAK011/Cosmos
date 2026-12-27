"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { WebGLBoundary } from "@/components/ui/WebGLBoundary";

const ATMOSPHERE_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const ATMOSPHERE_FRAGMENT = /* glsl */ `
  uniform vec3 uSunDirection;
  uniform vec3 uColor;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float rim = 1.0 - max(dot(vNormal, viewDir), 0.0);
    float glow = pow(clamp(rim, 0.0, 1.0), 3.4);
    float sunFactor = smoothstep(-0.35, 0.85, dot(vNormal, normalize(uSunDirection)));
    float alpha = glow * (0.2 + 0.95 * sunFactor);
    vec3 tint = mix(vec3(0.22, 0.44, 0.95), uColor, sunFactor);
    gl_FragColor = vec4(tint, alpha * 0.92);
  }
`;

const EARTH_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - worldPos.xyz);
    gl_Position = projectionMatrix * viewMatrix * worldPos;
  }
`;

const EARTH_FRAGMENT = /* glsl */ `
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform vec3 uSunDir;
  varying vec2 vUv;
  varying vec3 vWorldNormal;
  varying vec3 vViewDir;
  void main() {
    vec3 N = normalize(vWorldNormal);
    vec3 L = normalize(uSunDir);
    vec3 V = normalize(vViewDir);

    float ndl = dot(N, L);
    float dayMask = smoothstep(-0.18, 0.35, ndl);
    float lit = clamp(ndl * 1.15, 0.0, 1.0);

    vec3 dayColor = texture2D(uDayMap, vUv).rgb;
    vec3 nightColor = texture2D(uNightMap, vUv).rgb;

    // Slight specular glint over darker oceanic pixels
    float oceanHint = clamp((dayColor.b - dayColor.r) * 2.2, 0.0, 1.0);
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 42.0) * oceanHint * dayMask * 0.35;

    // Subtle twilight blue scattering along the terminator
    float terminator = smoothstep(-0.22, 0.05, ndl) * (1.0 - smoothstep(0.05, 0.32, ndl));
    vec3 twilight = vec3(0.18, 0.42, 0.85) * terminator * 0.22;

    // Atmospheric Fresnel rim
    float rim = pow(1.0 - max(dot(N, V), 0.0), 3.6);
    vec3 rimGlow = vec3(0.32, 0.72, 1.0) * rim * (0.18 + 0.82 * dayMask) * 0.75;

    vec3 finalDay = dayColor * (0.045 + lit * 1.18) + vec3(spec);
    vec3 finalNight = nightColor * vec3(1.15, 0.82, 0.48) * (1.0 - dayMask) * 0.95;

    gl_FragColor = vec4(finalDay + finalNight + twilight + rimGlow, 1.0);
  }
`;

const SUN_DIRECTION = new THREE.Vector3(1.15, 0.32, 0.78).normalize();

function DeepStars({ count = 1400 }: { count?: number }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#F5F7FA"),
      new THREE.Color("#CFE5FF"),
      new THREE.Color("#FFE1B0"),
      new THREE.Color("#9BC5FF"),
    ];

    for (let i = 0; i < count; i++) {
      // Deterministic distribution on outer sphere
      const u = ((Math.sin(i * 12.9898 + 1.23) * 43758.5453) % 1 + 1) % 1;
      const v = ((Math.sin(i * 78.233 + 4.56) * 43758.5453) % 1 + 1) % 1;
      const theta = u * Math.PI * 2;
      const phi = Math.acos(2 * v - 1);
      const r = 24 + (i % 7) * 2.5;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);

      const c = palette[i % palette.length];
      const brightness = 0.45 + ((i * 17) % 100) / 180;
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, [count]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={0.085}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
      />
    </points>
  );
}

function EarthAssembly({
  paused,
  pointer,
}: {
  paused: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group | null>(null);
  const earthRef = useRef<THREE.Mesh | null>(null);
  const cloudsRef = useRef<THREE.Mesh | null>(null);

  const [rawDayMap, rawNightMap, rawCloudsMap] = useLoader(THREE.TextureLoader, [
    "/textures/earth_day.jpg",
    "/textures/earth_night.jpg",
    "/textures/earth_clouds.jpg",
  ]);

  const { dayMap, nightMap, cloudsMap } = useMemo(() => {
    const d = rawDayMap.clone();
    d.colorSpace = THREE.SRGBColorSpace;
    d.anisotropy = 4;
    d.needsUpdate = true;

    const n = rawNightMap.clone();
    n.colorSpace = THREE.SRGBColorSpace;
    n.needsUpdate = true;

    const c = rawCloudsMap.clone();
    c.anisotropy = 4;
    c.needsUpdate = true;

    return { dayMap: d, nightMap: n, cloudsMap: c };
  }, [rawDayMap, rawNightMap, rawCloudsMap]);

  useEffect(() => {
    return () => {
      dayMap.dispose();
      nightMap.dispose();
      cloudsMap.dispose();
    };
  }, [dayMap, nightMap, cloudsMap]);

  const earthUniforms = useMemo(
    () => ({
      uDayMap: { value: dayMap },
      uNightMap: { value: nightMap },
      uSunDir: { value: SUN_DIRECTION },
    }),
    [dayMap, nightMap]
  );

  const atmoUniforms = useMemo(
    () => ({
      uSunDirection: { value: SUN_DIRECTION },
      uColor: { value: new THREE.Color("#65D9FF") },
    }),
    []
  );

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (!paused) {
      if (earthRef.current) {
        earthRef.current.rotation.y += delta * 0.055;
      }
      if (cloudsRef.current) {
        cloudsRef.current.rotation.y += delta * 0.072;
      }
    }

    if (groupRef.current) {
      const targetRotX = 0.24 + pointer.current.y * 0.08;
      const targetRotZ = -0.22 + pointer.current.x * 0.05;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotX,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        targetRotZ,
        0.05
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        pointer.current.x * 0.22,
        0.04
      );
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -pointer.current.y * 0.14,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[0.24, -1.8, -0.22]} scale={2.48}>
      {/* Earth surface with custom day/night city-lights shader */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <shaderMaterial
          vertexShader={EARTH_VERTEX}
          fragmentShader={EARTH_FRAGMENT}
          uniforms={earthUniforms}
        />
      </mesh>

      {/* Cloud layer */}
      <mesh ref={cloudsRef} scale={1.012}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshStandardMaterial
          map={cloudsMap}
          transparent
          opacity={0.42}
          depthWrite={false}
          roughness={1}
          metalness={0}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Inner subtle atmospheric halo */}
      <mesh scale={1.045}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial
          vertexShader={ATMOSPHERE_VERTEX}
          fragmentShader={ATMOSPHERE_FRAGMENT}
          uniforms={atmoUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.FrontSide}
        />
      </mesh>

      {/* Outer Fresnel glow */}
      <mesh scale={1.12}>
        <sphereGeometry args={[1, 48, 48]} />
        <shaderMaterial
          vertexShader={ATMOSPHERE_VERTEX}
          fragmentShader={ATMOSPHERE_FRAGMENT}
          uniforms={atmoUniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
        />
      </mesh>
    </group>
  );
}

export function HeroEarthFallback() {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#03050B]">
      <div
        className="h-[460px] w-[460px] rounded-full bg-cover bg-center shadow-[0_0_120px_rgba(91,140,255,0.28)] sm:h-[560px] sm:w-[560px]"
        style={{ backgroundImage: "url(/images/hero/earth-hero.jpg)" }}
        role="img"
        aria-label="Static NASA Blue Marble photograph of Earth floating in deep space"
      />
    </div>
  );
}

export default function HeroEarthCanvas({
  paused,
  active,
}: {
  paused: boolean;
  active: boolean;
}) {
  const reduced = useReducedMotion();
  const pointer = useRef({ x: 0, y: 0 });
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  if (contextLost) {
    return <HeroEarthFallback />;
  }

  return (
    <WebGLBoundary fallback={<HeroEarthFallback />}>
      <Canvas
        camera={{ position: [0, 0, 7.6], fov: 42 }}
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setContextLost(true);
          });
        }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.22} />
        <directionalLight position={[6, 2, 5]} intensity={1.8} color="#FFF4E0" />
        <DeepStars count={1200} />
        <group position={[1.45, -0.05, 0]}>
          <EarthAssembly paused={paused || reduced} pointer={pointer} />
        </group>
      </Canvas>
    </WebGLBoundary>
  );
}
