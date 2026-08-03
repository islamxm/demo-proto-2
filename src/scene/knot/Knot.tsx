import { useEffect, useMemo, useRef, useState, type FC } from "react";
import * as THREE from "three";
import { KNOT_COLORS, SCENE_BG } from "../../types";
import { useFrame } from "@react-three/fiber";
import { Billboard, Text } from "@react-three/drei";
import knotVertShader from "./shaders/knot.vert?raw";
import knotFragShader from "./shaders/knot.frag?raw";
import { useStore } from "../../store";

const BASE_RADIUS = 2;

const getSeedFromId = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash % 1000) / 100.0;
};

export const Knot: FC<{ knotId: string; activeChapterId: string }> = ({
  knotId,
  activeChapterId,
}) => {
  const knot = useStore((s) => s.knots[knotId]);
  const threads = useStore((s) => s.threads);
  const setActiveThreads = useStore((s) => s.setActiveThreads);

  const knotRef = useRef<THREE.Mesh>(null!);
  const glowRef = useRef<THREE.Mesh>(null!);
  const shaderRef = useRef<THREE.ShaderMaterial>(null!);
  const pointsRef = useRef<THREE.Points>(null!);
  const matRef = useRef<THREE.ShaderMaterial>(null!);
  const knotMatRef = useRef<THREE.ShaderMaterial>(null!);

  const isHovered = useRef(false);
  const mouseLocal = useRef(new THREE.Vector3());
  const [hovered, setHovered] = useState(false);

  const snapshot = knot.timeline[activeChapterId];
  const radius = BASE_RADIUS * snapshot.weight;
  const color = KNOT_COLORS[knot.type];

  const knotColorVector = useMemo(() => new THREE.Color(color), [color]);

  const knotSeed = useMemo(() => getSeedFromId(knotId), [knotId]);

  const connectionsCount = useMemo(() => {
    return Object.values(threads).filter(
      (thread) => thread.fromKnotId === knotId || thread.toKnotId === knotId,
    ).length;
  }, [knotId]);

  const knotShader = useMemo(
    () => ({
      uniforms: {
        uColor: { value: knotColorVector },
        uTime: { value: 0 },
        uWeight: { value: snapshot.weight },
        uSeed: { value: knotSeed },
        uFogColor: { value: new THREE.Color(SCENE_BG) },
      },
      vertexShader: knotVertShader,
      fragmentShader: knotFragShader,
    }),
    [knotColorVector, snapshot.weight, knotSeed],
  );

  const glowShader = useMemo(
    () => ({
      uniforms: {
        uColor: { value: knotColorVector },
        uBias: { value: 0.08 },
        uPower: { value: 8 },
      },
      vertexShader: `
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vNormal = normalize(normalMatrix * normal);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPosition = -mvPosition.xyz;
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
      fragmentShader: `
      uniform vec3 uColor;
      uniform float uBias;
      uniform float uPower;
      varying vec3 vNormal;
      varying vec3 vViewPosition;
      void main() {
        vec3 normal = normalize(vNormal);
        vec3 viewDir = normalize(vViewPosition);
        
        float intensity = pow(uBias - dot(normal, viewDir), uPower);
  
        intensity = clamp(intensity, 0.0, 1.0);
        
        gl_FragColor = vec4(uColor, intensity);
      }
    `,
    }),
    [knotColorVector],
  );

  const particleCount = connectionsCount * 20;
  const particleUniforms = useMemo(
    () => ({
      uGlowColor: { value: new THREE.Color("#FFE099") },
      uMouse: { value: new THREE.Vector3() },
      uHoverStrength: { value: 0.0 },
      uMaxRadius: { value: radius * 1.8 },
    }),
    [radius],
  );

  const particleSizes = useMemo(() => {
    const sizes = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      sizes[i] = 4 + Math.random() * (snapshot.weight * 70);
    }
    return sizes;
  }, [particleCount, snapshot.weight]);

  const particlePositions = useMemo(() => {
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);

      const r = radius * 1.2 + Math.random() * (radius * 0.6);

      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, [radius, particleCount]);

  const particleShader = useMemo(
    () => ({
      vertexShader: `
      uniform vec3 uMouse;
      uniform float uHoverStrength;
      uniform float uMaxRadius;
      attribute float aSize;

      void main() {
        vec3 displaced = position;

        vec3 dirToParticle = position - uMouse;
        float distToMouse = length(dirToParticle);
        float interactionRadius = 1.2; 

        if (distToMouse < interactionRadius && uHoverStrength > 0.0) {
          float pushForce = (1.0 - distToMouse / interactionRadius) * 0.7 * uHoverStrength;
          displaced += normalize(dirToParticle) * pushForce;

          if (length(displaced) > uMaxRadius) {
            displaced = normalize(displaced) * uMaxRadius;
          }
        }

        vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = aSize * (3.0 / -mvPosition.z);
      }
    `,
      fragmentShader: `
      uniform vec3 uGlowColor;

      void main() {
        float dist = distance(gl_PointCoord, vec2(0.5));
        if (dist > 0.5) discard;

        float intensity = 1.0 - (dist * 2.0);
        
        float alpha = pow(intensity, 1.4); 

        float core = smoothstep(0.45, 0.05, dist);
        vec3 whiteCore = vec3(1.0);
        
        vec3 finalColor = mix(uGlowColor, whiteCore, core);

        gl_FragColor = vec4(finalColor, alpha * 1.0);
      }
      `,
    }),
    [],
  );

  useEffect(() => {
    if (hovered && knot) {
      const sbThreads = Object.values(threads).filter(
        (t) => t.fromKnotId === knot.id || t.toKnotId === knot.id,
      );
      if (sbThreads.length > 0) {
        setActiveThreads(sbThreads.map((t) => t.id));
      }
    } else {
      setActiveThreads([]);
    }
  }, [hovered, threads, knot]);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (knotMatRef.current) {
      knotMatRef.current.uniforms.uTime.value = time;
    }

    if (knotRef.current) {
      knotRef.current.position.x = Math.sin(time * 0.6) * 0.08;
      knotRef.current.position.y = Math.cos(time * 0.5) * 0.08;
      knotRef.current.position.z = Math.sin(time * 0.4) * 0.04;

      knotRef.current.rotation.x = time * 0.02;
      knotRef.current.rotation.y = time * 0.01;
    }

    if (pointsRef.current) {
      pointsRef.current.position.copy(knotRef.current.position);
      pointsRef.current.rotation.y = time * 0.05;
      pointsRef.current.rotation.z = time * 0.02;
    }
    
    if (matRef.current) {
      const targetStrength = isHovered.current ? 1.0 : 0.0;
      matRef.current.uniforms.uHoverStrength.value = THREE.MathUtils.lerp(
        matRef.current.uniforms.uHoverStrength.value,
        targetStrength,
        0.08,
      );

      matRef.current.uniforms.uMouse.value.lerp(mouseLocal.current, 0.15);
    }

    const targetScale = hovered ? 1.5 : 1.0;
    const lambda = 12;
    const currentScale = glowRef.current.scale.x;
    const newScale = THREE.MathUtils.damp(
      currentScale,
      targetScale,
      lambda,
      delta,
    );
    glowRef.current.scale.setScalar(newScale);
  });

  if (!snapshot || snapshot.weight === 0) return null;

  return (
    <group>
      <mesh
        onClick={(e) => console.log(e.object)}
        onPointerOver={(e) => {
          // e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={(e) => {
          // e.stopPropagation();
          setHovered(false);
        }}
        userData={{ knotId }}
        ref={knotRef}
      >
        <icosahedronGeometry args={[radius, 8]} />
        <shaderMaterial
          uniforms={knotShader.uniforms}
          vertexShader={knotShader.vertexShader}
          fragmentShader={knotShader.fragmentShader}
          ref={knotMatRef}
          needsUpdate
        />
      </mesh>
      <mesh ref={glowRef}>
        <sphereGeometry args={[radius + 1, 32, 32]} />
        <shaderMaterial
          ref={shaderRef}
          vertexShader={glowShader.vertexShader}
          fragmentShader={glowShader.fragmentShader}
          uniforms={glowShader.uniforms}
          blending={THREE.AdditiveBlending}
          side={THREE.BackSide}
          transparent={true}
          depthWrite={false}
        />
      </mesh>

      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-aSize"
            args={[particleSizes, 1]}
          />
        </bufferGeometry>
        <shaderMaterial
          ref={matRef}
          vertexShader={particleShader.vertexShader}
          fragmentShader={particleShader.fragmentShader}
          uniforms={particleUniforms}
          transparent={true}
          depthWrite={false}
        />
      </points>

      <Billboard
        follow={true}
        lockX={false}
        lockY={false}
        lockZ={false}
        position={[0, radius + 0.4, 0]}
      >
        <Text
          fontSize={snapshot.weight * 0.5}
          color="#ffffff"
          anchorX="center"
          anchorY="middle"
          material-transparent={true}
          material-opacity={hovered ? 1 : 0.6}
        >
          {knot.label}
        </Text>
      </Billboard>

      {/* <mesh
        visible={false}
        onPointerMove={(e) => {
          e.stopPropagation();
          isHovered.current = true;
          pointsRef.current.worldToLocal(mouseLocal.current.copy(e.point));
        }}
        onPointerLeave={() => {
          isHovered.current = false;
        }}
      >
        <sphereGeometry args={[radius * 1.8, 16, 16]} />
      </mesh> */}
    </group>
  );
};
