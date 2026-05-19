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

//можно использовать в качестве json книги
export type Book = {
  id: string;
  title: string;
  wordsCount: number;
  authors: Array<string>;
  genres: Array<string>;
  chapters: Array<Chapter>;
  motes: Array<Mote>;
};

export type Chapter = {
  id: string;
  title: string;
};

export type MoteType = "character" | "theme" | "place" | "event" | "symbol";

export type ThreadType =
  (typeof THREAD_RELATIONS)[number]["relations"][number]["type"];

export type MoteSnapshot = {
  weight: number;
  mentions: number;
  summary: string;
}

export type Mote = {
  id: string;
  bookId: string;
  chapters: Array<string>;
  peakChapter: string;
  label: string;
  type: MoteType;
  timeline: Record<string, MoteSnapshot>
};

export type ThreadSnapshot = {
  type: ThreadType;
  weight: number;
  summary: string;
};
export type Thread = {
  id: string;
  formMoteId: string;
  toMoteId: string;
  timeline: Record<string, ThreadSnapshot>;
};

export type MotesMap = Record<string, Mote>;
export type ChaptersMap = Record<string, Chapter>;

export type Current = {
  chapterId: string;
  bookId: string;

  activeMoteId: string;

  motes: MotesMap;
  chapters: ChaptersMap;
};

export type Store = {
  book: Omit<Book, "chapters" | "motes">;
  chapters: Array<Chapter>;
  motes: MotesMap;
  selection: {
    activeMoteId: string | null;
    activeThread: { a: string; b: string } | null;
    activeChapterId: string;
  };
};
