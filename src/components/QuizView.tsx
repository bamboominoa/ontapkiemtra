import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Send,
  AlertCircle,
  Check,
  X,
} from 'lucide-react';
import { Grade, Question, Subject } from '../data/questions';
import { playSound } from '../lib/sounds';

interface QuizViewProps {
  subject: Subject;
  grade: Grade;
  className: string;
  studentName: string;
  questions: Question[];
  answers: Record<number, number>;
  currentQuestionIndex: number;
  onSelectAnswer: (questionIndex: number, optionIndex: number) => void;
  onChangeQuestion: (index: number) => void;
  onSubmitQuiz: () => void;
  onExit: () => void;
}

export default function QuizView({
  subject,
  grade,
  className,
  questions,
  answers,
  currentQuestionIndex,
  onSelectAnswer,
  onChangeQuestion,
  onSubmitQuiz,
  onExit,
}: QuizViewProps) {
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questions.length;
  const unansweredIndexes = questions
    .map((_, idx) => idx)
    .filter((idx) => answers[idx] === undefined);
  const isAllAnswered = totalQuestions > 0 && unansweredIndexes.length === 0;
  const progressPercent = totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  const isTinHoc = subject === 'Tin học';

  const handleJumpToNextUnanswered = () => {
    if (unansweredIndexes.length === 0) return;
    const nextAfterCurrent = unansweredIndexes.find((idx) => idx > currentQuestionIndex);
    onChangeQuestion(nextAfterCurrent !== undefined ? nextAfterCurrent : unansweredIndexes[0]);
  };

  const handleRequestSubmit = () => {
    if (!isAllAnswered) return;
    playSound('click');
    setConfirmSubmitOpen(true);
  };

  const handleConfirmSubmit = () => {
    if (!isAllAnswered) return;
    setConfirmSubmitOpen(false);
    onSubmitQuiz();
  };

  const hasImages = Boolean(currentQuestion?.optionImages && currentQuestion.optionImages.length > 0);

  return (
    <motion.div
      key="quiz"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
      className="w-full max-w-4xl mx-auto"
    >
      {/* Top Info & Progress Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 md:px-7 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm min-w-0">
            <span className={`font-bold ${isTinHoc ? 'text-blue-700' : 'text-orange-700'}`}>
              Môn {subject}
            </span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-600 font-medium">Khối {grade}</span>
            <span className="text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-600 font-medium">Lớp {className}</span>
          </div>

          <div className="flex items-center gap-4 text-sm shrink-0">
            <span className="text-slate-600 font-medium tabular-nums">
              Đã chọn <strong className="text-slate-900">{answeredCount}/{totalQuestions}</strong>
            </span>
            <button
              type="button"
              onClick={onExit}
              className="text-slate-500 hover:text-slate-800 text-xs font-medium underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Thoát bài
            </button>
          </div>
        </div>

        {/* Neutral recording progress bar (never shows right/wrong) */}
        <div className="w-full h-1.5 bg-slate-100">
          <motion.div
            className={`h-full ${isTinHoc ? 'bg-blue-600' : 'bg-orange-600'}`}
            initial={false}
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.25 }}
          />
        </div>

        <div className="p-5 sm:p-7 md:p-9">
          {/* Question Navigator Grid */}
          <div className="mb-7">
            <div className="flex items-center justify-between mb-3 text-xs text-slate-500">
              <span>Danh sách câu hỏi — bấm để chuyển câu hoặc sửa đáp án</span>
              <span className="hidden sm:flex items-center gap-4">
                <span className="inline-flex items-center gap-1.5">
                  <span className={`w-2.5 h-2.5 rounded-sm ${isTinHoc ? 'bg-blue-100 border border-blue-400' : 'bg-orange-100 border border-orange-400'}`} />
                  Đã chọn
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-white border border-slate-300" />
                  Chưa chọn
                </span>
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto pr-1 custom-scrollbar">
              {questions.map((_, idx) => {
                const isCurrent = currentQuestionIndex === idx;
                const isAnswered = answers[idx] !== undefined;

                let btnStyle =
                  'bg-white border-slate-200 text-slate-600 hover:border-slate-400 hover:text-slate-900';
                if (isCurrent) {
                  btnStyle = isTinHoc
                    ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                    : 'bg-orange-600 border-orange-600 text-white shadow-sm';
                } else if (isAnswered) {
                  btnStyle = isTinHoc
                    ? 'bg-blue-50 border-blue-300 text-blue-700 hover:bg-blue-100'
                    : 'bg-orange-50 border-orange-300 text-orange-700 hover:bg-orange-100';
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => onChangeQuestion(idx)}
                    aria-label={`Câu ${idx + 1}${isAnswered ? ' (đã chọn đáp án)' : ' (chưa trả lời)'}`}
                    className={`w-8 h-8 md:w-9 md:h-9 rounded-lg border text-xs md:text-sm font-semibold tabular-nums transition-colors cursor-pointer ${btnStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question Stem */}
          <div className="mb-6">
            <p className="text-xs font-semibold text-slate-500 mb-2 tabular-nums">
              Câu {currentQuestionIndex + 1} / {totalQuestions}
            </p>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 leading-snug">
              {currentQuestion.text}
            </h2>
            {currentQuestion.image && (
              <div className="mt-4 inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-3 max-w-full">
                <img
                  src={currentQuestion.image.src}
                  alt={currentQuestion.image.alt}
                  referrerPolicy="no-referrer"
                  className="max-h-48 w-auto object-contain rounded"
                />
              </div>
            )}
          </div>

          {/* Options — Neutral Selection Recording Only */}
          <div className={hasImages ? 'grid grid-cols-1 sm:grid-cols-2 gap-3.5' : 'space-y-3'}>
            {currentQuestion.options.map((option, idx) => {
              const isSelected = answers[currentQuestionIndex] === idx;
              const optionLetter = String.fromCharCode(65 + idx);
              const imgMeta = currentQuestion.optionImages?.[idx];

              const containerClasses = isSelected
                ? isTinHoc
                  ? 'border-blue-600 bg-blue-50/70 text-slate-900 shadow-sm'
                  : 'border-orange-600 bg-orange-50/70 text-slate-900 shadow-sm'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-800';

              const letterClasses = isSelected
                ? isTinHoc
                  ? 'bg-blue-600 text-white'
                  : 'bg-orange-600 text-white'
                : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200';

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => onSelectAnswer(currentQuestionIndex, idx)}
                  className={`group w-full text-left p-4 rounded-xl border-2 transition-all cursor-pointer flex items-center justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${containerClasses}`}
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <span
                      className={`w-9 h-9 shrink-0 rounded-lg flex items-center justify-center text-sm font-bold transition-colors ${letterClasses}`}
                    >
                      {optionLetter}
                    </span>

                    {imgMeta ? (
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-16 h-16 shrink-0 bg-white border border-slate-200 rounded-lg p-1.5 flex items-center justify-center overflow-hidden">
                          <img
                            src={imgMeta.src}
                            alt={`Biểu tượng đáp án ${optionLetter}`}
                            referrerPolicy="no-referrer"
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium text-slate-600">
                          Lựa chọn {optionLetter}
                        </span>
                      </div>
                    ) : (
                      <span className="text-base font-medium leading-snug">{option}</span>
                    )}
                  </div>

                  {isSelected && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 whitespace-nowrap ${
                        isTinHoc ? 'text-blue-700' : 'text-orange-700'
                      }`}
                    >
                      <Check className="w-4 h-4" />
                      Đã chọn
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-xs text-slate-500">
            Lưu ý: Đáp án chỉ được ghi nhận, chưa chấm đúng/sai. Em cần hoàn thành đủ{' '}
            <strong className="tabular-nums">{totalQuestions}/{totalQuestions}</strong> câu hỏi thì nút <strong>Nộp bài</strong> mới xuất hiện.
          </p>
        </div>

        {/* Footer Controls */}
        <div className="px-5 md:px-7 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentQuestionIndex === 0}
            onClick={() => onChangeQuestion(currentQuestionIndex - 1)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
          >
            <ChevronLeft className="w-4 h-4" />
            Câu trước
          </button>

          <div className="flex items-center gap-2.5 ml-auto">
            {currentQuestionIndex < totalQuestions - 1 && (
              <button
                type="button"
                onClick={() => onChangeQuestion(currentQuestionIndex + 1)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-sm font-semibold hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                Câu tiếp theo
                <ChevronRight className="w-4 h-4" />
              </button>
            )}

            {isAllAnswered ? (
              <button
                type="button"
                onClick={handleRequestSubmit}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shadow-sm ${
                  isTinHoc
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-orange-600 hover:bg-orange-700'
                }`}
              >
                <Send className="w-4 h-4" />
                Nộp bài
              </button>
            ) : (
              <button
                type="button"
                onClick={handleJumpToNextUnanswered}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap tabular-nums"
              >
                <AlertCircle className="w-4 h-4 shrink-0" />
                Còn {unansweredIndexes.length} câu chưa làm
              </button>
            )}
          </div>
        </div>
      </div>

      {/* In-app Submit Confirmation Modal */}
      <AnimatePresence>
        {confirmSubmitOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.16 }}
              className="bg-white border border-slate-200 rounded-2xl shadow-xl w-full max-w-md p-6"
            >
              <div className="flex items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      unansweredIndexes.length > 0
                        ? 'bg-amber-50 text-amber-600'
                        : 'bg-blue-50 text-blue-600'
                    }`}
                  >
                    <AlertCircle className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Xác nhận nộp bài</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  aria-label="Đóng hộp thoại"
                  className="text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed mb-6">
                Em đã hoàn thành tất cả <strong className="tabular-nums">{totalQuestions}/{totalQuestions}</strong> câu hỏi.
                Sau khi nộp bài, hệ thống sẽ chấm điểm và hiển thị trạng thái câu đúng, câu sai và câu chưa làm.
              </p>

              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(false)}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  Quay lại làm tiếp
                </button>
                <button
                  type="button"
                  onClick={handleConfirmSubmit}
                  className={`px-5 py-2.5 rounded-xl text-white text-sm font-bold cursor-pointer ${
                    isTinHoc ? 'bg-blue-600 hover:bg-blue-700' : 'bg-orange-600 hover:bg-orange-700'
                  }`}
                >
                  Nộp bài ngay
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
