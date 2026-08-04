import { useMemo, type FC } from "react";
import { Segments, Segment, Line } from "@react-three/drei";
import { THREAD_ACTIVE_COLOR, THREAD_COLOR } from "../../colors";
import * as THREE from "three";
import { useStore } from "../../store/store";

type ThreadItem = {
  id: string;
  points: [[number, number, number], [number, number, number]];
};

export const Threads: FC<{ threadsData: ThreadItem[] }> = ({ threadsData }) => {
  const activeThreads = useStore((s) => s.current.selectedThreadIds);
  const color = useMemo(() => {
    return new THREE.Color(THREAD_COLOR);
  }, []);
  const activeColor = useMemo(() => {
    return new THREE.Color(THREAD_ACTIVE_COLOR);
  }, []);

  return (
    <Segments
      limit={threadsData.length + 10}
      lineWidth={0.4}
      blending={THREE.AdditiveBlending}
      transparent
      // @ts-ignore
      color={color}
      opacity={0}
      depthWrite={false}
    >
      {threadsData.map((thread) => (
        <>
          <Segment
            key={thread.id}
            start={thread.points[0]}
            end={thread.points[1]}
          />
          {activeThreads.includes(thread.id) && (
            <Line
              points={[thread.points[0], thread.points[1]]}
              lineWidth={1}
              color={activeColor}
            />
          )}
        </>
      ))}
    </Segments>
  );
};
