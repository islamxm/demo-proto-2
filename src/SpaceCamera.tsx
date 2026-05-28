import { useFrame, useThree } from "@react-three/fiber";
import { useRef, type FC, type PropsWithChildren } from "react";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

type Props = PropsWithChildren<{
  onKnotSelect?: (id: string | null) => void;
}>;

export const SpaceCamera: FC<Props> = ({ children, onKnotSelect }) => {
  const { camera } = useThree();
  const controlsRef = useRef<any>(null);

  const pointerStart = useRef({ time: 0, x: 0, y: 0 });

  const isAnimating = useRef(false);
  const desiredTarget = useRef(new THREE.Vector3());
  const desiredCameraPos = useRef(new THREE.Vector3());

  useFrame((_, delta) => {
    if (!isAnimating.current) return;
    const controls = controlsRef.current;
    if (!controls) return;

    const t = 1 - Math.exp(-8 * delta);

    controls.target.lerp(desiredTarget.current, t);
    camera.position.lerp(desiredCameraPos.current, t);
    controls.update();

    const distTarget = controls.target.distanceTo(desiredTarget.current);
    const distCam = camera.position.distanceTo(desiredCameraPos.current);

    if (distTarget < 0.01 && distCam < 0.01) {
      controls.target.copy(desiredTarget.current);
      camera.position.copy(desiredCameraPos.current);
      controls.update();

      isAnimating.current = false;
      controls.enabled = true; 
    }
  });

  const handlePointerDown = (e: any) => {
    e.stopPropagation();

    pointerStart.current = {
      time: performance.now(),
      x: e.clientX,
      y: e.clientY,
    };

    if (isAnimating.current) {
      isAnimating.current = false;
      if (controlsRef.current) controlsRef.current.enabled = true;
    }
  };

  const handlePointerUp = (e: any, isKnot: boolean) => {
    e.stopPropagation();

    const dragDist = Math.hypot(
      e.clientX - pointerStart.current.x,
      e.clientY - pointerStart.current.y,
    );
    const duration = performance.now() - pointerStart.current.time;

    if (duration > 250 || dragDist > 5) return;

    const controls = controlsRef.current;
    if (!controls) return;

    const hitPoint = e.point; 
    desiredTarget.current.copy(hitPoint);

    if (isKnot) {
      const direction = new THREE.Vector3()
        .subVectors(camera.position, hitPoint)
        .normalize();

      desiredCameraPos.current.copy(hitPoint).addScaledVector(direction, 10);

      const knotId = e.object.userData?.knotId;
      if (knotId && onKnotSelect) onKnotSelect(knotId);
    } else {
      desiredCameraPos.current.copy(camera.position);
      if (onKnotSelect) onKnotSelect(null);
    }

    controls.enabled = false;
    isAnimating.current = true;
  };

  return (
    <>
      <mesh
        onPointerDown={handlePointerDown}
        onPointerUp={(e) => handlePointerUp(e, false)}
      >
        <planeGeometry args={[1000, 1000]} />
        <meshBasicMaterial visible={false} />
      </mesh>

      <group
        onPointerDown={handlePointerDown}
        onPointerUp={(e) => handlePointerUp(e, true)}
      >
        {children}
      </group>

      <OrbitControls
        ref={controlsRef}
        enableDamping={true}
        dampingFactor={0.05}
        minDistance={3}
        maxDistance={50}
        makeDefault
        maxPolarAngle={Math.PI / 2 + 0.3}
        minPolarAngle={Math.PI / 4}
        enablePan={false}
      />
    </>
  );
};
