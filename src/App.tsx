import { useMemo } from "react";
import { Knot } from "./Knot";
import { Space } from "./Space";
import { mockStore } from "./mock";
import {
  forceSimulation,
  forceManyBody,
  forceCenter,
  forceLink,
} from "d3-force-3d";
import { Threads } from "./Threads";

const ACTIVE_CHAPTER_ID = "ch_1";

function App() {
  const { knotsData, threadsData } = useMemo(() => {
    const knotIds = Object.keys(mockStore.knots);

    const nodes = knotIds.map((id) => ({
      id,
      x: (Math.random() - 0.5) * 2,
      y: (Math.random() - 0.5) * 2,
      z: (Math.random() - 0.5) * 2,
    }));

    const links = Object.values(mockStore.threads).map((thread) => ({
      id: thread.id,
      source: thread.fromKnotId,
      target: thread.toKnotId,
    }));

    const simulation = forceSimulation(nodes)
      .force("charge", forceManyBody().strength(-15))
      .force(
        "link",
        forceLink(links)
          .id((d) => d.id)
          .distance(2.2),
      )
      .force("center", forceCenter(0, 0, 0));

    for (let i = 0; i < 120; i++) simulation.tick();

    const coordsMap: Record<string, [number, number, number]> = {};
    nodes.forEach((node) => {
      coordsMap[node.id] = [node.x || 0, node.y || 0, node.z || 0];
    });

    const finalThreads = Object.values(mockStore.threads).map((thread) => ({
      id: thread.id,
      points: [
        coordsMap[thread.fromKnotId] || [0, 0, 0],
        coordsMap[thread.toKnotId] || [0, 0, 0],
      ] as [[number, number, number], [number, number, number]],
    }));

    return { knotsData: nodes, threadsData: finalThreads };
  }, []);

  return (
    <div>
      <Space>
        <Threads threadsData={threadsData} />
        {knotsData.map((node) => (
          <group
            key={node.id}
            position={[node.x || 0, node.y || 0, node.z || 0]}
          >
            <Knot knotId={node.id} activeChapterId={ACTIVE_CHAPTER_ID} />
          </group>
        ))}
      </Space>
    </div>
  );
}

export default App;
