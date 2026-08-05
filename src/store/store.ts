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
  book: {
    id: "jonathan_livingston_seagull",
    title: "Чайка по имени Джонатан Ливингстон",
    genres: ["Философская притча", "Художественная литература"],
    authors: ["Ричард Бах"],
    chapters: [
      {
        id: "ch_1",
        index: 1,
        title: "Часть первая",
      },
      {
        id: "ch_2",
        index: 2,
        title: "Часть вторая",
      },
      {
        id: "ch_3",
        index: 3,
        title: "Часть третья",
      },
    ],
  },
  current: {
    chapterId: "ch_1",
    knots: {
      char_jonathan: {
        id: "char_jonathan",
        type: "character",
        label: "Джонатан Ливингстон",
        weight: 1.0,
        summary:
          "Молодой чайка-изгой, увлеченный изучением пределов скорости и техники полета.",
        mentions: 48,
      },
      char_flock: {
        id: "char_flock",
        type: "character",
        label: "Стая чаек",
        weight: 0.7,
        summary:
          "Консервативное сообщество, рассматривающее полет исключительно как средство добычи пищи.",
        mentions: 22,
      },
      char_elder: {
        id: "char_elder",
        type: "character",
        label: "Старейшина",
        weight: 0.5,
        summary:
          "Глава Совета Стаи, выносящий решение об изгнании Джонатана за нарушение традиций.",
        mentions: 6,
      },
      theme_perfection: {
        id: "theme_perfection",
        type: "theme",
        label: "Совершенство и свобода",
        weight: 0.9,
        summary:
          "Идея о том, что полет — это высшее искусство и смысл существования.",
        mentions: 18,
      },
      theme_conformity: {
        id: "theme_conformity",
        type: "theme",
        label: "Конформизм и выживание",
        weight: 0.8,
        summary:
          "Принцип Стаи: жить ради еды, соблюдать правила и не выделяться.",
        mentions: 15,
      },
      place_far_cliffs: {
        id: "place_far_cliffs",
        type: "place",
        label: "Далёкие Скалы",
        weight: 0.6,
        summary:
          "Уединенная локация, куда отправляется Джонатан после изгнания из Стаи.",
        mentions: 8,
      },
      event_breakthrough_flight: {
        id: "event_breakthrough_flight",
        type: "event",
        label: "Рекордное пике",
        weight: 0.85,
        summary:
          "Ночной полет и преодоление скорости в 214 миль в час с выравниванием у самой воды.",
        mentions: 12,
      },
      event_exile: {
        id: "event_exile",
        type: "event",
        label: "Изгнание из Стаи",
        weight: 0.95,
        summary:
          "Официальный позорный суд Советников и изгнание Джонатана на Далёкие Скалы.",
        mentions: 10,
      },
    },
    threads: {
      th_jonathan_flock: {
        id: "th_jonathan_flock",
        type: "opposes",
        label: "Конфликт интересов",
        weight: 0.9,
        fromKnotId: "char_jonathan",
        toKnotId: "char_flock",
      },
      th_elder_jonathan: {
        id: "th_elder_jonathan",
        type: "opposes",
        label: "Осуждение и приговор",
        weight: 0.85,
        fromKnotId: "char_elder",
        toKnotId: "char_jonathan",
      },
      th_jonathan_perfection: {
        id: "th_jonathan_perfection",
        type: "seeks",
        label: "Стремление к мастерству",
        weight: 1.0,
        fromKnotId: "char_jonathan",
        toKnotId: "theme_perfection",
      },
      th_flock_conformity: {
        id: "th_flock_conformity",
        type: "embodies",
        label: "Следование традициям",
        weight: 0.8,
        fromKnotId: "char_flock",
        toKnotId: "theme_conformity",
      },
      th_perfection_conformity: {
        id: "th_perfection_conformity",
        type: "opposes_theme",
        label: "Идеологическое противоречие",
        weight: 0.9,
        fromKnotId: "theme_perfection",
        toKnotId: "theme_conformity",
      },
      th_jonathan_cliffs: {
        id: "th_jonathan_cliffs",
        type: "present_at",
        label: "Пребывание в изгнании",
        weight: 0.7,
        fromKnotId: "char_jonathan",
        toKnotId: "place_far_cliffs",
      },
      th_jonathan_breakthrough: {
        id: "th_jonathan_breakthrough",
        type: "causes",
        label: "Совершение рекорда",
        weight: 0.95,
        fromKnotId: "char_jonathan",
        toKnotId: "event_breakthrough_flight",
      },
      th_jonathan_exile: {
        id: "th_jonathan_exile",
        type: "affected_by",
        label: "Принятие наказания",
        weight: 0.9,
        fromKnotId: "char_jonathan",
        toKnotId: "event_exile",
      },
      th_exile_conformity: {
        id: "th_exile_conformity",
        type: "manifests",
        label: "Проявление законов Стаи",
        weight: 0.85,
        fromKnotId: "event_exile",
        toKnotId: "theme_conformity",
      },
    },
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
