import { useRef, type FC, type PropsWithChildren } from "react";
import { OrbitControls } from "@react-three/drei";

type Props = PropsWithChildren<{
  onKnotSelect?: (id: string | null) => void;
}>;

export const Camera: FC<Props> = ({ children, onKnotSelect }) => {
  const controlsRef = useRef<any>(null);

  return (
    <>
      <group>{children}</group>

      <OrbitControls
        ref={controlsRef}
        // enableDamping={true}
        // dampingFactor={0.05}
        minDistance={3}
        maxDistance={250}
        makeDefault
        maxPolarAngle={Math.PI / 2 + 0.3}
        minPolarAngle={Math.PI / 4}
      />
    </>
  );
};
