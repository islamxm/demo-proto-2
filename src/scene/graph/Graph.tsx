import { type FC } from "react";
import { Knot } from "../knot/Knot";
import { Threads } from "../threads/Threads";
import { useGraph } from "./useGraph";

export const Graph: FC<{ onReady?: () => void }> = ({ onReady }) => {
  const { knotsData, knotsRef, threadsData, threadsRef } =
    useGraph(onReady);

  return (
    <group>
      <group ref={threadsRef}>
        <Threads threadsData={threadsData} />
      </group>
      {knotsData.map((node, idx) => (
        <group
          ref={(el) => (knotsRef.current[idx] = el!)}
          key={node.id}
          position={[node.startPos.x, node.startPos.y, node.startPos.z]}
        >
          <Knot knotId={node.id} />
        </group>
      ))}
    </group>
  );
};
