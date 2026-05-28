import { Canvas } from "@react-three/fiber";
import { SCENE_BG } from "./types";
import type { FC, PropsWithChildren } from "react";
import { SpaceCamera } from "./SpaceCamera";

export const Space: FC<PropsWithChildren> = ({ children }) => {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: `radial-gradient(circle, #7d6c6c 0%, ${SCENE_BG} 70%)`,
      }}
    >
      <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        <SpaceCamera>{children}</SpaceCamera>
      </Canvas>
    </div>
  );
};
