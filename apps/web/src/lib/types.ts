// Content types. The data is built by content/scripts/build.py and build_course.py from the official question bank
// (see docs/CONTENT.md); the app only reads it.

/** How a question is asked in the official bank. */
export type Kind = "text" | "sign" | "photo" | "illust" | "video";

export interface Localized {
  /** Question text. */
  q: string;
  /** Answer options, in the bank's order. */
  opts: string[];
  /** Situation notes printed next to a picture ("편도 2차로의 교차로"). */
  notes?: string[];
  /** Explanation (해설). */
  exp?: string;
}

export interface Question {
  /** Stable id, "q" + the bank number: "q0001". */
  id: string;
  /** Number in the official bank. */
  no: number;
  kind: Kind;
  /** Picture for sign, photo and illustration questions, relative to the app. */
  img?: string;
  /** Korean, verbatim from the bank. */
  ko: Localized;
  /** Russian translation, made and checked separately from the Korean. */
  ru: Localized;
  /** Indexes of the correct options (0-based). Two for 5지2답 / 4지2답 questions. */
  ans: number[];
  /** Where in the source document it is. */
  src: { page?: number };
  /** Set when the independent check found something to look at; the Korean text is authoritative. */
  flag?: string;
  /** About the source itself, e.g. two answers in the key though the question doesn't say "2가지". */
  srcNote?: string;
}

/** One rule of a lesson, with the bank questions it was written from (and checked against). */
export interface Point {
  t: string;
  src: number[];
}

/** A lesson card: a few related rules, the Korean terms the exam uses for them, maybe a picture. */
export interface LessonCard {
  title: string;
  /** Why the rule exists, or a way to remember it. */
  why?: string;
  points: Point[];
  terms?: { ko: string; ru: string }[];
  img?: string;
}

export interface Topic {
  id: string;
  title: string;
  /** Korean name of the subject, as the exam words it. */
  ko: string;
  intro: string;
  cards: LessonCard[];
  /** Question ids of the topic, in bank order. */
  qs: string[];
}

export interface Block {
  id: string;
  title: string;
  topics: Topic[];
}

export interface ExamConfig {
  count: number;
  minutes: number;
  pass: number;
  /** How many questions of each kind an exam has. */
  mix: Partial<Record<Kind, number>>;
  /** Points per question; 2-answer text questions are worth more, hence the separate key. */
  points: Partial<Record<Kind | "text2", number>>;
  note?: string;
}

export interface Meta {
  version: string;
  source: {
    title: string;
    short: string;
    publisher: string;
    effective: string;
    url: string;
    method: string;
    flagged?: number;
    /** Questions left out (video questions need the video from the KoROAD site). */
    skipped?: string;
  };
  exam: ExamConfig;
  kinds: Record<Kind, string>;
}
