export const THREAD_RELATIONS = [
  {
    from: "character",
    to: "character",
    relations: [
      { type: "loves", symmetric: false },
      { type: "opposes", symmetric: false },
      { type: "mentor", symmetric: false },
      { type: "co_occurs", symmetric: true },
      { type: "family", symmetric: true },
    ] as const,
  },
  {
    from: "character",
    to: "theme",
    relations: [
      { type: "embodies", symmetric: false },
      { type: "seeks", symmetric: false },
      { type: "rejects", symmetric: false },
    ] as const,
  },
  {
    from: "character",
    to: "place",
    relations: [
      { type: "present_at", symmetric: false },
      { type: "origin", symmetric: false },
    ] as const,
  },
  {
    from: "character",
    to: "event",
    relations: [
      { type: "causes", symmetric: false },
      { type: "affected_by", symmetric: false },
      { type: "participates", symmetric: true },
    ] as const,
  },
  {
    from: "theme",
    to: "theme",
    relations: [
      { type: "amplifies", symmetric: false },
      { type: "opposes_theme", symmetric: true },
    ] as const,
  },
  {
    from: "event",
    to: "theme",
    relations: [{ type: "manifests", symmetric: false }] as const,
  },
] as const;

export type Book = {
  id: string;
  title: string;
  wordsCount: number;
  authors: Array<string>;
  genres: Array<string>;
  chapters: Array<Chapter>;
  knots: Array<Knot>;
  threads: Array<Thread>;
};

export type Chapter = {
  id: string;
  title: string;
  summary: string;
};

export type KnotType = "character" | "theme" | "place" | "event" | "symbol";

export type ThreadType =
  (typeof THREAD_RELATIONS)[number]["relations"][number]["type"];

export type TimelineMap<Data> = Record<string, Data>;

export type KnotSnapshot = {
  weight: number;
  mentions: number;
  summary: string;
};

export type ThreadSnapshot = {
  type: ThreadType;
  weight: number;
  summary: string;
};

export type Knot = {
  id: string;
  bookId: string;
  chapters: Array<string>;
  peakChapter: string;
  label: string;
  type: KnotType;
  timeline: TimelineMap<KnotSnapshot>;
};

export type Thread = {
  id: string;
  fromKnotId: string;
  toKnotId: string;
  timeline: TimelineMap<ThreadSnapshot>;
};

export type KnotsMap = Record<string, Knot>;
export type ThreadMap = Record<string, Thread>;

export type Store = {
  book: Omit<Book, "chapters" | "knots" | "threads">;
  chapters: Array<Chapter>;
  knots: KnotsMap;
  threads: ThreadMap;
  selection: {
    activeKnotId: string | null;
    activeThreads: Array<string>;
    activeChapterId: string;
  };
};

export const KNOT_COLORS: Record<KnotType, string> = {
  character: "#F3C1B4",
  theme: "#D4C4E7",
  place: "#C1D7C4",
  event: "#EAD1A8",
  symbol: "#B8DCE7",
};

// export const SCENE_BG = "#302d2d";
// export const SCENE_BG = "#6a5b5b";
// export const SCENE_BG = "#242129";
// export const SCENE_BG = "#bcafa6";
export const SCENE_BG = "#1C2229";
export const THREAD_COLOR = "#62615c";
export const THREAD_ACTIVE_COLOR = "#E2DFD2";
