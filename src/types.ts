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
    from: "character",
    to: "symbol",
    relations: [
      { type: "associated_with", symmetric: false },
      { type: "possesses", symmetric: false },
    ] as const,
  },
  {
    from: "symbol",
    to: "theme",
    relations: [{ type: "represents", symmetric: false }] as const,
  },
  {
    from: "symbol",
    to: "place",
    relations: [{ type: "located_at", symmetric: false }] as const,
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
  {
    from: "event",
    to: "place",
    relations: [{ type: "occurs_at", symmetric: false }] as const,
  },
  {
    from: "event",
    to: "event",
    relations: [
      { type: "triggers", symmetric: false },
      { type: "precedes", symmetric: false },
    ] as const,
  },
  {
    from: "place",
    to: "place",
    relations: [
      { type: "contains", symmetric: false },
      { type: "adjacent_to", symmetric: true },
    ] as const,
  },
] as const;

export type KnotType = "character" | "theme" | "place" | "event" | "symbol";
export type ThreadType =
  (typeof THREAD_RELATIONS)[number]["relations"][number]["type"];

//book-meta.json
export type BookMeta = {
  id: string;
  title: string;
  genres: Array<string>;
  authors: Array<string>;
  chapters: Array<{
    id: string;
    index: number;
    title: string;
  }>;
};

//chapter-[id].json
export type Chapter = {
  id: string;
  index: number;
  summary: string;
  knots: Array<Knot>;
  threads: Array<Thread>;
};

export type Knot = {
  id: string;
  type: KnotType;
  label: string;
  weight: number;
  summary: string;
  mentions: number;
};

export type Thread = {
  id: string;
  type: ThreadType;
  label: string;
  weight: number;
  fromKnotId: string;
  toKnotId: string;
};
