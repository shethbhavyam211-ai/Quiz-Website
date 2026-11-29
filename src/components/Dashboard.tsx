/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { BookOpen, Clock, Award, Play } from "lucide-react";
import { Quiz } from "../types";

interface DashboardProps {
  quizzes: Quiz[];
  onStartQuiz: (quizId: string) => void;
}

interface AttemptRecord {
  scoreText: string | null;
  timeText: string | null;
}

export default function Dashboard({ quizzes, onStartQuiz }: DashboardProps) {
  const [attempts, setAttempts] = useState<Record<string, AttemptRecord>>({});

  useEffect(() => {
    // Load score history from localStorage
    const records: Record<string, AttemptRecord> = {};
    quizzes.forEach((quiz) => {
      const score = localStorage.getItem(`bytestart_score_${quiz.id}`);
      const time = localStorage.getItem(`bytestart_time_${quiz.id}`);
      records[quiz.id] = {
        scoreText: score,
        timeText: time,
      };
    });
    setAttempts(records);
  }, [quizzes]);

  const clearHistory = (quizId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to clear your high score for this quiz?")) {
      localStorage.removeItem(`bytestart_score_${quizId}`);
      localStorage.removeItem(`bytestart_time_${quizId}`);
      setAttempts((prev) => ({
        ...prev,
        [quizId]: { scoreText: null, timeText: null },
      }));
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8 md:py-12">
      {/* Hero Header */}
      <div className="text-center mb-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="inline-flex items-center justify-center gap-3 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-full text-indigo-700 text-sm font-semibold mb-4"
        >
          <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
          Absolute Beginners Platform
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold font-display text-[#1A1A2E] tracking-tight mb-4"
        >
          ByteStart <span className="inline-block hover:scale-110 transition-transform duration-200">🖥️</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg md:text-xl text-[#1A1A2E]/80 max-w-xl mx-auto font-sans font-medium"
        >
          Bite-sized quizzes and assessments for absolute beginners learning computer basics.
        </motion.p>
      </div>

      {/* Grid Section */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl md:text-2xl font-bold font-display text-[#1A1A2E]">
            Available Quizzes
          </h2>
          <span className="text-sm font-mono text-slate-500 bg-white/85 px-3 py-1 rounded-full border border-slate-100">
            {quizzes.length} {quizzes.length === 1 ? "Quiz" : "Quizzes"} Loaded
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {quizzes.map((quiz, index) => {
            const easyCount = quiz.questions.filter((q) => q.difficulty === "easy").length;
            const mediumCount = quiz.questions.filter((q) => q.difficulty === "medium").length;
            const hardCount = quiz.questions.filter((q) => q.difficulty === "hard").length;
            const attempt = attempts[quiz.id];

            return (
              <motion.div
                key={quiz.id}
                id={`quiz-card-${quiz.id}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
                onClick={() => onStartQuiz(quiz.id)}
                className="group relative bg-white border border-[#3B5BDB]/10 rounded-[14px] p-6 md:p-8 shadow-[0_4px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_32px_rgba(59,91,219,0.12)] hover:border-[#3B5BDB]/25 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onStartQuiz(quiz.id);
                  }
                }}
              >
                <div>
                  {/* Top row: Icon & Time limit */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="text-4xl p-3 bg-[#F0F4FF] rounded-[14px] group-hover:scale-110 transition-transform duration-200">
                      {quiz.icon}
                    </div>
                    <div className="flex items-center gap-1.5 bg-[#F0F4FF] text-[#3B5BDB] px-3.5 py-1.5 rounded-full text-xs font-semibold font-mono">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{quiz.timeLimitMinutes} min</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold font-display text-[#1A1A2E] leading-snug group-hover:text-[#3B5BDB] transition-colors duration-200 mb-3">
                    {quiz.title}
                  </h3>

                  {/* Question stats */}
                  <div className="flex items-center gap-2 text-slate-600 text-sm mb-4">
                    <BookOpen className="w-4 h-4 text-slate-400" />
                    <span className="font-medium">{quiz.questions.length} friendly questions</span>
                  </div>

                  {/* Difficulty pills count */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {easyCount > 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#D3F9D8] text-[#2B8A3E]">
                        🟢 {easyCount} Easy
                      </span>
                    )}
                    {mediumCount > 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold badge-medium">
                        🟡 {mediumCount} Medium
                      </span>
                    )}
                    {hardCount > 0 && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FFE3E3] text-[#C92A2A]">
                        🔴 {hardCount} Hard
                      </span>
                    )}
                  </div>
                </div>

                {/* Score badge / Action Area */}
                <div className="border-t border-slate-100 pt-5 mt-auto flex flex-col gap-4">
                  {attempt && attempt.scoreText ? (
                    <div className="flex items-center justify-between bg-emerald-50 border border-emerald-100 rounded-[12px] p-3 text-emerald-900">
                      <div className="flex items-center gap-2">
                        <Award className="w-5 h-5 text-emerald-600 shrink-0" />
                        <div className="text-xs">
                          <p className="font-semibold text-emerald-800">Last Attempt</p>
                          <p className="text-emerald-700/90">
                            Score: <span className="font-bold">{attempt.scoreText}</span>
                            {attempt.timeText && (
                              <span> • {attempt.timeText}</span>
                            )}
                          </p>
                        </div>
                      </div>
                      <button
                        id={`clear-quiz-${quiz.id}`}
                        onClick={(e) => clearHistory(quiz.id, e)}
                        className="text-xs font-medium text-emerald-700 hover:text-red-600 bg-emerald-100 hover:bg-red-50 p-1.5 px-2.5 rounded-md transition-colors duration-200"
                        title="Clear score history"
                      >
                        Reset
                      </button>
                    </div>
                  ) : null}

                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-[#3B5BDB] flex items-center gap-1 group-hover:translate-x-1.5 transition-transform duration-200">
                      Start Quiz <Play className="w-4 h-4 fill-current" />
                    </span>
                    <span className="text-slate-400 text-xs">No prior experience needed</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Helpful Learner Guidance */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="bg-slate-50 border border-slate-200/60 rounded-[14px] p-6 text-center max-w-3xl mx-auto"
      >
        <h4 className="font-semibold text-[#1A1A2E] mb-1 font-display">💡 Pro-Tip for Complete Beginners:</h4>
        <p className="text-sm text-slate-600 font-sans">
          Take your time reading each question! You can lock in your answer to immediately see a friendly explanation of why it is correct. High scores are automatically saved, and you can retry as many times as you like.
        </p>
      </motion.div>
    </div>
  );
}
