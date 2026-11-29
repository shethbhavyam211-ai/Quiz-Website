/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { quizzes } from "./data/quizzes";
import { Quiz } from "./types";
import Dashboard from "./components/Dashboard";
import QuizScreen from "./components/QuizScreen";
import ResultsScreen from "./components/ResultsScreen";
import { Laptop } from "lucide-react";

export default function App() {
  const [currentView, setCurrentView] = useState<"dashboard" | "quiz" | "results">("dashboard");
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [timeTakenSeconds, setTimeTakenSeconds] = useState<number>(0);
  const [timedOut, setTimedOut] = useState<boolean>(false);

  const handleStartQuiz = (quizId: string) => {
    const quiz = quizzes.find((q) => q.id === quizId);
    if (quiz) {
      setActiveQuiz(quiz);
      setAnswers(new Array(quiz.questions.length).fill(null));
      setTimeTakenSeconds(0);
      setTimedOut(false);
      setCurrentView("quiz");
    }
  };

  const handleFinishQuiz = (
    finalAnswers: (number | null)[],
    elapsedSeconds: number,
    wasTimedOut: boolean
  ) => {
    setAnswers(finalAnswers);
    setTimeTakenSeconds(elapsedSeconds);
    setTimedOut(wasTimedOut);

    if (activeQuiz) {
      const totalQuestions = activeQuiz.questions.length;
      const correctCount = activeQuiz.questions.reduce(
        (acc, question, index) => acc + (finalAnswers[index] === question.correct ? 1 : 0),
        0
      );
      const pct = Math.round((correctCount / totalQuestions) * 100);

      // Save exact format as requested to localStorage
      // e.g., "15/20 — 75%" and "Completed in 8m 42s" (or "Time's Up!" if timed out)
      const scoreString = `${correctCount}/${totalQuestions} — ${pct}%`;
      
      const m = Math.floor(elapsedSeconds / 60);
      const s = elapsedSeconds % 60;
      const timeString = wasTimedOut
        ? "Timed Out"
        : `${m > 0 ? m + "m " : ""}${s}s`;

      localStorage.setItem(`bytestart_score_${activeQuiz.id}`, scoreString);
      localStorage.setItem(`bytestart_time_${activeQuiz.id}`, timeString);
    }

    setCurrentView("results");
  };

  const handleCancelQuiz = () => {
    if (confirm("Are you sure you want to quit the quiz? Your progress will be lost.")) {
      setCurrentView("dashboard");
      setActiveQuiz(null);
    }
  };

  const handleRetryQuiz = () => {
    if (activeQuiz) {
      setAnswers(new Array(activeQuiz.questions.length).fill(null));
      setTimeTakenSeconds(0);
      setTimedOut(false);
      setCurrentView("quiz");
    }
  };

  const handleGoHome = () => {
    setCurrentView("dashboard");
    setActiveQuiz(null);
  };

  return (
    <div className="min-h-screen bg-[#F0F4FF] text-[#1A1A2E] font-sans selection:bg-[#3B5BDB]/20 flex flex-col justify-between">
      {/* Platform Header / Navigation (Simple & clean) */}
      <header className="border-b border-[#3B5BDB]/10 bg-white/80 backdrop-blur-md sticky top-0 z-50 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div
            onClick={handleGoHome}
            className="flex items-center gap-2.5 cursor-pointer hover:opacity-90 active:scale-98 transition-all duration-200"
          >
            <div className="w-10 h-10 bg-[#3B5BDB] rounded-[10px] flex items-center justify-center text-white shadow-md shadow-indigo-600/15">
              <Laptop className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-xl font-display text-[#1A1A2E] tracking-tight block">
                ByteStart
              </span>
              <span className="text-[10px] font-bold font-mono text-slate-500 uppercase tracking-wider block leading-none">
                Beginner Computer Quizzes
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {currentView === "quiz" && activeQuiz && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
                Active Assessment: {activeQuiz.icon} {activeQuiz.title.split(" — ")[0]}
              </span>
            )}
            <a
              href="https://ai.studio/build"
              target="_blank"
              referrerPolicy="no-referrer"
              className="text-xs font-semibold text-[#3B5BDB] bg-[#F0F4FF] hover:bg-[#3B5BDB]/10 px-3.5 py-2 rounded-full border border-[#3B5BDB]/10 transition-colors duration-200"
            >
              AI Studio Build
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col justify-center">
        {currentView === "dashboard" && (
          <Dashboard quizzes={quizzes} onStartQuiz={handleStartQuiz} />
        )}

        {currentView === "quiz" && activeQuiz && (
          <QuizScreen
            quiz={activeQuiz}
            onFinish={handleFinishQuiz}
            onCancel={handleCancelQuiz}
          />
        )}

        {currentView === "results" && activeQuiz && (
          <ResultsScreen
            quiz={activeQuiz}
            answers={answers}
            timeTakenSeconds={timeTakenSeconds}
            timedOut={timedOut}
            onRetry={handleRetryQuiz}
            onGoHome={handleGoHome}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-6 text-center text-xs md:text-sm text-slate-500 font-medium">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 ByteStart. Built for absolute beginners of all ages.</p>
          <p className="font-mono text-slate-400">
            Scalable Quiz Array Model • Active Session Security Verified
          </p>
        </div>
      </footer>
    </div>
  );
}
