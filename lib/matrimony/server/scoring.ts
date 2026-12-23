import "server-only";
import { COMPATIBILITY_QUESTIONS, PERSONALITY_QUESTIONS, type Question } from "../questions";
import type { MatchQuality } from "../types";

/*
 * How both tests are scored, ported from Qoupled. Customers must never learn
 * which personality system is used, so codes like these stay on the server.
 * Only describePersonality() and the percentages may be shown.
 */

/** question id -> chosen option id */
export type Answers = Record<number, number>;

/** Personality option id -> letter. */
const LETTERS: Record<number, string> = {
  1: "E", 2: "I", 3: "E", 4: "I", 5: "E", 6: "I", 7: "S", 8: "N",
  9: "S", 10: "N", 11: "S", 12: "N", 13: "T", 14: "F", 15: "T", 16: "F",
  17: "T", 18: "F", 19: "J", 20: "P", 21: "J", 22: "P", 23: "J", 24: "P",
};

/** Compatibility option id -> points. */
const POINTS: Record<number, number> = {
  1: 4, 2: 3, 3: 2, 4: 1, 5: 4, 6: 3, 7: 2, 8: 1, 9: 4, 10: 3, 11: 2, 12: 1,
  13: 4, 14: 3, 15: 2, 16: 1, 17: 4, 18: 3, 19: 2, 20: 1, 21: 4, 22: 3, 23: 2, 24: 1,
  25: 4, 26: 3, 27: 2, 28: 1, 29: 4, 30: 3, 31: 2, 32: 1, 33: 4, 34: 3, 35: 2, 36: 1,
  37: 4, 38: 3, 39: 2, 40: 1, 41: 4, 42: 3, 43: 2, 44: 1, 45: 4, 46: 3, 47: 2, 48: 1,
  49: 4, 50: 3, 51: 2, 52: 1, 53: 4, 54: 3, 55: 2, 56: 1, 57: 4, 58: 3, 59: 2, 60: 1,
  61: 4, 62: 3, 63: 2, 64: 1, 65: 4, 66: 3, 67: 2, 68: 1, 69: 4, 70: 3, 71: 2, 72: 1,
  73: 4, 74: 3, 75: 2, 76: 1, 77: 4, 78: 3, 79: 2, 80: 1, 81: 4, 82: 3, 83: 2, 84: 1,
  85: 4, 86: 3, 87: 2, 88: 1, 89: 4, 90: 3, 91: 2, 92: 1, 93: 4, 94: 3, 95: 2, 96: 1,
  97: 4, 98: 3, 99: 2, 100: 1,
};

const PARTS = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
  [10, 11, 12],
];

const complete = (questions: Question[], answers: Answers) =>
  questions.every((q) => q.options.some((o) => o.id === answers[q.id]));

/** The most frequent letter in each part wins. Three questions a part, so there is never a tie. */
export function personalityType(answers: Answers): string | null {
  if (!complete(PERSONALITY_QUESTIONS, answers)) return null;
  return PARTS.map((part) => {
    const letters = part.map((question) => LETTERS[answers[question]]);
    return letters.find((letter) => letters.filter((other) => other === letter).length > 1);
  }).join("");
}

/** The points for questions 1 to 25 as one string, such as "4432…". */
export function compatibilityPoints(answers: Answers): string | null {
  if (!complete(COMPATIBILITY_QUESTIONS, answers)) return null;
  return COMPATIBILITY_QUESTIONS.map((q) => POINTS[answers[q.id]]).join("");
}

/** Order matters: first is strongest. */
const BEST_WITH: Record<string, string[]> = {
  INTJ: ["ENFP", "ENTP", "INFJ", "INFP"],
  INTP: ["ENFJ", "ENTJ", "INFJ", "INTJ"],
  ENTJ: ["INFP", "INTP", "ENFJ", "ENTP"],
  ENTP: ["INFJ", "INTJ", "ENFJ", "ENTJ"],
  INFJ: ["ENFP", "ENTP", "INTJ", "INTP"],
  INFP: ["ENFJ", "ENTJ", "INTJ", "ENTP"],
  ENFJ: ["INFP", "ISFP", "INTP", "INFJ"],
  ENFP: ["INTJ", "INFJ", "ENTJ", "ENFJ"],
  ISTJ: ["ESFP", "ESTP", "ISFJ", "ISTP"],
  ISFJ: ["ESFP", "ESTP", "ISTJ", "ISFP"],
  ESTJ: ["ISFP", "ISTP", "ISTJ", "ESFJ"],
  ESFJ: ["ISFP", "ISTP", "ISTJ", "ESTJ"],
  ISTP: ["ESFJ", "ESTJ", "ISFJ", "ISTJ"],
  ISFP: ["ESFJ", "ESTJ", "ENFJ", "ESFP"],
  ESTP: ["ISFJ", "ISTJ", "ESFP", "ISTP"],
  ESFP: ["ISTJ", "ISFJ", "ESTP", "ISFP"],
};

function personalityScore(mine: string, theirs: string): number {
  const index = (BEST_WITH[mine] ?? []).indexOf(theirs);
  if (index >= 0) return Math.max(70, 95 - index * 5);
  const shared = [0, 1, 2, 3].filter((i) => mine[i] === theirs[i]).length;
  return Math.max(40, 50 + shared * 10);
}

const DESCRIPTIONS: Record<string, { title: string; summary: string }> = {
  INTJ: { title: "The long-range planner", summary: "You think ahead, set high standards and like a clear reason behind every decision." },
  INTP: { title: "The curious thinker", summary: "You enjoy working things out for yourself and need quiet time to follow an idea to its end." },
  ENTJ: { title: "The steady leader", summary: "You take charge naturally, plan boldly and say what you mean." },
  ENTP: { title: "The lively questioner", summary: "You love new ideas and good debate, and you rarely see only one way forward." },
  INFJ: { title: "The thoughtful guide", summary: "You notice what people feel, hold firm convictions and care about living by them." },
  INFP: { title: "The quiet idealist", summary: "You are led by your values, loyal to a few close people and moved by meaning over status." },
  ENFJ: { title: "The encourager", summary: "You bring out the best in others and keep a family or a team moving together." },
  ENFP: { title: "The warm explorer", summary: "You meet people easily, see possibilities everywhere and want life to feel meaningful." },
  ISTJ: { title: "The dependable one", summary: "You keep your word, respect how things are done and finish what you start." },
  ISFJ: { title: "The careful helper", summary: "You remember the small things, look after people quietly and value a settled home." },
  ESTJ: { title: "The organiser", summary: "You like order, make practical decisions and see that responsibilities are met." },
  ESFJ: { title: "The host", summary: "You keep people close, put family first and make others feel at home." },
  ISTP: { title: "The practical fixer", summary: "You stay calm, learn by doing and prefer solving a problem to discussing it." },
  ISFP: { title: "The gentle maker", summary: "You are easygoing and observant, and show care through what you do." },
  ESTP: { title: "The doer", summary: "You act quickly, read a room well and enjoy life as it comes." },
  ESFP: { title: "The bright spirit", summary: "You bring energy and generosity, and you would rather share a moment than plan it." },
};

/** Plain words for a person. The only personality wording that may be shown. */
export const describePersonality = (type: string) => DESCRIPTIONS[type];

/** Groups the 25 questions so a score can be explained, not only shown. */
const AREAS = [
  { label: "Faith and values", questions: [1, 2, 3] },
  { label: "Talking things through", questions: [20, 22, 23] },
  { label: "Family and children", questions: [15, 16, 17] },
  { label: "Home life", questions: [4, 6, 14] },
  { label: "Time together", questions: [7, 8, 9, 10, 19] },
  { label: "Money and career", questions: [5, 11, 12, 13] },
  { label: "Love and affection", questions: [18, 21] },
  { label: "Growth and change", questions: [24, 25] },
];
const ALL = COMPATIBILITY_QUESTIONS.map((q) => q.id);

/** Each question gives 4 minus the difference in points. */
function closeness(mine: string, theirs: string, questions: number[]) {
  const total = questions.reduce((sum, q) => sum + 4 - Math.abs(Number(mine[q - 1]) - Number(theirs[q - 1])), 0);
  return Math.round((total / (questions.length * 4)) * 100);
}

const QUESTION_OF = new Map(COMPATIBILITY_QUESTIONS.flatMap((q) => q.options.map((o) => [o.id, q.id] as const)));

/** True when the other person chose an answer that is a deal-breaker for this one. */
const clashes = (dealbreakers: number[], points: string) =>
  dealbreakers.some((option) => {
    const question = QUESTION_OF.get(option);
    return !!question && Number(points[question - 1]) === POINTS[option];
  });

export interface TestResult {
  type: string;
  points: string;
  dealbreakers: number[];
}

export interface Score {
  overall: number;
  quality: MatchQuality;
  personality: number;
  compatibility: number;
  areas: { label: string; score: number }[];
}

/**
 * Both tests are mandatory, so both count equally. Qoupled uses one or the
 * other and has no combined score: the equal split is this platform's own rule.
 */
const PERSONALITY_WEIGHT = 0.5;

/**
 * Null when either person gave an answer the other marked as a deal-breaker: those
 * two are never matched. Qoupled only lowers the score, this is our own rule.
 */
export function scoreMatch(mine: TestResult, theirs: TestResult): Score | null {
  if (clashes(mine.dealbreakers, theirs.points) || clashes(theirs.dealbreakers, mine.points)) return null;
  const personality = personalityScore(mine.type, theirs.type);
  const compatibility = closeness(mine.points, theirs.points, ALL);
  const overall = Math.round(personality * PERSONALITY_WEIGHT + compatibility * (1 - PERSONALITY_WEIGHT));
  return {
    overall,
    quality: overall >= 80 ? "exceptional" : overall >= 60 ? "great" : "good",
    personality,
    compatibility,
    areas: AREAS.map((area) => ({ label: area.label, score: closeness(mine.points, theirs.points, area.questions) })),
  };
}
