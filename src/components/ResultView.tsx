import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  RotateCcw,
  Trophy,
  Home,
  Loader2,
  RefreshCw,
} from 'lucide-react';
import {
  Grade,
  Question,
  SCHOOL_NAME,
  SCHOOL_YEAR,
  SEMESTER_LABEL,
  Subject,
} from '../data/questions';

export type SaveStatus = 'idle' | 'saving' | 'saved' | 'error';

interface ResultViewProps {
  studentName: string;
  grade: Grade;
  className: string;
  subject: Subject;
  questions: Question[];
  answers: Record<number, number>;
  saveStatus: SaveStatus;
  saveError: string | null;
  onRetrySave: () => void;
  onRetry: () => void;
  onOpenLeaderboard: () => void;
  onBackToSubjects: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'wrong' | 'unanswered';

export default function ResultView({
  studentName,
  grade,
  className,
  subject,
  questions,
  answers,
  saveStatus,
  saveError,
  onRetrySave,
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
    if (s >= 5) return 'Đạt yêu cầu. Em hãy ôn lại các câu chưa đúng nhé.';
    return 'Cần ôn tập thêm. Em hãy xem lại bài học và thử làm lại nhé.';
  };

  const filteredQuestions = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q, idx }) => {
      const isUnanswered = answers[idx] === undefined;
      const isCorrect = answers[idx] === q.correctAnswerIndex;
      if (filter === 'correct') return isCorrect;
      if (filter === 'unanswered') return isUnanswered;
      if (filter === 'wrong') return !isUnanswered && !isCorrect;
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
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 border-b border-slate-200 bg-slate-50/70">
          <div className="p-5 border-b md:border-b-0 border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Điểm hệ 10</div>
            <div
              className={`text-2xl md:text-3xl font-extrabold tabular-nums ${
                isTinHoc ? 'text-blue-700' : 'text-orange-700'
              }`}
            >
              {score10.toFixed(1).replace('.', ',')}
              <span className="text-sm font-semibold text-slate-400"> / 10</span>
            </div>
          </div>

          <div className="p-5 border-b md:border-b-0 sm:border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Câu đúng</div>
            <div className="text-2xl md:text-3xl font-extrabold text-emerald-700 tabular-nums">
              {correctCount}
            </div>
          </div>

          <div className="p-5 border-b md:border-b-0 border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Câu sai</div>
            <div className="text-2xl md:text-3xl font-extrabold text-rose-600 tabular-nums">
              {wrongCount}
            </div>
          </div>

          <div className="p-5 border-b sm:border-b-0 sm:border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Chưa làm</div>
            <div className="text-2xl md:text-3xl font-extrabold text-slate-600 tabular-nums">
              {unansweredCount}
            </div>
          </div>

          <div className="p-5 col-span-2 sm:col-span-1">
            <div className="text-xs text-slate-500 font-medium mb-1">Tỉ lệ đúng</div>
            <div className="text-2xl md:text-3xl font-extrabold text-slate-900 tabular-nums">
              {percent}%
            </div>
          </div>
        </div>

        <div className="p-5 md:p-8">
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-900">{getFeedback(score10)}</p>
              {saveStatus === 'saving' && (
                <p className="text-xs text-slate-600 mt-1 inline-flex items-center gap-1.5">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Đang lưu kết quả vào bảng xếp hạng...
                </p>
              )}
              {saveStatus === 'saved' && (
                <p className="text-xs text-emerald-700 mt-1">
                  Kết quả đã được ghi nhận vào bảng xếp hạng của trường {SCHOOL_NAME}.
                </p>
              )}
              {saveStatus === 'error' && (
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-rose-600">
                  <span>
                    Lưu kết quả chưa thành công ({saveError || 'Lỗi kết nối máy chủ'}). Điểm của em vẫn hiển thị đầy đủ ở đây.
                  </span>
                  <button
                    type="button"
                    onClick={onRetrySave}
                    className="inline-flex items-center gap-1 font-semibold underline underline-offset-2 text-rose-700 hover:text-rose-900 cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3" />
                    Thử lưu lại
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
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
            <div>
              <h2 className="text-base font-bold text-slate-900">Thống kê từng câu hỏi</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Chỉ hiển thị trạng thái đúng, sai hoặc chưa làm (không tiết lộ đáp án).
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { id: 'all', label: `Tất cả (${total})` },
                  { id: 'correct', label: `Đúng (${correctCount})` },
                  { id: 'wrong', label: `Sai (${wrongCount})` },
                  { id: 'unanswered', label: `Chưa làm (${unansweredCount})` },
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

          {/* Per-question Status Only (No answer key, no user selection, no explanation) */}
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-10 text-sm text-slate-500">
              Không có câu hỏi nào trong mục lọc này.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredQuestions.map(({ q, idx }) => {
                const isUnanswered = answers[idx] === undefined;
                const isCorrect = answers[idx] === q.correctAnswerIndex;

                return (
                  <div
                    key={q.id}
                    className={`px-4 py-3.5 rounded-xl border flex items-start justify-between gap-4 ${
                      isCorrect
                        ? 'border-emerald-200 bg-emerald-50/40'
                        : isUnanswered
                        ? 'border-slate-200 bg-slate-50/70'
                        : 'border-rose-200 bg-rose-50/40'
                    }`}
                  >
                    <p className="text-sm md:text-base font-medium text-slate-900 leading-snug">
                      <span className="font-bold tabular-nums">Câu {idx + 1}.</span> {q.text}
                    </p>

                    {isCorrect ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0 whitespace-nowrap pt-0.5">
                        <CheckCircle2 className="w-4 h-4" />
                        Đúng
                      </span>
                    ) : isUnanswered ? (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 shrink-0 whitespace-nowrap pt-0.5">
                        <MinusCircle className="w-4 h-4" />
                        Chưa trả lời
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0 whitespace-nowrap pt-0.5">
                        <XCircle className="w-4 h-4" />
                        Chưa đúng
                      </span>
                    )}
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
