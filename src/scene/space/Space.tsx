import { Canvas } from "@react-three/fiber";
import { SCENE_BG } from "../../colors";
import { Camera } from "../camera/Camera";
import { GlobalDust } from "../globalDust/GlobalDust";
import { Graph } from "../graph/Graph";
import { useState } from "react";

export const Space = () => {
  const [isGraphReady, setIsGraphReady] = useState(false);

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: SCENE_BG,
      }}
    >
      <Canvas
        style={{
          pointerEvents: isGraphReady ? "all" : "none",
        }}
        camera={{ position: [-50, 0, 60], fov: 60 }}
      >
        {/* <ambientLight intensity={1} /> */}
        {/* <directionalLight position={[5, 5, 5]} /> */}
        <GlobalDust />
        <Camera>
          {/* <Graph onReady={() => setIsGraphReady(true)} /> */}
        </Camera>
      </Canvas>
    </div>
  );
};
