import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

const DustShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color("#E6E1F0") }, // Светлый пастельный оттенок пыли
  },
  vertexShader: `
    uniform float uTime;
    attribute float aScale;
    attribute float aPhase;
    attribute float aSpeed;
    
    varying float vAlpha;

    void main() {
      vec3 p = position;

      // 1. Медленный плавный дрейф в пространстве по волнам
      p.y += sin(uTime * aSpeed * 0.3 + aPhase) * 0.8;
      p.x += cos(uTime * aSpeed * 0.2 + aPhase) * 0.5;
      p.z += sin(uTime * aSpeed * 0.15 + aPhase) * 0.3;

      vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);

      // 2. Перспективный размер точки (уменьшается вдалеке)
      gl_PointSize = aScale * (250.0 / -mvPosition.z);
      gl_Position = projectionMatrix * mvPosition;

      // 3. Расчет мерцания прозрачности
      vAlpha = sin(uTime * aSpeed + aPhase) * 0.35 + 0.65;
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    varying float vAlpha;

    void main() {
      // Превращаем квадрат точки в круглый размытый диск (Боке)
      float dist = length(gl_PointCoord - vec2(0.5));
      if (dist > 0.5) discard;

      // Мягкий гауссовский спад прозрачности к краям
      float bokeh = smoothstep(0.5, 0.0, dist);
      
      // Итоговая прозрачность зажата, чтобы пыль оставалась фоном и не спорила с объектами
      float finalAlpha = bokeh * vAlpha * 0.35;

      gl_FragColor = vec4(uColor, 1.0);
    }
  `,
};

export function GlobalDust({ count = 5000 }) {
  const materialRef = useRef(null);

  const [positions, scales, phases, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const ph = new Float32Array(count);
    const sp = new Float32Array(count);

    const bounds = 500;

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * bounds;
      pos[i * 3 + 1] = (Math.random() - 0.5) * bounds;
      pos[i * 3 + 2] = (Math.random() - 0.5) * bounds - 10;

      sc[i] = Math.random() * 0.8 + 0.2;
      ph[i] = Math.random() * Math.PI * 2;
      sp[i] = Math.random() * 0.8 + 0.2;
    }

    return [pos, sc, ph, sp];
  }, [count]);

  useFrame((state) => {
    if (materialRef.current) {
      // @ts-ignore
      materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    }
  });

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aPhase" args={[phases, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
      </bufferGeometry>

      <shaderMaterial
        ref={materialRef}
        args={[DustShader]}
        transparent={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
