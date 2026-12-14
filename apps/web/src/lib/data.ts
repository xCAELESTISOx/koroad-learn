import courseJson from "../data/course.json";
import metaJson from "../data/meta.json";
import questionsJson from "../data/questions.json";
import type { Block, Meta, Question } from "./types";

// The whole bank ships inside the bundle: it is small (text only, pictures load from /img), and
// being part of the build means the service worker caches it with the app, so it works offline.

export const QUESTIONS = questionsJson as unknown as Question[];
export const META = metaJson as unknown as Meta;
/** The course: blocks of topics, each with a lesson and its questions (content/scripts/build_course.py). */
export const COURSE = courseJson as unknown as Block[];

export const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));
export const QUESTION_IDS = QUESTIONS.map((q) => q.id);
