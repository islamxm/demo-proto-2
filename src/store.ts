import { create } from "zustand";
import type { Store as StoreState } from "./types";
import { mockStore } from "./mock";

export type StoreActions = {
  setActiveKnotId: (id: string | null) => void;
  setActiveThreads: (threads: Array<string>) => void;
  setActiveChapterId: (id: string) => void;
  clearSelection: () => void;
  setStoreState: (state: Partial<StoreState>) => void;
};

export type Store = StoreState & StoreActions;

export const initialStoreState: StoreState = {
  book: mockStore.book,
  chapters: mockStore.chapters,
  knots: mockStore.knots,
  threads: mockStore.threads,
  selection: {
    activeKnotId: null,
    activeThreads: [],
    activeChapterId: "ch_1",
  },
};

export const useStore = create<Store>((set) => ({
  ...initialStoreState,

  setActiveKnotId: (id) =>
    set((state) => ({
      selection: {
        ...state.selection,
        activeKnotId: id,
      },
    })),

  setActiveThreads: (threads) =>
    set((state) => ({
      selection: {
        ...state.selection,
        activeThreads: threads,
      },
    })),

  setActiveChapterId: (id) =>
    set((state) => ({
      selection: {
        ...state.selection,
        activeChapterId: id,
      },
    })),

  clearSelection: () =>
    set((state) => ({
      selection: {
        ...state.selection,
        activeKnotId: null,
        activeThread: null,
      },
    })),

  setStoreState: (newState) =>
    set((state) => ({
      ...state,
      ...newState,
    })),
}));
