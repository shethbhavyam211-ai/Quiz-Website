/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { RotateCcw, Home, Check, X, AlertTriangle, HelpCircle, Award, Clock } from "lucide-react";
import { Quiz, Question } from "../types";

interface ResultsScreenProps {
  quiz: Quiz;
  answers: (number | null)[];
  timeTakenSeconds: number;
  timedOut: boolean;
  onRetry: () => void;
  onGoHome: () => void;
}

export default function ResultsScreen({
  quiz,
  answers,
  timeTakenSeconds,
  timedOut,
  onRetry,
  onGoHome,
}: ResultsScreenProps) {
  const totalQuestions = quiz.questions.length;
  
  // Calculate raw score (how many indices match quiz.questions[i].correct)
  const correctCount = quiz.questions.reduce((acc, question, index) => {
    return acc + (answers[index] === question.correct ? 1 : 0);
  }, 0);

  const percentage = Math.round((correctCount / totalQuestions) * 100);

  // Animated Count-up score
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    if (correctCount === 0) {
      setAnimatedScore(0);
      return;
    }
    const duration = 800; // milliseconds
    const stepTime = Math.max(Math.floor(duration / correctCount), 25);
    let start = 0;
    const timer = setInterval(() => {
      start += 1;
      setAnimatedScore(start);
      if (start >= correctCount) {
        clearInterval(timer);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [correctCount]);

  // Format time taken
  const formatTimeTaken = (totalSeconds: number) => {
    const m = Math.floor(totalSeconds / 60);
    const s = totalSeconds % 60;
    if (m === 0) {
      return `${s}s`;
    }
    return `${m}m ${s}s`;
  };

  // Get performance assessment details
  const getPerformanceDetails = (pct: number) => {
    if (pct >= 90) {
      return {
        label: "Outstanding! 🏆",
        color: "text-emerald-700 bg-emerald-50 border-emerald-200",
        barColor: "bg-emerald-500",
        message: "You have a solid foundation in computer basics! Ready to move on to advanced topics.",
      };
    } else if (pct >= 75) {
      return {
        label: "Great Work! 🌟",
        color: "text-teal-700 bg-teal-50 border-teal-200",
        barColor: "bg-teal-500",
        message: "Excellent effort! You understand the key core ideas of computers and Windows.",
      };
    } else if (pct >= 50) {
      return {
        label: "Good Effort! 👍",
        color: "text-amber-700 bg-amber-50 border-amber-200",
        barColor: "bg-amber-500",
        message: "Nice try! Review the explanations below and try again to shoot for a higher score.",
      };
    } else {
      return {
        label: "Keep Practicing 💪",
        color: "text-rose-700 bg-rose-50 border-rose-200",
        barColor: "bg-rose-500",
        message: "No worries! Computer basics can be tricky at first. Practice makes perfect.",
      };
    }
  };

  const performance = getPerformanceDetails(percentage);

  // Difficulty badge styling helper
  const getDifficultyStyles = (difficulty: string) => {
    switch (difficulty) {
      case "easy":
        return { bg: "bg-[#D3F9D8]", text: "text-[#2B8A3E]", label: "🟢 Easy" };
      case "medium":
        return { bg: "badge-medium", text: "text-[#E67700]", label: "🟡 Medium" };
      case "hard":
        return { bg: "bg-[#FFE3E3]", text: "text-[#C92A2A]", label: "🔴 Hard" };
      default:
        return { bg: "bg-slate-150", text: "text-slate-700", label: difficulty };
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8 md:py-12">
      {/* ⏰ Time's Up Banner */}
      {timedOut && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border-2 border-[#FA5252]/40 rounded-[14px] p-5 mb-8 flex items-center gap-4 text-[#FA5252] shadow-sm"
        >
          <div className="p-3 bg-red-100 rounded-full shrink-0">
            <AlertTriangle className="w-6 h-6 animate-bounce" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg md:text-xl font-display">⏰ Time's Up!</h3>
            <p className="text-sm text-red-700/90 font-medium">
              You reached the {quiz.timeLimitMinutes}-minute limit! Any unanswered questions were automatically submitted as incorrect.
            </p>
          </div>
        </motion.div>
      )}

      {/* Score Overview Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="bg-white border border-slate-100 rounded-[14px] p-6 md:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.06)] text-center mb-10 flex flex-col items-center gap-6"
      >
        <span className="text-slate-400 font-bold uppercase tracking-wider text-xs font-mono">Quiz Results</span>
        
        {/* Animated Score Display */}
        <div className="relative flex items-center justify-center">
          {/* Circular progress path */}
          <svg className="w-32 h-32 md:w-40 md:h-40 transform -rotate-90">
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              className="stroke-slate-100 fill-none"
              strokeWidth="10"
            />
            <circle
              cx="50%"
              cy="50%"
              r="44%"
              className={`fill-none stroke-current transition-all duration-1000 ease-out`}
              strokeWidth="10"
              strokeDasharray={`${2 * Math.PI * 44}`}
              strokeDashoffset={`${2 * Math.PI * 44 * (1 - percentage / 100)}`}
              strokeLinecap="round"
              style={{
                color: percentage >= 75 ? "#20C997" : percentage >= 50 ? "#F59F00" : "#FA5252",
              }}
            />
          </svg>
          <div className="absolute flex flex-col items-center">
            <span className="text-3xl md:text-4xl lg:text-5xl font-black font-display text-slate-800">
              {animatedScore}
              <span className="text-xl md:text-2xl font-semibold text-slate-400">/{totalQuestions}</span>
            </span>
            <span className="text-sm md:text-base font-bold font-mono text-slate-500 mt-1">
              {percentage}%
            </span>
          </div>
        </div>

        {/* Performance Badge */}
        <div className={`px-5 py-2.5 rounded-full border text-sm md:text-base font-extrabold font-display ${performance.color}`}>
          {performance.label}
        </div>

        {/* Description & Details */}
        <div className="max-w-md">
          <p className="text-slate-600 text-sm md:text-base leading-relaxed font-sans font-medium mb-4">
            {performance.message}
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-1.5 font-mono">
              <Clock className="w-4 h-4 text-slate-400" />
              Time Taken: <strong className="text-slate-700">{formatTimeTaken(timeTakenSeconds)}</strong>
            </span>
          </div>
        </div>

        {/* Actions Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center border-t border-slate-100 pt-8 mt-2">
          <button
            id="retry-quiz-btn"
            onClick={onRetry}
            className="flex items-center justify-center gap-2 bg-[#3B5BDB] hover:bg-[#2d49b5] text-white font-bold py-3.5 px-6 rounded-[14px] shadow-md shadow-indigo-600/10 active:scale-95 transition-all duration-200 min-h-[48px] cursor-pointer text-sm md:text-base font-display"
          >
            <RotateCcw className="w-5 h-5" />
            Retry Quiz
          </button>
          <button
            id="back-home-btn"
            onClick={onGoHome}
            className="flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 border-2 border-slate-200 hover:border-slate-300 font-bold py-3.5 px-6 rounded-[14px] active:scale-95 transition-all duration-200 min-h-[48px] cursor-pointer text-sm md:text-base font-display"
          >
            <Home className="w-5 h-5 text-slate-500" />
            Back to Home
          </button>
        </div>
      </motion.div>

      {/* Answer Review Section */}
      <div>
        <h3 className="text-xl md:text-2xl font-bold font-display text-slate-800 mb-6">
          Detailed Review & Explanation
        </h3>

        <div className="flex flex-col gap-6">
          {quiz.questions.map((question, index) => {
            const userPick = answers[index];
            const isCorrect = userPick === question.correct;
            const diffStyle = getDifficultyStyles(question.difficulty);

            return (
              <div
                key={index}
                className={`bg-white border-2 rounded-[14px] p-5 md:p-6 shadow-sm flex flex-col gap-4 transition-colors duration-200 ${
                  userPick === null
                    ? "border-amber-200 bg-amber-50/10"
                    : isCorrect
                    ? "border-emerald-200 hover:border-emerald-300"
                    : "border-red-200 hover:border-red-300"
                }`}
              >
                {/* Meta Row */}
                <div className="flex items-center justify-between gap-4 border-b border-slate-50 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded">
                      Question {index + 1}
                    </span>
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold ${diffStyle.bg} ${diffStyle.text}`}>
                      {diffStyle.label}
                    </span>
                  </div>

                  {userPick === null ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-600 bg-amber-100 px-2.5 py-1 rounded-full">
                      ⏰ Unanswered
                    </span>
                  ) : isCorrect ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
                      <Check className="w-3.5 h-3.5" /> Correct
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 bg-rose-100 px-2.5 py-1 rounded-full">
                      <X className="w-3.5 h-3.5" /> Incorrect
                    </span>
                  )}
                </div>

                {/* Question */}
                <h4 className="text-base md:text-lg font-bold font-display text-slate-800">
                  {question.question}
                </h4>

                {/* Options Review Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {question.options.map((option, idx) => {
                    const isOptionCorrect = idx === question.correct;
                    const isOptionSelected = idx === userPick;

                    let optClass = "border-slate-100 bg-slate-50/50 text-slate-600";
                    let prefixClass = "bg-slate-200 text-slate-500";
                    let rightIcon = null;

                    if (isOptionCorrect) {
                      optClass = "option-correct font-semibold";
                      prefixClass = "bg-[#20C997] text-white";
                      rightIcon = <span className="text-sm font-bold text-[#20C997]">✓</span>;
                    } else if (isOptionSelected) {
                      optClass = "option-wrong font-semibold";
                      prefixClass = "bg-[#FA5252] text-white";
                      rightIcon = <span className="text-sm font-bold text-[#FA5252]">✕</span>;
                    }

                    return (
                      <div
                        key={idx}
                        className={`p-3 rounded-[10px] border flex items-center justify-between gap-3 text-xs md:text-sm font-sans ${optClass}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${prefixClass}`}>
                            {String.fromCharCode(65 + idx)}
                          </span>
                          <span>{option}</span>
                        </div>
                        {rightIcon}
                      </div>
                    );
                  })}
                </div>

                {/* Explanation Rationale */}
                <div className="rationale-box p-4 rounded-lg text-xs md:text-sm text-slate-700">
                  <p className="font-sans leading-relaxed">
                    <strong className="text-[#3B5BDB] font-display">Rationale:</strong> {question.rationale}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
