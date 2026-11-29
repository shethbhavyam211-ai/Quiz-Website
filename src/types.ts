/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  difficulty: "easy" | "medium" | "hard";
  question: string;
  options: string[];
  correct: number;
  rationale: string;
}

export interface Quiz {
  id: string;
  title: string;
  icon: string;
  timeLimitMinutes: number;
  questions: Question[];
}

export interface QuizAttempt {
  quizId: string;
  score: number;
  totalQuestions: number;
  timeTakenSeconds: number;
  timedOut: boolean;
  answers: (number | null)[];
  date: string;
}
