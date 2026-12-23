import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  RotateCcw,
  Trophy,
  Home,
} from 'lucide-react';
import {
  Grade,
  Question,
  SCHOOL_NAME,
  SCHOOL_YEAR,
  SEMESTER_LABEL,
  Subject,
} from '../data/questions';

interface ResultViewProps {
  studentName: string;
  grade: Grade;
  className: string;
  subject: Subject;
  questions: Question[];
  answers: Record<number, number>;
  saveError: string | null;
  onRetry: () => void;
  onOpenLeaderboard: () => void;
  onBackToSubjects: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'incorrect';

export default function ResultView({
  studentName,
  grade,
  className,
  subject,
  questions,
  answers,
  saveError,
  onRetry,
  onOpenLeaderboard,
  onBackToSubjects,
}: ResultViewProps) {
  const [filter, setFilter] = useState<ReviewFilter>('all');

  const total = questions.length;
  const correctCount = questions.reduce(
    (sum, q, idx) => (answers[idx] === q.correctAnswerIndex ? sum + 1 : sum),
    0
  );
  const unansweredCount = questions.reduce(
    (sum, _, idx) => (answers[idx] === undefined ? sum + 1 : sum),
    0
  );
  const wrongCount = total - correctCount - unansweredCount;
  const score10 = total > 0 ? Math.round((correctCount / total) * 100) / 10 : 0;
  const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const isTinHoc = subject === 'Tin học';

  const getFeedback = (s: number) => {
    if (s >= 9) return 'Xuất sắc! Em nắm bài rất vững.';
    if (s >= 7) return 'Rất tốt! Cố gắng phát huy nhé.';
    if (s >= 5) return 'Đạt yêu cầu. Em xem lại các câu chưa đúng để nhớ hơn nhé.';
    return 'Cần ôn tập thêm. Em đọc kỹ phần giải thích và thử làm lại nhé.';
  };

  const filteredQuestions = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q, idx }) => {
      const isCorrect = answers[idx] === q.correctAnswerIndex;
      if (filter === 'correct') return isCorrect;
      if (filter === 'incorrect') return !isCorrect;
      return true;
    });

  return (
    <motion.div
      key="result"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Summary Header */}
        <div
          className={`px-6 md:px-10 py-8 text-white ${
            isTinHoc ? 'bg-blue-700' : 'bg-orange-600'
          }`}
        >
          <p className="text-xs md:text-sm text-white/85 font-medium mb-1">
            {SCHOOL_NAME} · {SEMESTER_LABEL} · Năm học {SCHOOL_YEAR}
          </p>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-1">
            Kết quả bài làm — {studentName}
          </h1>
          <p className="text-sm text-white/90">
            Lớp {className} · Khối {grade} · Môn {subject}
          </p>
        </div>

        {/* Score Metrics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-b border-slate-200 bg-slate-50/70">
          <div className="p-5 border-b md:border-b-0 border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Điểm hệ 10</div>
            <div
              className={`text-3xl font-extrabold tabular-nums ${
                isTinHoc ? 'text-blue-700' : 'text-orange-700'
              }`}
            >
              {score10.toFixed(1).replace('.', ',')}
              <span className="text-base font-semibold text-slate-400"> / 10</span>
            </div>
          </div>

          <div className="p-5 border-b md:border-b-0 md:border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Số câu đúng</div>
            <div className="text-3xl font-extrabold text-emerald-700 tabular-nums">
              {correctCount}
              <span className="text-base font-semibold text-slate-400"> / {total}</span>
            </div>
          </div>

          <div className="p-5 border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Chưa đúng / Bỏ trống</div>
            <div className="text-3xl font-extrabold text-rose-600 tabular-nums">
              {wrongCount + unansweredCount}
            </div>
          </div>

          <div className="p-5">
            <div className="text-xs text-slate-500 font-medium mb-1">Tỉ lệ chính xác</div>
            <div className="text-3xl font-extrabold text-slate-900 tabular-nums">
              {percent}%
            </div>
          </div>
        </div>

        <div className="p-5 md:p-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
            <div>
              <p className="text-sm font-bold text-slate-900">{getFeedback(score10)}</p>
              {saveError ? (
                <p className="text-xs text-rose-600 mt-1">
                  Lưu kết quả chưa thành công ({saveError}). Điểm của em vẫn hiển thị đầy đủ ở đây.
                </p>
              ) : (
                <p className="text-xs text-slate-500 mt-0.5">
                  Kết quả đã được ghi nhận vào bảng xếp hạng của trường {SCHOOL_NAME}.
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={onOpenLeaderboard}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                <Trophy className="w-4 h-4" />
                Bảng xếp hạng
              </button>
              <button
                type="button"
                onClick={onRetry}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-white text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap ${
                  isTinHoc ? 'bg-blue-600 hover:bg-blue-700' : 'bg-orange-600 hover:bg-orange-700'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
                Làm lại
              </button>
              <button
                type="button"
                onClick={onBackToSubjects}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap"
              >
                <Home className="w-4 h-4" />
                Chọn môn khác
              </button>
            </div>
          </div>

          {/* Review Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="text-base font-bold text-slate-900">Chi tiết bài làm & giải thích</h2>

            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: `Tất cả (${total})` },
                  { id: 'correct', label: `Đúng (${correctCount})` },
                  { id: 'incorrect', label: `Cần xem lại (${wrongCount + unansweredCount})` },
                ] as { id: ReviewFilter; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Per-question Breakdown */}
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500">
              Không có câu hỏi nào trong mục lọc này.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredQuestions.map(({ q, idx }) => {
                const selectedIdx = answers[idx];
                const isUnanswered = selectedIdx === undefined;
                const isCorrect = selectedIdx === q.correctAnswerIndex;
                const selectedLetter = !isUnanswered ? String.fromCharCode(65 + selectedIdx) : null;
                const correctLetter = String.fromCharCode(65 + q.correctAnswerIndex);
                const selectedImg = !isUnanswered ? q.optionImages?.[selectedIdx] : undefined;
                const correctImg = q.optionImages?.[q.correctAnswerIndex];

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-xl border ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : isUnanswered
                        ? 'border-slate-200 bg-slate-50/70'
                        : 'border-rose-200 bg-rose-50/40'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2.5">
                      <p className="text-sm md:text-base font-bold text-slate-900 leading-snug">
                        Câu {idx + 1}. {q.text}
                      </p>

                      {isCorrect ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0 whitespace-nowrap">
                          <CheckCircle2 className="w-4 h-4" />
                          Đúng
                        </span>
                      ) : isUnanswered ? (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 shrink-0 whitespace-nowrap">
                          <MinusCircle className="w-4 h-4" />
                          Chưa trả lời
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0 whitespace-nowrap">
                          <XCircle className="w-4 h-4" />
                          Chưa đúng
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 text-sm mb-3">
                      {!isCorrect && !isUnanswered && (
                        <div className="flex items-center gap-2.5 text-rose-700 font-medium">
                          <span className="text-slate-500 font-normal">Em chọn:</span>
                          {selectedImg && (
                            <img
                              src={selectedImg.src}
                              alt={selectedImg.alt}
                              referrerPolicy="no-referrer"
                              className="w-7 h-7 object-contain bg-white border border-rose-200 rounded p-0.5"
                            />
                          )}
                          <span>
                            {selectedLetter}. {q.options[selectedIdx]}
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-2.5 text-emerald-800 font-semibold">
                        <span className="text-slate-500 font-normal">Đáp án đúng:</span>
                        {correctImg && (
                          <img
                            src={correctImg.src}
                            alt={correctImg.alt}
                            referrerPolicy="no-referrer"
                            className="w-7 h-7 object-contain bg-white border border-emerald-200 rounded p-0.5"
                          />
                        )}
                        <span>
                          {correctLetter}. {q.options[q.correctAnswerIndex]}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2.5 border-t border-slate-200/70">
                      <strong className="text-slate-800">Giải thích:</strong> {q.explanation}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
