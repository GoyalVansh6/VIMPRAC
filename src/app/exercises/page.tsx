'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { exercises } from '@/data/exercises';
import { VimEditor } from '@/components/VimEditor';

export default function ExercisesPage() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  const currentExercise = exercises[currentIdx];

  React.useEffect(() => {
    if (currentExercise.timeLimit) {
      setTimeLeft(currentExercise.timeLimit);
    } else {
      setTimeLeft(null);
    }
  }, [currentExercise, resetKey]);

  React.useEffect(() => {
    if (timeLeft === null || isCompleted || hasFailed) return;

    if (timeLeft === 0) {
      setHasFailed(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev !== null && prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isCompleted, hasFailed]);

  const handleComplete = () => {
    setIsCompleted(true);
  };

  const nextExercise = () => {
    setIsCompleted(false);
    setHasFailed(false);
    setCurrentIdx((prev) => Math.min(prev + 1, exercises.length - 1));
  };

  const resetExercise = () => {
    setIsCompleted(false);
    setHasFailed(false);
    setResetKey(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#111111] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-200 via-gray-50 to-gray-100 dark:from-gray-900 dark:via-[#111111] dark:to-black text-gray-800 dark:text-gray-300 p-8 md:p-16 selection:bg-blue-500/30">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">

        {/* Sidebar */}
        <div className="lg:w-1/3 flex flex-col space-y-8">
          <Link
            href="/"
            className="inline-flex items-center text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
          >
            ← Back to Editor
          </Link>

          <div>
            <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 tracking-tight mb-2">
              Interactive Exercises
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Complete the tasks using Vim keybindings. The editor will automatically detect when you succeed.
            </p>
          </div>

          <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-6 border border-gray-200 dark:border-white/5 shadow-xl relative overflow-hidden">
            {/* Completion Overlay */}
            {isCompleted && (
              <div className="absolute inset-0 bg-green-500/20 backdrop-blur-sm z-20 flex flex-col items-center justify-center animate-in fade-in duration-300">
                <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-2xl shadow-2xl border border-green-500/30 text-center transform scale-100 animate-in zoom-in-95">
                  <div className="text-5xl mb-4">🎉</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Task Complete!</h3>
                  <p className="text-green-400 mb-6">Excellent work.</p>
                  {currentIdx < exercises.length - 1 ? (
                    <button
                      onClick={nextExercise}
                      className="px-6 py-2 bg-green-600 hover:bg-green-500 text-white font-medium rounded-lg transition-colors"
                    >
                      Next Exercise →
                    </button>
                  ) : (
                    <p className="text-gray-700 dark:text-gray-300 font-medium">You completed all exercises!</p>
                  )}
                </div>
              </div>
            )}

            {/* Failure Overlay */}
            {hasFailed && (
              <div className="absolute inset-0 bg-red-500/20 backdrop-blur-sm z-20 flex flex-col items-center justify-center animate-in fade-in duration-300">
                <div className="bg-white dark:bg-[#1e1e1e] p-6 rounded-2xl shadow-2xl border border-red-500/30 text-center transform scale-100 animate-in zoom-in-95">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Time's Up!</h3>
                  <p className="text-red-400 mb-6">You didn't reach the target in time.</p>
                  <button
                    onClick={resetExercise}
                    className="px-6 py-2 bg-red-600 hover:bg-red-500 text-white font-medium rounded-lg transition-colors"
                  >
                    Try Again ↺
                  </button>
                </div>
              </div>
            )}

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-widest">
                    Task {currentIdx + 1} of {exercises.length}
                  </span>
                  {timeLeft !== null && (
                    <span className={`text-sm font-bold font-mono px-2 py-1 rounded-md ${timeLeft <= 3 ? 'bg-red-500/20 text-red-400 animate-pulse' : 'bg-blue-500/20 text-blue-400'}`}>
                      ⏱ {timeLeft}s
                    </span>
                  )}
                </div>
                <button
                  onClick={resetExercise}
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  Restart
                </button>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{currentExercise.title}</h2>
                <div className="p-4 bg-gray-100 dark:bg-black/40 rounded-lg border border-gray-200 dark:border-white/5 font-mono text-sm text-blue-800 dark:text-blue-200 shadow-inner">
                  {currentExercise.instruction}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-3">Goal:</h3>
                {currentExercise.type === 'reach-target' ? (
                  <div className="p-4 bg-yellow-900/10 text-yellow-400/80 rounded-lg border border-yellow-500/20 font-mono text-sm shadow-inner">
                    Reach the highlighted cell before time runs out!
                  </div>
                ) : (
                  <pre className="p-4 bg-green-900/10 text-green-400/80 rounded-lg border border-green-500/20 font-mono text-sm shadow-inner whitespace-pre-wrap">
                    {currentExercise.targetText}
                  </pre>
                )}
              </div>
            </div>
          </div>

          {/* Exercise Selector */}
          <div className="bg-white dark:bg-[#1e1e1e] rounded-xl p-5 border border-gray-200 dark:border-white/5 shadow-xl">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Select Exercise</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
              {exercises.map((ex, idx) => (
                <button
                  key={ex.id}
                  onClick={() => {
                    setCurrentIdx(idx);
                    setIsCompleted(false);
                    setHasFailed(false);
                    setResetKey(prev => prev + 1);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 border ${idx === currentIdx
                      ? 'bg-blue-100 dark:bg-blue-500/10 text-blue-700 dark:text-blue-300 border-blue-300 dark:border-blue-500/30 shadow-[0_0_10px_rgba(59,130,246,0.1)]'
                      : 'bg-gray-50 dark:bg-black/20 text-gray-600 dark:text-gray-400 border-transparent hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-gray-200'
                    }`}
                >
                  <span className="text-gray-500 mr-2">{idx + 1}.</span> {ex.title}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Editor Area */}
        <div className="lg:w-2/3">
          <div className="relative group h-full">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-green-500 rounded-2xl blur opacity-10 group-hover:opacity-20 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative h-full flex flex-col" key={`editor-key-${currentExercise.id}-${resetKey}`}>
              <VimEditor
                initialText={currentExercise.initialText}
                targetText={currentExercise.targetText}
                targetCursor={currentExercise.targetCursor}
                disabled={isCompleted || hasFailed}
                onComplete={handleComplete}
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
