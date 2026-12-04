import React, { useEffect, useState } from 'react';
import { DEFAULT_TRIVIA_QUESTIONS } from '../data/triviaData';
import { Player, QuizState } from '../types';
import {
  Zap,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Eye,
  Clock,
  Award,
  RotateCcw,
} from 'lucide-react';

interface QuizArenaProps {
  quiz: QuizState;
  players: Player[];
  currentPlayerId: string;
  isAdmin: boolean;
  onSubmitAnswer: (optionIndex: number) => void;
  onRevealAnswer: () => void;
  onNextQuestion: () => void;
  onResetQuiz: () => void;
  onGoToPuzzle: () => void;
}

export const QuizArena: React.FC<QuizArenaProps> = ({
  quiz,
  players,
  currentPlayerId,
  isAdmin,
  onSubmitAnswer,
  onRevealAnswer,
  onNextQuestion,
  onResetQuiz,
  onGoToPuzzle,
}) => {
  const question =
    DEFAULT_TRIVIA_QUESTIONS[quiz.currentQuestionIndex] || DEFAULT_TRIVIA_QUESTIONS[0];
  const myAnswer = quiz.answers[currentPlayerId];
  const totalAnswered = Object.keys(quiz.answers).length;
  const isLastQuestion = quiz.currentQuestionIndex >= DEFAULT_TRIVIA_QUESTIONS.length - 1;

  const [elapsedSec, setElapsedSec] = useState(0);

  useEffect(() => {
    // Anchor to local time if server clock has a small skew vs client clock
    const rawDelta = Date.now() - quiz.questionStartedAt;
    const anchorStart =
      rawDelta < -500 || rawDelta > 45000 ? Date.now() : quiz.questionStartedAt;
    const updateTimer = () => {
      const sec = Math.min(45, Math.max(0, (Date.now() - anchorStart) / 1000));
      setElapsedSec(sec);
    };
    updateTimer();
    const id = setInterval(updateTimer, 100);
    return () => clearInterval(id);
  }, [quiz.questionStartedAt, quiz.currentQuestionIndex]);

  const timeRemaining = Math.max(0, Math.ceil(45 - elapsedSec));
  const progressPct = Math.max(0, Math.min(100, ((45 - elapsedSec) / 45) * 100));

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Columns: Active Question & Options */}
      <div className="lg:col-span-2 space-y-5">
        <div className="bg-white/95 border-2 border-red-300 rounded-2xl overflow-hidden shadow-xl">
          <div className="h-2 w-full candy-cane-bar" />
          <div className="p-6 space-y-5">
          {/* Top Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-red-100 border border-red-300 text-red-800 font-mono text-xs font-extrabold">
                🎄 Question {quiz.currentQuestionIndex + 1} / {DEFAULT_TRIVIA_QUESTIONS.length}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 font-mono text-xs font-bold">
                🎁 {question.category}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {quiz.firstResponderName && (
                <span className="px-3 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-900 text-xs font-mono font-bold flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-600" />
                  Fastest Heartbeat: {quiz.firstResponderName} (
                  {((quiz.firstResponderMs || 0) / 1000).toFixed(1)}s)
                </span>
              )}
              <div className="flex items-center gap-1.5 font-mono text-sm font-extrabold text-slate-900 bg-sky-50 px-3 py-1 rounded-lg border border-sky-300">
                <Clock className="w-4 h-4 text-sky-600" />
                {quiz.revealed ? 'REVEALED' : `${timeRemaining}s`}
              </div>
            </div>
          </div>

          {/* Countdown Bar */}
          {!quiz.revealed && (
            <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
              <div
                className={`h-full transition-all duration-150 ${
                  timeRemaining > 15
                    ? 'bg-gradient-to-r from-emerald-500 to-sky-500'
                    : timeRemaining > 7
                    ? 'bg-amber-400'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}

          {/* Question Text */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">
              {question.question}
            </h2>
            {question.codeSnippet && (
              <div className="bg-slate-900 border border-slate-300 rounded-xl px-4 py-2.5 font-mono text-sm text-cyan-300 shadow-inner">
                $ {question.codeSnippet}
              </div>
            )}
          </div>

          {/* 4 Answer Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {question.options.map((opt, idx) => {
              const letters = ['A', 'B', 'C', 'D'];
              const isSelected = myAnswer?.optionIndex === idx;
              const isCorrect = question.correctIndices
                ? question.correctIndices.includes(idx)
                : idx === question.correctIndex;

              // Count how many players picked this option (shown on reveal)
              const pickers = Object.values(quiz.answers).filter((a) => a.optionIndex === idx);

              let cardClass =
                'bg-slate-50 border-slate-200 hover:border-red-400 hover:bg-red-50/40 text-slate-800';
              if (quiz.revealed) {
                if (isCorrect) {
                  cardClass =
                    'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-400/50 text-emerald-950';
                } else if (isSelected) {
                  cardClass = 'bg-rose-50 border-rose-400 text-rose-900';
                } else {
                  cardClass = 'bg-slate-50/60 border-slate-200 text-slate-400 opacity-75';
                }
              } else if (isSelected) {
                cardClass =
                  'bg-sky-50 border-sky-500 ring-2 ring-sky-400/40 text-slate-900';
              }

              return (
                <button
                  key={idx}
                  disabled={quiz.revealed || timeRemaining <= 0}
                  onClick={() => onSubmitAnswer(idx)}
                  className={`p-4 rounded-xl border-2 text-left transition flex flex-col justify-between gap-3 shadow-sm cursor-pointer disabled:cursor-not-allowed ${cardClass}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg font-mono text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        quiz.revealed && isCorrect
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                          ? 'bg-sky-600 text-white'
                          : 'bg-white border border-slate-300 text-slate-700'
                      }`}
                    >
                      {letters[idx]}
                    </span>
                    <span className="font-bold text-sm sm:text-base leading-snug">{opt}</span>
                  </div>

                  {quiz.revealed && (
                    <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs font-mono">
                      <span className="text-slate-500 font-semibold">
                        {pickers.length} {pickers.length === 1 ? 'vote' : 'votes'}
                      </span>
                      {isCorrect ? (
                        <span className="text-emerald-700 font-extrabold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </span>
                      ) : (
                        isSelected && (
                          <span className="text-rose-600 font-extrabold flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" /> Missed
                          </span>
                        )
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Banner on Reveal */}
          {quiz.revealed && (
            <div className="p-4 rounded-xl bg-sky-50 border border-sky-300 space-y-1.5">
              <div className="text-xs font-mono uppercase text-sky-800 font-extrabold">
                📘 Azure Arc Control Plane Telemetry:
              </div>
              <p className="text-sm text-slate-700 leading-relaxed">{question.explanation}</p>
              {myAnswer && (
                <div className="text-xs font-mono font-bold pt-1 text-amber-800">
                  {myAnswer.isCorrect
                    ? `🎉 You earned +${myAnswer.pointsAwarded} pts (answered in ${(
                        myAnswer.timeMs / 1000
                      ).toFixed(1)}s)!`
                    : '❄️ 0 pts this round — get ready for the next heartbeat!'}
                </div>
              )}
            </div>
          )}

          {/* Host / Presenter Controls */}
          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-mono font-semibold text-slate-500">
              {totalAnswered} / {players.length} Arc Engineers locked in
            </div>

            {isAdmin && (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={onResetQuiz}
                  className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 text-xs font-bold flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restart Quiz
                </button>

                {!quiz.revealed ? (
                  <button
                    onClick={onRevealAnswer}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow"
                  >
                    <Eye className="w-4 h-4" /> Reveal Answer & Points (Host)
                  </button>
                ) : !isLastQuestion ? (
                  <button
                    onClick={onNextQuestion}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 to-emerald-600 hover:from-red-500 hover:to-emerald-500 text-white font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow"
                  >
                    Next Question (Host) <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={onGoToPuzzle}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-sky-600 text-white font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow"
                  >
                    Proceed to Game 2: Cluster Puzzle (Host) <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}
          </div>
          </div>
        </div>
      </div>

      {/* Right Column: Live 9-Player Response Status & Leaderboard */}
      <div className="bg-white/95 border-2 border-emerald-300 rounded-2xl p-5 flex flex-col justify-between space-y-4 snow-cap-top shadow-xl">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-amber-500" />
            Live Quiz Standings & Lock-In Status
          </h3>

          <div className="space-y-2">
            {[...players]
              .sort((a, b) => b.score - a.score)
              .map((p, idx) => {
                const ans = quiz.answers[p.id];
                return (
                  <div
                    key={p.id}
                    className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-5 text-xs font-mono text-slate-500 font-bold">
                        #{idx + 1}
                      </span>
                      <span className="text-lg">{p.emoji}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold text-slate-900 truncate">{p.name}</div>
                        <div className="text-[10px] font-mono text-slate-500">
                          {ans ? (
                            quiz.revealed ? (
                              ans.isCorrect ? (
                                <span className="text-emerald-700 font-bold">
                                  ✔ +{ans.pointsAwarded} ({(ans.timeMs / 1000).toFixed(1)}s)
                                </span>
                              ) : (
                                <span className="text-rose-600 font-bold">✘ Missed</span>
                              )
                            ) : (
                              <span className="text-sky-700 font-bold">
                                ⚡ Locked in ({(ans.timeMs / 1000).toFixed(1)}s)
                              </span>
                            )
                          ) : (
                            <span className="text-slate-400">Thinking...</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="font-mono text-sm font-extrabold text-amber-700 shrink-0">
                      {p.score} pts
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 font-mono">
          💡 Speed Bonus: Correct answers earn <strong>1,000 base pts</strong> + up to{' '}
          <strong>+500 speed bonus pts</strong> for fast heartbeats!
        </div>
      </div>
    </div>
  );
};
