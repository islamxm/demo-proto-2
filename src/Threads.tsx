import { useMemo, type FC } from "react";
import { Segments, Segment } from "@react-three/drei";
import { THREAD_COLOR } from "./types";
import * as THREE from "three";

type ThreadItem = {
  id: string;
  points: [[number, number, number], [number, number, number]];
};

export const Threads: FC<{ threadsData: ThreadItem[] }> = ({ threadsData }) => {
  const hdrColor = useMemo(() => {
    return new THREE.Color(THREAD_COLOR).multiplyScalar(3.0);
  }, []);

  return (
    <Segments
      limit={threadsData.length + 10}
      lineWidth={0.4}
      color={hdrColor}
      blending={THREE.AdditiveBlending} 
      transparent
      opacity={0.7} 
      depthWrite={false} 
    >
      {threadsData.map((thread) => (
        <Segment
          key={thread.id}
          start={thread.points[0]}
          end={thread.points[1]}
        />
      ))}
    </Segments>
  );
};
