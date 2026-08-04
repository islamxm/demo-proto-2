import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useStore } from "../../store/store";
import { useMemo, useRef } from "react";
import {
  forceCenter,
  forceLink,
  forceManyBody,
  forceSimulation,
} from "d3-force-3d";
import { easeOutExpo } from "../../standart-animations-lib";
import type { Thread } from "../../types";

export const useGraph = (onReady?: () => void) => {
  const threads = useStore((s) => s.current.threads);
  const knots = useStore((s) => s.current.knots);
  const knotsRef = useRef<THREE.Group[]>([]);
  const threadsRef = useRef<THREE.Group>(null);
  const time = useRef(0);

  const { knotsData, threadsData } = useMemo(() => {
    const knotIds = Object.keys(knots);

    const knotStartPos = new THREE.Vector3(
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 2,
      (Math.random() - 0.5) * 2,
    );

    const nodes = knotIds.map((id) => ({
      id,
      x: knotStartPos.x,
      y: knotStartPos.y,
      z: knotStartPos.z,
      startPos: knotStartPos,
    }));

    const links = Object.values(threads).map((thread) => ({
      id: thread.id,
      source: thread.fromKnotId,
      target: thread.toKnotId,
    }));

    const simulation = forceSimulation(nodes, 3)
      .force("charge", forceManyBody().strength(-15))
      .force(
        "link",
        forceLink(links)
          .id((d: Thread) => d.id)
          .distance(2.2),
      )
      .force("center", forceCenter(0, 0, 0));

    for (let i = 0; i < 300; i++) simulation.tick();

    const coordsMap: Record<string, [number, number, number]> = {};
    nodes.forEach((node) => {
      coordsMap[node.id] = [node.x || 0, node.y || 0, node.z || 0];
    });

    const finalThreads = Object.values(threads).map((thread) => ({
      id: thread.id,
      points: [
        coordsMap[thread.fromKnotId] || [0, 0, 0],
        coordsMap[thread.toKnotId] || [0, 0, 0],
      ] as [[number, number, number], [number, number, number]],
    }));

    const finalNodes = nodes.map((node) => ({
      ...node,
      finalPos: new THREE.Vector3(node.x, node.y, node.z),
    }));

    return { knotsData: finalNodes, threadsData: finalThreads };
  }, [threads, knots]);

  const animateKnotsSpawn = (delta: number, onComplete?: () => void) => {
    if (!knotsData.length || !knotsRef.current) return;

    const duration = 2; //sec
    const start = 0;
    const end = start + duration;

    if (time.current - delta >= end) return;

    const rawProgress = Math.min((time.current - start) / duration, 1.0);
    const progress = easeOutExpo(rawProgress);
    knotsData.forEach((knot, idx) => {
      const mesh = knotsRef.current[idx];
      if (mesh) {
        mesh.position.lerpVectors(knot.startPos, knot.finalPos, progress);
      }
    });

    if (time.current >= end && time.current - delta < end) {
      onComplete?.();
    }
  };

  const animateThreadsSpawn = (delta: number, onComplete?: () => void) => {
    if (!threadsRef.current) return;

    const duration = 1; //sec
    const start = 2;
    const end = start + duration;

    if (time.current < start) return;
    if (time.current - delta >= end) return;

    const rawProgress = Math.min((time.current - start) / duration, 1.0);
    const progress = easeOutExpo(rawProgress);
    threadsRef.current.traverse((child) => {
      //@ts-ignore
      if (child.material) {
        //@ts-ignore
        child.material.opacity = progress;
      }
    });
    if (time.current >= end && time.current - delta < end) {
      onComplete?.();
    }
  };

  useFrame((_, delta) => {
    time.current += delta;
    animateKnotsSpawn(delta);
    animateThreadsSpawn(delta, () => {
      onReady?.();
    });
  });

  return {
    knotsRef,
    knotsData,
    threadsRef,
    threadsData,
  };
};
