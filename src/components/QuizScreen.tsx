/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, CheckCircle2, XCircle, ArrowRight, Flag } from "lucide-react";
import { Quiz, Question } from "../types";

interface QuizScreenProps {
  quiz: Quiz;
  onFinish: (answers: (number | null)[], timeTakenSeconds: number, timedOut: boolean) => void;
  onCancel: () => void;
}

export default function QuizScreen({ quiz, onFinish, onCancel }: QuizScreenProps) {
  const totalQuestions = quiz.questions.length;
  const totalDurationSeconds = quiz.timeLimitMinutes * 60;

  // Timers and references
  const [timeLeft, setTimeLeft] = useState(totalDurationSeconds);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  
  // Array of answers for all questions (null if unanswered)
  const [answers, setAnswers] = useState<(number | null)[]>(
    new Array(totalQuestions).fill(null)
  );

  // Use refs to access latest values in the interval handler without re-running useEffect
  const answersRef = useRef(answers);
  const currentIndexRef = useRef(currentQuestionIndex);
  const selectedAnswerRef = useRef(selectedAnswer);
  
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);

  useEffect(() => {
    currentIndexRef.current = currentQuestionIndex;
  }, [currentQuestionIndex]);

  useEffect(() => {
    selectedAnswerRef.current = selectedAnswer;
  }, [selectedAnswer]);

  // Start global countdown
  useEffect(() => {
    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          // Auto-submit
          handleQuizTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, []);

  // Handle timeout auto-submission
  const handleQuizTimeout = () => {
    // Fill any remaining unanswered questions with null
    const finalAnswers = [...answersRef.current];
    
    // Calculate time taken (it took the entire duration since it timed out)
    onFinish(finalAnswers, totalDurationSeconds, true);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (selectedAnswer !== null) return; // Answer locked

    setSelectedAnswer(optionIndex);
    
    setAnswers((prev) => {
      const updated = [...prev];
      updated[currentQuestionIndex] = optionIndex;
      return updated;
    });
  };

  const handleNext = () => {
    if (selectedAnswer === null) return;

    if (currentQuestionIndex < totalQuestions - 1) {
      // Transition to next question
      setCurrentQuestionIndex((prev) => prev + 1);
      setSelectedAnswer(null); // Reset option lock for next question
    } else {
      // Finished all questions! Calculate final time taken
      const timeTakenSeconds = totalDurationSeconds - timeLeft;
      onFinish(answers, timeTakenSeconds, false);
    }
  };

  // Skip / Unanswered navigation if needed, or enforce complete answering
  // The prompt says: "After selecting an answer: Lock all options immediately... 'Next Question →' button appears"
  // So users must select an answer before moving forward, unless the timer times out.

  // Formatting timer: MM:SS
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Timer colors and states
  const timePercentage = timeLeft / totalDurationSeconds;
  
  let timerBg = "bg-[#20C997]"; // green
  let timerText = "text-white";
  let isUrgent = false;

  if (timePercentage <= 0.25) {
    timerBg = "bg-[#FA5252]"; // red
    timerText = "text-white";
    isUrgent = true;
  } else if (timePercentage <= 0.5) {
    timerBg = "bg-[#F59F00]"; // yellow
    timerText = "text-white";
  }

  const currentQuestion: Question = quiz.questions[currentQuestionIndex];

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
        return { bg: "bg-slate-100", text: "text-slate-700", label: difficulty };
    }
  };

  const diffStyle = getDifficultyStyles(currentQuestion.difficulty);

  return (
    <div className="w-full max-w-3xl mx-auto px-4 py-6 md:py-10">
      {/* Quiz Top bar */}
      <div className="flex items-center justify-between gap-4 mb-6 relative">
        <button
          onClick={onCancel}
          className="text-xs md:text-sm font-semibold text-slate-500 hover:text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 py-2 px-3.5 rounded-full transition-colors duration-200 shadow-sm flex items-center gap-1"
        >
          ← Quit Quiz
        </button>

        {/* Global Timer Pill (Fixed Top-Right) */}
        <div
          id="quiz-timer"
          className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm md:text-base font-bold font-mono shadow-md transition-all duration-300 ${timerBg} ${timerText} ${
            isUrgent ? "timer-pulse" : ""
          }`}
        >
          <Clock className={`w-4 h-4 ${isUrgent ? "animate-spin" : ""}`} />
          <span>{formatTime(timeLeft)}</span>
        </div>
      </div>

      {/* Quiz Header Title */}
      <div className="mb-6">
        <h2 className="text-lg md:text-xl font-bold font-display text-[#1A1A2E]/80 mb-2 truncate">
          {quiz.icon} {quiz.title}
        </h2>
        
        {/* Progress bar info */}
        <div className="flex items-center justify-between text-xs md:text-sm font-semibold text-slate-500 mb-2 font-sans">
          <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
          <span className="font-mono text-[#3B5BDB]">{Math.round(((currentQuestionIndex) / totalQuestions) * 100)}% Complete</span>
        </div>

        {/* Custom Progress Bar */}
        <div className="w-full bg-slate-200/80 rounded-full h-3 overflow-hidden">
          <div
            className="bg-[#3B5BDB] h-full rounded-full transition-all duration-300 ease-out"
            style={{ width: `${((currentQuestionIndex) / totalQuestions) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Main Question Card Area */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="bg-white border border-gray-150 rounded-[14px] p-6 md:p-8 custom-shadow flex flex-col gap-6"
        >
          {/* Question Meta Header */}
          <div className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <span
              className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${diffStyle.bg} ${diffStyle.text}`}
            >
              {diffStyle.label}
            </span>
            <span className="text-xs font-mono text-slate-400 font-medium">
              +{Math.round(100 / totalQuestions)} Points
            </span>
          </div>

          {/* Question Text */}
          <h3 className="text-lg md:text-2xl font-bold font-display text-[#1A1A2E] leading-relaxed">
            {currentQuestion.question}
          </h3>

          {/* Answer Options Grid */}
          <div className="flex flex-col gap-3.5">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = selectedAnswer === idx;
              const isCorrectOption = idx === currentQuestion.correct;
              const hasAnswered = selectedAnswer !== null;

              // Compute options button styles dynamically
              let btnClass = "border-slate-100 text-[#1A1A2E] bg-white hover:bg-slate-50 hover:border-slate-200";
              let iconElement = null;

              if (hasAnswered) {
                if (isCorrectOption) {
                  // Highlight correct option as green
                  btnClass = "option-correct font-semibold";
                  iconElement = <span className="text-xl font-bold text-[#20C997]">✓</span>;
                } else if (isSelected) {
                  // User chose a wrong option, highlight red
                  btnClass = "option-wrong font-semibold";
                  iconElement = <span className="text-xl font-bold text-[#FA5252]">✕</span>;
                } else {
                  // Other unselected, non-correct options
                  btnClass = "border-slate-100 bg-slate-50/50 text-slate-400 opacity-60";
                }
              }

              return (
                <button
                  key={idx}
                  id={`option-button-${idx}`}
                  disabled={hasAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-4 px-6 rounded-[14px] border-2 flex items-center justify-between gap-4 transition-all duration-200 min-h-[56px] ${btnClass} ${
                    !hasAnswered ? "cursor-pointer active:scale-[0.99]" : "cursor-default"
                  }`}
                  tabIndex={hasAnswered ? -1 : 0}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && !hasAnswered) {
                      e.preventDefault();
                      handleSelectOption(idx);
                    }
                  }}
                >
                  <div className="flex items-center gap-3">
                    {/* Letter Indicator */}
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${
                        hasAnswered
                          ? isCorrectOption
                            ? "bg-[#20C997] text-white"
                            : isSelected
                            ? "bg-[#FA5252] text-white"
                            : "bg-slate-200 text-slate-400"
                          : "bg-[#F0F4FF] text-[#3B5BDB]"
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm md:text-base font-sans font-medium">{option}</span>
                  </div>
                  {iconElement}
                </button>
              );
            })}
          </div>

          {/* Rationale and Next button section */}
          {selectedAnswer !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              transition={{ duration: 0.3 }}
              className="mt-2 border-t border-slate-100 pt-5 flex flex-col gap-5"
            >
              {/* Rationale explanation panel */}
              <div className="rationale-box p-4 rounded-lg text-sm text-[#1A1A2E]/90">
                <p className="font-sans leading-relaxed">
                  <strong className="text-[#3B5BDB] font-display">Rationale:</strong> {currentQuestion.rationale}
                </p>
              </div>

              {/* Next Question / Finish Button */}
              <div className="flex justify-end">
                <button
                  id="next-question-btn"
                  onClick={handleNext}
                  className="btn-primary px-8 py-3 rounded-[14px] font-bold text-lg flex items-center gap-2 cursor-pointer min-h-[48px]"
                >
                  {currentQuestionIndex < totalQuestions - 1 ? (
                    <>
                      Next Question <ArrowRight className="w-5 h-5" />
                    </>
                  ) : (
                    <>
                      View Results <Flag className="w-5 h-5 fill-current" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
