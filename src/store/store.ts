import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { BookMeta, Knot, Thread } from "../types";

type BookState = BookMeta | null;

export type CurrentState = {
  chapterId: string | null;
  knots: Record<string, Knot>;
  threads: Record<string, Thread>;
  selectedKnotId: string | null;
  selectedThreadIds: Array<string>;
};

type SettingsState = {
  isUIOverlayVisible: boolean;
  isControlsLocked: boolean;
  isLabelsVisible: boolean;
  isGraphSimulationReady: boolean;
};

type Store = {
  book: BookState;
  current: CurrentState;
  settings: SettingsState;
};

const initialStore: Store = {
  book: null,
  current: {
    chapterId: null,
    knots: {},
    threads: {},
    selectedKnotId: null,
    selectedThreadIds: [],
  },
  settings: {
    isUIOverlayVisible: true,
    isControlsLocked: true,
    isLabelsVisible: true,
    isGraphSimulationReady: false,
  },
};

export const useStore = create<Store>()(immer((_set, _get) => initialStore));
