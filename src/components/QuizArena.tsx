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
    const updateTimer = () => {
      const sec = Math.min(20, Math.max(0, (Date.now() - quiz.questionStartedAt) / 1000));
      setElapsedSec(sec);
    };
    updateTimer();
    const id = setInterval(updateTimer, 100);
    return () => clearInterval(id);
  }, [quiz.questionStartedAt, quiz.currentQuestionIndex]);

  const timeRemaining = Math.max(0, Math.ceil(20 - elapsedSec));
  const progressPct = Math.max(0, Math.min(100, ((20 - elapsedSec) / 20) * 100));

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left 2 Columns: Active Question & Options */}
      <div className="lg:col-span-2 space-y-5">
        <div className="bg-[#0b1628]/95 border-2 border-red-500/35 rounded-2xl overflow-hidden shadow-xl">
          <div className="h-1.5 w-full candy-cane-bar" />
          <div className="p-6 space-y-5">
          {/* Top Status Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-red-500/20 border border-red-400/40 text-amber-200 font-mono text-xs font-bold">
                🎄 Question {quiz.currentQuestionIndex + 1} / {DEFAULT_TRIVIA_QUESTIONS.length}
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 font-mono text-xs">
                🎁 {question.category}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {quiz.firstResponderName && (
                <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono flex items-center gap-1">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  Fastest Heartbeat: {quiz.firstResponderName} (
                  {((quiz.firstResponderMs || 0) / 1000).toFixed(1)}s)
                </span>
              )}
              <div className="flex items-center gap-1.5 font-mono text-sm font-bold text-white bg-slate-900 px-3 py-1 rounded-lg border border-slate-700">
                <Clock className="w-4 h-4 text-cyan-400" />
                {quiz.revealed ? 'REVEALED' : `${timeRemaining}s`}
              </div>
            </div>
          </div>

          {/* Countdown Bar */}
          {!quiz.revealed && (
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
              <div
                className={`h-full transition-all duration-150 ${
                  timeRemaining > 8
                    ? 'bg-gradient-to-r from-cyan-400 to-emerald-400'
                    : timeRemaining > 4
                    ? 'bg-amber-400'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${progressPct}%` }}
              />
            </div>
          )}

          {/* Question Text */}
          <div className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
              {question.question}
            </h2>
            {question.codeSnippet && (
              <div className="bg-[#050b14] border border-slate-800 rounded-xl px-4 py-2.5 font-mono text-sm text-cyan-300">
                $ {question.codeSnippet}
              </div>
            )}
          </div>

          {/* 4 Answer Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {question.options.map((opt, idx) => {
              const letters = ['A', 'B', 'C', 'D'];
              const isSelected = myAnswer?.optionIndex === idx;
              const isCorrect = idx === question.correctIndex;

              // Count how many players picked this option (shown on reveal)
              const pickers = Object.values(quiz.answers).filter((a) => a.optionIndex === idx);

              let cardClass =
                'bg-[#070e1a] border-slate-800 hover:border-cyan-400/60 text-slate-100';
              if (quiz.revealed) {
                if (isCorrect) {
                  cardClass =
                    'bg-emerald-950/70 border-emerald-400 ring-2 ring-emerald-400/40 text-emerald-100';
                } else if (isSelected) {
                  cardClass = 'bg-rose-950/60 border-rose-500 text-rose-200';
                } else {
                  cardClass = 'bg-[#070e1a]/50 border-slate-800/60 text-slate-400 opacity-75';
                }
              } else if (isSelected) {
                cardClass =
                  'bg-cyan-500/20 border-cyan-400 ring-2 ring-cyan-400/40 text-white';
              }

              return (
                <button
                  key={idx}
                  disabled={Boolean(myAnswer) || quiz.revealed}
                  onClick={() => onSubmitAnswer(idx)}
                  className={`p-4 rounded-xl border text-left transition flex flex-col justify-between gap-3 ${cardClass}`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`w-7 h-7 rounded-lg font-mono text-xs font-extrabold flex items-center justify-center shrink-0 ${
                        quiz.revealed && isCorrect
                          ? 'bg-emerald-400 text-slate-950'
                          : isSelected
                          ? 'bg-cyan-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300'
                      }`}
                    >
                      {letters[idx]}
                    </span>
                    <span className="font-semibold text-sm sm:text-base leading-snug">{opt}</span>
                  </div>

                  {quiz.revealed && (
                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-xs font-mono">
                      <span className="text-slate-400">
                        {pickers.length} {pickers.length === 1 ? 'vote' : 'votes'}
                      </span>
                      {isCorrect ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Correct
                        </span>
                      ) : (
                        isSelected && (
                          <span className="text-rose-400 font-bold flex items-center gap-1">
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
            <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-500/30 space-y-1.5">
              <div className="text-xs font-mono uppercase text-cyan-300 font-bold">
                📘 Azure Arc Control Plane Telemetry:
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">{question.explanation}</p>
              {myAnswer && (
                <div className="text-xs font-mono pt-1 text-amber-300">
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
          <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs font-mono text-slate-400">
              {totalAnswered} / {players.length} Arc Engineers locked in
            </div>

            {isAdmin && (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={onResetQuiz}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Restart Quiz
                </button>

                {!quiz.revealed ? (
                  <button
                    onClick={onRevealAnswer}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow"
                  >
                    <Eye className="w-4 h-4" /> Reveal Answer & Points (Host)
                  </button>
                ) : !isLastQuestion ? (
                  <button
                    onClick={onNextQuestion}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow"
                  >
                    Next Question (Host) <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={onGoToPuzzle}
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center gap-1.5 shadow"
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
      <div className="bg-[#0b1628]/95 border border-emerald-500/30 rounded-2xl p-5 flex flex-col justify-between space-y-4 snow-cap-top shadow-xl">
        <div>
          <h3 className="text-sm font-bold text-white flex items-center gap-2 mb-3">
            <Award className="w-4 h-4 text-amber-400" />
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
                    className="p-2.5 rounded-xl bg-[#070e1a] border border-slate-800/90 flex items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="w-5 text-xs font-mono text-slate-400 font-bold">
                        #{idx + 1}
                      </span>
                      <span className="text-lg">{p.emoji}</span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate">{p.name}</div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {ans ? (
                            quiz.revealed ? (
                              ans.isCorrect ? (
                                <span className="text-emerald-400">
                                  ✔ +{ans.pointsAwarded} ({(ans.timeMs / 1000).toFixed(1)}s)
                                </span>
                              ) : (
                                <span className="text-rose-400">✘ Missed</span>
                              )
                            ) : (
                              <span className="text-cyan-300">
                                ⚡ Locked in ({(ans.timeMs / 1000).toFixed(1)}s)
                              </span>
                            )
                          ) : (
                            <span className="text-slate-500">Thinking...</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="font-mono text-sm font-extrabold text-amber-300 shrink-0">
                      {p.score} pts
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#070e1a] border border-slate-800 text-[11px] text-slate-400 font-mono">
          💡 Speed Bonus: Correct answers earn <strong>1,000 base pts</strong> + up to{' '}
          <strong>+500 speed bonus pts</strong> for fast heartbeats!
        </div>
      </div>
    </div>
  );
};
