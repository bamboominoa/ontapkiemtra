import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  ChevronLeft,
  Laptop,
  Wrench,
  Trophy,
  UserRound,
  GraduationCap,
  BookOpenCheck,
} from 'lucide-react';

import {
  CLASSES_BY_GRADE,
  Grade,
  Question,
  questionBank,
  SCHOOL_NAME,
  SCHOOL_YEAR,
  SEMESTER_LABEL,
  shuffleQuestions,
  Subject,
} from './data/questions';
import { playSound } from './lib/sounds';
import {
  db,
  collection,
  addDoc,
  getDocs,
  query,
  limit,
  handleFirestoreError,
  formatFirestoreErrorMessage,
  OperationType,
} from './lib/firebase';
import QuizView from './components/QuizView';
import ResultView, { SaveStatus } from './components/ResultView';
import Leaderboard, { QuizResultRecord } from './components/Leaderboard';

type AppStage =
  | 'STEP_1_NAME'
  | 'STEP_2_CLASS'
  | 'STEP_3_GREETING'
  | 'SUBJECT_SELECTION'
  | 'QUIZ'
  | 'RESULT'
  | 'STATISTICS';

interface UserInfo {
  name: string;
  grade: Grade | '';
  className: string;
  school: string;
}

interface QuizState {
  currentQuestionIndex: number;
  answers: Record<number, number>;
  selectedSubject: Subject | null;
  questions: Question[];
}

export default function App() {
  const [stage, setStage] = useState<AppStage>('STEP_1_NAME');
  const [previousStageBeforeStats, setPreviousStageBeforeStats] =
    useState<AppStage>('STEP_1_NAME');
  const [userInfo, setUserInfo] = useState<UserInfo>({
    name: '',
    grade: '',
    className: '',
    school: SCHOOL_NAME,
  });
  const [quizState, setQuizState] = useState<QuizState>({
    currentQuestionIndex: 0,
    answers: {},
    selectedSubject: null,
    questions: [],
  });

  const [allResults, setAllResults] = useState<QuizResultRecord[]>([]);
  const [loadingResults, setLoadingResults] = useState(false);
  const [resultsError, setResultsError] = useState<string | null>(null);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>('idle');
  const [saveError, setSaveError] = useState<string | null>(null);
  const pendingSaveRef = useRef<Promise<void> | null>(null);
  const lastPayloadRef = useRef<Omit<QuizResultRecord, 'id'> | null>(null);
  const localSavedRecordsRef = useRef<QuizResultRecord[]>([]);

  const fetchResults = async () => {
    const path = 'results';
    setLoadingResults(true);
    setResultsError(null);
    try {
      if (pendingSaveRef.current) {
        await pendingSaveRef.current;
      }

      const resultsRef = collection(db, path);
      // Bounded index-free query avoids Enterprise Edition missing-index FAILED_PRECONDITION errors
      const q = query(resultsRef, limit(500));

      const querySnapshot = await getDocs(q);
      const fetched = querySnapshot.docs.map((snap) => {
        const raw = snap.data() as Partial<QuizResultRecord>;
        return {
          id: snap.id,
          name: String(raw.name ?? ''),
          grade: String(raw.grade ?? ''),
          className: String(raw.className ?? ''),
          school: String(raw.school ?? ''),
          subject: (raw.subject === 'Công nghệ' ? 'Công nghệ' : 'Tin học') as Subject,
          score: Number(raw.score ?? 0),
          total: Number(raw.total ?? 0),
          timestamp: String(raw.timestamp ?? ''),
        };
      });

      const mergedMap = new Map<string, QuizResultRecord>();
      for (const item of fetched) {
        mergedMap.set(item.id, item);
      }
      for (const localItem of localSavedRecordsRef.current) {
        if (!mergedMap.has(localItem.id)) {
          mergedMap.set(localItem.id, localItem);
        }
      }

      const merged = Array.from(mergedMap.values()).filter(
        (item) => item.school.trim() === SCHOOL_NAME
      );
      setAllResults(merged);
    } catch (error) {
      setResultsError(formatFirestoreErrorMessage(error));
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Logged by handleFirestoreError; keep UI resilient
      }
    } finally {
      setLoadingResults(false);
    }
  };

  const persistResultPayload = async (payload: Omit<QuizResultRecord, 'id'>) => {
    const path = 'results';
    setSaveStatus('saving');
    setSaveError(null);
    const task = (async () => {
      try {
        const docRef = await addDoc(collection(db, path), payload);
        const savedRecord: QuizResultRecord = { id: docRef.id, ...payload };
        localSavedRecordsRef.current = [savedRecord, ...localSavedRecordsRef.current];
        setAllResults((prev) => {
          if (prev.some((r) => r.id === savedRecord.id)) return prev;
          return [savedRecord, ...prev];
        });
        setSaveStatus('saved');
      } catch (error) {
        setSaveStatus('error');
        setSaveError(formatFirestoreErrorMessage(error));
        try {
          handleFirestoreError(error, OperationType.WRITE, path);
        } catch {
          // Logged by handleFirestoreError; keep result screen visible
        }
      } finally {
        pendingSaveRef.current = null;
      }
    })();

    pendingSaveRef.current = task;
    await task;
  };

  const submitResult = (score: number, total: number, subject: Subject) => {
    const safeTotal = Math.max(1, Number(total) || 1);
    const safeScore = Math.max(0, Number(score) || 0);
    const payload: Omit<QuizResultRecord, 'id'> = {
      name: (userInfo.name.trim() || 'Học sinh').slice(0, 100),
      grade: String(userInfo.grade).slice(0, 10),
      className: userInfo.className.trim().slice(0, 50),
      school: SCHOOL_NAME,
      subject,
      score: safeScore,
      total: safeTotal,
      timestamp: new Date().toISOString(),
    };
    lastPayloadRef.current = payload;
    void persistResultPayload(payload);
  };

  const handleRetrySave = () => {
    if (!lastPayloadRef.current || saveStatus === 'saving') return;
    playSound('click');
    void persistResultPayload(lastPayloadRef.current);
  };

  const triggerConfetti = () => {
    const duration = 2000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 28, spread: 360, ticks: 55, zIndex: 9999 };
    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval = window.setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        window.clearInterval(interval);
        return;
      }
      const particleCount = Math.round(35 * (timeLeft / duration));
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.15, 0.35), y: Math.random() - 0.15 },
      });
      confetti({
        ...defaults,
        particleCount,
        origin: { x: randomInRange(0.65, 0.85), y: Math.random() - 0.15 },
      });
    }, 380);
  };

  // STEP 1
  const handleNameSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInfo.name.trim()) {
      playSound('click');
      setStage('STEP_2_CLASS');
    }
  };

  // STEP 2
  const handleClassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInfo.grade && userInfo.className.trim()) {
      playSound('click');
      setStage('STEP_3_GREETING');
    }
  };

  // STEP 3
  const handleGreetingNext = () => {
    playSound('click');
    setStage('SUBJECT_SELECTION');
  };

  // Open Leaderboard
  const openLeaderboard = () => {
    playSound('click');
    if (stage !== 'STATISTICS') {
      setPreviousStageBeforeStats(stage);
    }
    setStage('STATISTICS');
    fetchResults();
  };

  // SUBJECT SELECTION
  const handleSubjectSelect = (subject: Subject) => {
    if (!userInfo.grade) return;
    const questions = questionBank[userInfo.grade][subject] || [];
    if (questions.length === 0) return;

    playSound('click');
    setSaveStatus('idle');
    setSaveError(null);
    setQuizState({
      currentQuestionIndex: 0,
      answers: {},
      selectedSubject: subject,
      questions: shuffleQuestions(questions),
    });
    setStage('QUIZ');
  };

  // QUIZ STAGE
  const currentQuestions = quizState.questions;

  // Record answer ONLY (do not grade or play correct/wrong sound during the quiz)
  const handleAnswerSelect = (questionIndex: number, optionIndex: number) => {
    playSound('click');
    setQuizState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionIndex]: optionIndex },
    }));
  };

  const handleQuestionChange = (index: number) => {
    if (index < 0 || index >= currentQuestions.length) return;
    playSound('click');
    setQuizState((prev) => ({ ...prev, currentQuestionIndex: index }));
  };

  const handleSubmitQuiz = () => {
    if (!quizState.selectedSubject) return;
    const correctCount = currentQuestions.reduce(
      (sum, q, idx) => (quizState.answers[idx] === q.correctAnswerIndex ? sum + 1 : sum),
      0
    );
    submitResult(correctCount, currentQuestions.length, quizState.selectedSubject);
    setStage('RESULT');
    playSound('cheer');
    if (correctCount / Math.max(currentQuestions.length, 1) >= 0.5) {
      triggerConfetti();
    }
  };

  const resetAll = () => {
    playSound('click');
    setUserInfo({ name: '', grade: '', className: '', school: SCHOOL_NAME });
    setQuizState({ currentQuestionIndex: 0, answers: {}, selectedSubject: null, questions: [] });
    setSaveStatus('idle');
    setSaveError(null);
    setStage('STEP_1_NAME');
  };

  const selectAnotherSubject = () => {
    playSound('click');
    setQuizState({ currentQuestionIndex: 0, answers: {}, selectedSubject: null, questions: [] });
    setSaveStatus('idle');
    setSaveError(null);
    setStage('SUBJECT_SELECTION');
  };

  const getSubjectDescription = (subject: Subject, grade: Grade | '') => {
    if (subject === 'Tin học') {
      if (grade === '4') {
        return 'Phần cứng và phần mềm, gõ bàn phím đúng cách, thông tin trên trang web, tìm kiếm trên Internet, tệp và thư mục, sử dụng phần mềm khi được phép (Bài 1–6).';
      }
      if (grade === '5') {
        return 'Ứng dụng máy tính, công cụ tìm kiếm tệp/thư mục, bản quyền thông tin, soạn thảo văn bản, đồ họa Paint và tương tác trực tuyến.';
      }
      return 'Thông tin và quyết định, xử lí thông tin, máy tính và em, làm việc với máy tính, bàn phím, Internet và sắp xếp để dễ tìm (Bài 1–7).';
    }
    if (subject === 'Công nghệ' && grade === '3') {
      return 'Tự nhiên và công nghệ, sử dụng đèn học, quạt điện, máy thu thanh, máy thu hình và an toàn với môi trường công nghệ trong gia đình (Bài 1–6).';
    }
    if (subject === 'Công nghệ' && grade === '4') {
      return 'Lợi ích và các loại hoa, cây cảnh phổ biến; vật liệu, dụng cụ; gieo hạt, trồng và chăm sóc hoa, cây cảnh trong chậu (Bài 1–6 tiết 1).';
    }
    if (subject === 'Công nghệ' && grade === '5') {
      return 'Vai trò của công nghệ, nhà sáng chế, tìm hiểu thiết kế, thiết kế sản phẩm và sử dụng điện thoại (Bài 1–5).';
    }
    return 'Đề cương ôn tập Học kỳ I môn Công nghệ đang được cập nhật.';
  };

  const isOnboarding =
    stage === 'STEP_1_NAME' || stage === 'STEP_2_CLASS' || stage === 'STEP_3_GREETING';

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-slate-900">
      {/* Top Bar Contract: Single clean row */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 md:px-8 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => {
            if (isOnboarding) return;
            selectAnotherSubject();
          }}
          className={`flex items-center gap-2.5 text-left shrink-0 whitespace-nowrap ${
            isOnboarding ? 'cursor-default' : 'cursor-pointer'
          }`}
        >
          <div className="w-9 h-9 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
            <BookOpenCheck className="w-5 h-5" />
          </div>
          <span className="font-extrabold text-sm md:text-base tracking-tight text-slate-900">
            {SCHOOL_NAME}
          </span>
        </button>

        <nav className="hidden sm:flex items-center gap-5 text-xs md:text-sm font-medium text-slate-500">
          <span className="whitespace-nowrap shrink-0">Ôn tập kiểm tra {SEMESTER_LABEL}</span>
          <span className="text-slate-300" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0 tabular-nums">Năm học {SCHOOL_YEAR}</span>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {stage !== 'STATISTICS' && (
            <button
              type="button"
              onClick={openLeaderboard}
              className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              Bảng xếp hạng
            </button>
          )}

          {userInfo.name && userInfo.className && !isOnboarding ? (
            <button
              type="button"
              onClick={resetAll}
              title="Đổi học sinh khác"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap max-w-[180px]"
            >
              <GraduationCap className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span className="truncate">
                {userInfo.name} ({userInfo.className})
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={openLeaderboard}
              className="md:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-800 text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-500" />
              Xếp hạng
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8 md:py-12">
        <AnimatePresence mode="wait">
          {/* STEP 1: ENTER NAME */}
          {stage === 'STEP_1_NAME' && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-8 md:p-10"
            >
              <p className="text-xs font-semibold text-blue-700 mb-2">
                {SCHOOL_NAME} · Năm học {SCHOOL_YEAR}
              </p>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                Ôn tập kiểm tra {SEMESTER_LABEL}
              </h1>
              <p className="text-sm text-slate-600 mb-7 leading-relaxed">
                Nhập họ và tên của em để bắt đầu làm bài ôn tập môn Tin học và Công nghệ.
              </p>

              <form onSubmit={handleNameSubmit} className="space-y-5">
                <div>
                  <label
                    htmlFor="student-name"
                    className="block text-xs font-semibold text-slate-700 mb-2"
                  >
                    Họ và tên học sinh
                  </label>
                  <div className="relative">
                    <UserRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="student-name"
                      type="text"
                      required
                      maxLength={100}
                      autoFocus
                      placeholder="Ví dụ: Nguyễn Minh Anh"
                      value={userInfo.name}
                      onChange={(e) => setUserInfo({ ...userInfo, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-300 bg-white text-slate-900 font-semibold text-sm md:text-base placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm md:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  Tiếp theo
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-center">
                <button
                  type="button"
                  onClick={openLeaderboard}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer"
                >
                  <Trophy className="w-4 h-4 text-amber-500" />
                  Xem bảng xếp hạng toàn trường
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: SELECT GRADE & CLASS */}
          {stage === 'STEP_2_CLASS' && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-8 md:p-10"
            >
              <p className="text-xs font-semibold text-blue-700 mb-2">
                {SCHOOL_NAME} · Năm học {SCHOOL_YEAR}
              </p>
              <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight mb-1">
                Chọn khối và lớp
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Học sinh: <strong className="text-slate-900">{userInfo.name}</strong>
              </p>

              <form onSubmit={handleClassSubmit} className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    Trường học
                  </label>
                  <div className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-semibold">
                    Trường {SCHOOL_NAME}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    Chọn khối
                  </span>
                  <div className="grid grid-cols-3 gap-2.5">
                    {(['3', '4', '5'] as Grade[]).map((grade) => {
                      const active = userInfo.grade === grade;
                      return (
                        <button
                          key={grade}
                          type="button"
                          onClick={() =>
                            setUserInfo({ ...userInfo, grade, className: '' })
                          }
                          className={`py-2.5 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${
                            active
                              ? 'bg-blue-600 border-blue-600 text-white'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                          }`}
                        >
                          Khối {grade}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700 mb-2">
                    Chọn lớp
                  </span>
                  {userInfo.grade ? (
                    <div className="grid grid-cols-4 gap-2.5">
                      {CLASSES_BY_GRADE[userInfo.grade].map((cls) => {
                        const active = userInfo.className === cls;
                        return (
                          <button
                            key={cls}
                            type="button"
                            onClick={() => setUserInfo({ ...userInfo, className: cls })}
                            className={`py-2.5 rounded-xl border text-sm font-bold transition-colors cursor-pointer ${
                              active
                                ? 'bg-blue-50 border-blue-600 text-blue-700 ring-1 ring-blue-600'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                            }`}
                          >
                            {cls}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 py-5 text-center text-xs text-slate-500">
                      Hãy chọn khối trước để hiển thị danh sách lớp (3A1–3A8, 4A1–4A8, 5A1–5A8).
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStage('STEP_1_NAME')}
                    className="inline-flex items-center justify-center gap-1 px-4 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    Quay lại
                  </button>
                  <button
                    type="submit"
                    disabled={!userInfo.grade || !userInfo.className}
                    className="flex-1 py-3 px-5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed text-white font-bold text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Tiếp tục
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}

          {/* STEP 3: GREETING */}
          {stage === 'STEP_3_GREETING' && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-sm p-8 md:p-10 text-center"
            >
              <p className="text-xs font-semibold text-blue-700 mb-3">
                Trường {SCHOOL_NAME} · Lớp {userInfo.className} · Khối {userInfo.grade}
              </p>
              <h2 className="text-xl font-bold text-slate-700 mb-1">Chào mừng em</h2>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-6">
                {userInfo.name}
              </h1>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 mb-7 text-left text-sm text-slate-700 leading-relaxed space-y-2">
                <p>
                  Em chuẩn bị bước vào ôn tập kiểm tra <strong>{SEMESTER_LABEL}</strong> năm học{' '}
                  <strong>{SCHOOL_YEAR}</strong>.
                </p>
                <p>
                  Trong lúc làm bài, hệ thống chỉ <strong>ghi nhận đáp án</strong> và chưa báo đúng/sai ngay. Em cần làm đủ tất cả câu hỏi thì nút <strong>Nộp bài</strong> mới xuất hiện. Sau khi nộp sẽ hiển thị điểm và thống kê câu đúng, câu sai, câu chưa làm.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setStage('STEP_2_CLASS')}
                  className="px-5 py-3.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold cursor-pointer"
                >
                  Sửa thông tin
                </button>
                <button
                  type="button"
                  onClick={handleGreetingNext}
                  className="flex-1 py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm md:text-base transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  Vào chọn môn ôn tập
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* SUBJECT SELECTION */}
          {stage === 'SUBJECT_SELECTION' && (
            <motion.div
              key="subject_selection"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="w-full max-w-4xl mx-auto"
            >
              <div className="text-center mb-9">
                <p className="text-xs font-semibold text-blue-700 mb-2">
                  {SCHOOL_NAME} · Lớp {userInfo.className} · Năm học {SCHOOL_YEAR}
                </p>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight mb-2">
                  Ôn tập kiểm tra {SEMESTER_LABEL}
                </h2>
                <p className="text-sm md:text-base text-slate-600">
                  Chọn môn học để bắt đầu làm bài ôn tập cho Khối {userInfo.grade}.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 items-stretch">
                {(['Tin học', 'Công nghệ'] as Subject[]).map((subject) => {
                  const isTinHoc = subject === 'Tin học';
                  const count = userInfo.grade
                    ? (questionBank[userInfo.grade][subject] || []).length
                    : 0;
                  const hasQuestions = count > 0;

                  return (
                    <div
                      key={subject}
                      className="bg-white border border-slate-200 rounded-2xl p-7 shadow-sm flex flex-col"
                    >
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                            isTinHoc
                              ? 'bg-blue-50 text-blue-600'
                              : 'bg-orange-50 text-orange-600'
                          }`}
                        >
                          {isTinHoc ? (
                            <Laptop className="w-6 h-6" />
                          ) : (
                            <Wrench className="w-6 h-6" />
                          )}
                        </div>
                        <span
                          className={`text-xs font-semibold tabular-nums ${
                            hasQuestions ? 'text-emerald-700' : 'text-slate-400'
                          }`}
                        >
                          {hasQuestions ? `${count} câu · xáo trộn` : 'Chưa có câu hỏi'}
                        </span>
                      </div>

                      <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                        Môn {subject} — Khối {userInfo.grade}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-7 flex-1">
                        {getSubjectDescription(subject, userInfo.grade)}
                      </p>

                      <button
                        type="button"
                        disabled={!hasQuestions}
                        onClick={() => handleSubjectSelect(subject)}
                        className={`w-full py-3.5 px-5 rounded-xl text-sm font-bold transition-colors flex items-center justify-center gap-2 ${
                          hasQuestions
                            ? isTinHoc
                              ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                              : 'bg-orange-600 hover:bg-orange-700 text-white cursor-pointer'
                            : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        {hasQuestions ? (
                          <>
                            Bắt đầu làm bài
                            <ArrowRight className="w-4 h-4" />
                          </>
                        ) : (
                          'Đang cập nhật đề cương mới'
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={openLeaderboard}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <Trophy className="w-4 h-4 text-amber-500" />
                  Xem bảng xếp hạng
                </button>
                <button
                  type="button"
                  onClick={resetAll}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800 underline underline-offset-4 cursor-pointer"
                >
                  Đổi học sinh khác
                </button>
              </div>
            </motion.div>
          )}

          {/* QUIZ STAGE */}
          {stage === 'QUIZ' && quizState.selectedSubject && userInfo.grade && currentQuestions.length > 0 && (
            <QuizView
              subject={quizState.selectedSubject}
              grade={userInfo.grade}
              className={userInfo.className}
              studentName={userInfo.name}
              questions={currentQuestions}
              answers={quizState.answers}
              currentQuestionIndex={quizState.currentQuestionIndex}
              onSelectAnswer={handleAnswerSelect}
              onChangeQuestion={handleQuestionChange}
              onSubmitQuiz={handleSubmitQuiz}
              onExit={selectAnotherSubject}
            />
          )}

          {/* RESULT STAGE */}
          {stage === 'RESULT' && quizState.selectedSubject && userInfo.grade && (
            <ResultView
              studentName={userInfo.name}
              grade={userInfo.grade}
              className={userInfo.className}
              subject={quizState.selectedSubject}
              questions={currentQuestions}
              answers={quizState.answers}
              saveStatus={saveStatus}
              saveError={saveError}
              onRetrySave={handleRetrySave}
              onRetry={() => {
                playSound('click');
                setSaveStatus('idle');
                setSaveError(null);
                const bank =
                  userInfo.grade && quizState.selectedSubject
                    ? questionBank[userInfo.grade][quizState.selectedSubject] || []
                    : [];
                setQuizState({
                  currentQuestionIndex: 0,
                  answers: {},
                  selectedSubject: quizState.selectedSubject,
                  questions: shuffleQuestions(bank),
                });
                setStage('QUIZ');
              }}
              onOpenLeaderboard={openLeaderboard}
              onBackToSubjects={selectAnotherSubject}
            />
          )}

          {/* LEADERBOARD STAGE */}
          {stage === 'STATISTICS' && (
            <Leaderboard
              results={allResults}
              loading={loadingResults}
              error={resultsError}
              defaultGrade={userInfo.grade}
              onRefresh={fetchResults}
              onClose={() => {
                playSound('click');
                if (
                  previousStageBeforeStats === 'SUBJECT_SELECTION' ||
                  previousStageBeforeStats === 'RESULT'
                ) {
                  setStage(previousStageBeforeStats);
                } else {
                  setStage('STEP_1_NAME');
                }
              }}
            />
          )}
        </AnimatePresence>
      </main>

      <footer className="border-t border-slate-200 bg-white/80 px-6 py-4 text-center text-xs text-slate-500">
        <span>Trường {SCHOOL_NAME}</span>
        <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
        <span className="tabular-nums">Năm học {SCHOOL_YEAR}</span>
        <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
        <span>Ôn tập kiểm tra {SEMESTER_LABEL}</span>
      </footer>
    </div>
  );
}
