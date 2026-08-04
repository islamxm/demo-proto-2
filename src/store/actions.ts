import { useStore, type CurrentState } from "./store";

const { setState, getState } = useStore;

export const initializeBook = (book: any) => {
  setState((s) => {
    s.book = book;
  });
};

export const changeChapter = (
  chapterData: Pick<CurrentState, "chapterId" | "knots" | "threads">,
) => {
  setState((s) => {
    s.current = {
      ...chapterData,
      selectedKnotId: null,
      selectedThreadIds: [],
    };
  });
};

export const selectKnot = (knotId: string | null) => {
  setState((s) => {
    s.current.selectedKnotId = knotId;
    s.current.selectedThreadIds = [];
  });
};

export const focusKnot = (knotId: string | null) => {
  
};
