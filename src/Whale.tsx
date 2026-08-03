import { useRef, useEffect, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";

export function Whale({ scale = 10, speed = 0.4 }) {
  const group = useRef(null);

  const { scene, animations } = useGLTF("/whale.glb");
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => {
    if (actions && names.length > 0) {
      const action = actions[names[0]];
      action.reset().fadeIn(0.5).play();

      action.timeScale = speed;
    }
  }, [actions, names, speed]);

  useFrame((state, delta) => {
    if (!group.current) return;

    group.current.position.x += delta * 5.0;
    group.current.position.y =
      Math.sin(state.clock.getElapsedTime() * 0.5) * 2.0 - 5.0;
    if (group.current.position.x > 500) {
      group.current.position.x = -500;
    }
  });

  return (
    <group
      ref={group}
      position={[-100, -5, -70]}
      rotation={[0, Math.PI / 2, 0]}
    >
      <primitive object={scene} scale={scale} rotation={[0, Math.PI / 2, 0]} />
    </group>
  );
}

useGLTF.preload("/whale.glb");
