import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Download,
  RefreshCw,
  Search,
  Trophy,
  ArrowLeft,
} from 'lucide-react';
import {
  ALL_CLASSES,
  CLASSES_BY_GRADE,
  Grade,
  SCHOOL_NAME,
  SCHOOL_YEAR,
  SEMESTER_LABEL,
  Subject,
} from '../data/questions';

export interface QuizResultRecord {
  id: string;
  name: string;
  grade: string;
  className: string;
  school: string;
  subject: Subject;
  score: number;
  total: number;
  timestamp: string;
}

interface LeaderboardProps {
  results: QuizResultRecord[];
  loading: boolean;
  error: string | null;
  defaultGrade: Grade | '';
  onRefresh: () => void;
  onClose: () => void;
}

export default function Leaderboard({
  results,
  loading,
  error,
  defaultGrade,
  onRefresh,
  onClose,
}: LeaderboardProps) {
  const [gradeFilter, setGradeFilter] = useState<'ALL' | Grade>(defaultGrade || 'ALL');
  const [classFilter, setClassFilter] = useState<string>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<'ALL' | Subject>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const availableClasses =
    gradeFilter === 'ALL' ? ALL_CLASSES : CLASSES_BY_GRADE[gradeFilter];

  const handleGradeChange = (nextGrade: 'ALL' | Grade) => {
    setGradeFilter(nextGrade);
    if (
      classFilter !== 'ALL' &&
      nextGrade !== 'ALL' &&
      !CLASSES_BY_GRADE[nextGrade].includes(classFilter)
    ) {
      setClassFilter('ALL');
    }
  };

  const rankedResults = useMemo(() => {
    const normalizedSearch = searchQuery.trim().toLowerCase();

    const filtered = results.filter((item) => {
      if ((item.school || '').trim() !== SCHOOL_NAME) return false;
      if (gradeFilter !== 'ALL' && String(item.grade) !== gradeFilter) return false;
      if (classFilter !== 'ALL' && (item.className || '').trim() !== classFilter) return false;
      if (subjectFilter !== 'ALL' && item.subject !== subjectFilter) return false;
      if (
        normalizedSearch &&
        !(item.name || '').toLowerCase().includes(normalizedSearch) &&
        !(item.className || '').toLowerCase().includes(normalizedSearch)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      const ratioA = a.total > 0 ? a.score / a.total : 0;
      const ratioB = b.total > 0 ? b.score / b.total : 0;
      if (ratioB !== ratioA) return ratioB - ratioA;
      if (b.score !== a.score) return b.score - a.score;
      return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime();
    });

    let currentRank = 0;
    let prevRatio = -1;
    let prevScore = -1;

    return sorted.map((item, idx) => {
      const ratio = item.total > 0 ? item.score / item.total : 0;
      const score10 = Math.round(ratio * 100) / 10;
      if (ratio !== prevRatio || item.score !== prevScore) {
        currentRank = idx + 1;
        prevRatio = ratio;
        prevScore = item.score;
      }
      return {
        ...item,
        rank: currentRank,
        ratio,
        score10,
      };
    });
  }, [results, gradeFilter, classFilter, subjectFilter, searchQuery]);

  const stats = useMemo(() => {
    if (rankedResults.length === 0) {
      return {
        totalAttempts: 0,
        avgScore10: 0,
        highestScore10: 0,
        topClass: '—',
      };
    }

    const totalAttempts = rankedResults.length;
    const avgScore10 =
      Math.round(
        (rankedResults.reduce((sum, r) => sum + r.score10, 0) / totalAttempts) * 10
      ) / 10;
    const highestScore10 = Math.max(...rankedResults.map((r) => r.score10));

    const classAgg = new Map<string, { sum: number; count: number }>();
    rankedResults.forEach((r) => {
      const entry = classAgg.get(r.className) || { sum: 0, count: 0 };
      entry.sum += r.score10;
      entry.count += 1;
      classAgg.set(r.className, entry);
    });

    let topClass = '—';
    let bestAvg = -1;
    classAgg.forEach((val, cls) => {
      const avg = val.sum / val.count;
      if (avg > bestAvg) {
        bestAvg = avg;
        topClass = `Lớp ${cls}`;
      }
    });

    return { totalAttempts, avgScore10, highestScore10, topClass };
  }, [rankedResults]);

  const exportCsv = () => {
    const headers = [
      'Hạng',
      'Họ và tên',
      'Khối',
      'Lớp',
      'Trường',
      'Môn học',
      'Số câu đúng',
      'Tổng số câu',
      'Điểm hệ 10',
      'Thời gian nộp',
    ];
    const rows = rankedResults.map((res) => [
      res.rank,
      `"${res.name.replace(/"/g, '""')}"`,
      res.grade,
      `"${res.className}"`,
      `"${res.school}"`,
      `"${res.subject}"`,
      res.score,
      res.total,
      res.score10.toFixed(1),
      `"${new Date(res.timestamp).toLocaleString('vi-VN')}"`,
    ]);
    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

    const blob = new Blob(['\ufeff' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `bang_xep_hang_TH_Ngo_Gia_Tu_${SEMESTER_LABEL.replace(/\s+/g, '_')}_2026_2027.csv`
    );
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const podiumTop3 = rankedResults.slice(0, 3);
  const podiumOrder =
    podiumTop3.length === 3
      ? [podiumTop3[1], podiumTop3[0], podiumTop3[2]]
      : podiumTop3;

  return (
    <motion.div
      key="leaderboard"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.22 }}
      className="w-full max-w-5xl mx-auto"
    >
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        {/* Clean Editorial Header */}
        <div className="px-6 md:px-8 py-6 bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs text-slate-300 font-medium mb-1">
              {SCHOOL_NAME} · {SEMESTER_LABEL} · Năm học {SCHOOL_YEAR}
            </p>
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight flex items-center gap-2.5">
              <Trophy className="w-6 h-6 text-amber-400 shrink-0" />
              Bảng xếp hạng ôn tập
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
              Làm mới
            </button>
            <button
              type="button"
              onClick={exportCsv}
              disabled={rankedResults.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 disabled:opacity-45 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              Xuất CSV
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white text-slate-900 hover:bg-slate-100 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4" />
              Quay lại
            </button>
          </div>
        </div>

        {/* Summary KPI Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 border-b border-slate-200 bg-slate-50">
          <div className="p-4 md:px-6 border-b md:border-b-0 border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Lượt làm bài</div>
            <div className="text-2xl font-extrabold text-slate-900 tabular-nums">
              {stats.totalAttempts}
            </div>
          </div>
          <div className="p-4 md:px-6 border-b md:border-b-0 md:border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Điểm trung bình</div>
            <div className="text-2xl font-extrabold text-blue-700 tabular-nums">
              {stats.totalAttempts > 0 ? stats.avgScore10.toFixed(1).replace('.', ',') : '—'}
            </div>
          </div>
          <div className="p-4 md:px-6 border-r border-slate-200">
            <div className="text-xs text-slate-500 font-medium mb-1">Điểm cao nhất</div>
            <div className="text-2xl font-extrabold text-emerald-700 tabular-nums">
              {stats.totalAttempts > 0
                ? stats.highestScore10.toFixed(1).replace('.', ',')
                : '—'}
            </div>
          </div>
          <div className="p-4 md:px-6">
            <div className="text-xs text-slate-500 font-medium mb-1">Lớp dẫn đầu</div>
            <div className="text-2xl font-extrabold text-slate-900 truncate">
              {stats.topClass}
            </div>
          </div>
        </div>

        {/* Filter Toolbar */}
        <div className="px-5 md:px-8 py-4 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
          <div className="flex flex-wrap items-center gap-3">
            {/* Grade filter */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              {(['ALL', '3', '4', '5'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => handleGradeChange(g)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    gradeFilter === g
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {g === 'ALL' ? 'Tất cả khối' : `Khối ${g}`}
                </button>
              ))}
            </div>

            {/* Class select */}
            <select
              aria-label="Lọc theo lớp"
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="ALL">Tất cả lớp</option>
              {availableClasses.map((cls) => (
                <option key={cls} value={cls}>
                  Lớp {cls}
                </option>
              ))}
            </select>

            {/* Subject filter */}
            <select
              aria-label="Lọc theo môn học"
              value={subjectFilter}
              onChange={(e) => setSubjectFilter(e.target.value as 'ALL' | Subject)}
              className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
            >
              <option value="ALL">Tất cả môn</option>
              <option value="Tin học">Tin học</option>
              <option value="Công nghệ">Công nghệ</option>
            </select>
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm tên học sinh..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50 focus:bg-white text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Body Content */}
        <div className="p-5 md:p-8">
          {error ? (
            <div className="py-12 text-center">
              <p className="text-sm font-semibold text-rose-600 mb-2">
                Không thể tải dữ liệu bảng xếp hạng.
              </p>
              <p className="text-xs text-slate-500 mb-4">{error}</p>
              <button
                type="button"
                onClick={onRefresh}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 cursor-pointer"
              >
                Thử lại
              </button>
            </div>
          ) : loading ? (
            <div className="py-16 text-center text-sm text-slate-500">
              Đang tải bảng xếp hạng...
            </div>
          ) : rankedResults.length === 0 ? (
            <div className="py-16 text-center">
              <Award className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-base font-bold text-slate-700 mb-1">
                Chưa có kết quả phù hợp
              </p>
              <p className="text-xs sm:text-sm text-slate-500">
                Hãy hoàn thành bài ôn tập đầu tiên của {SCHOOL_NAME} ({SEMESTER_LABEL} ·{' '}
                {SCHOOL_YEAR}) để ghi tên lên bảng xếp hạng.
              </p>
            </div>
          ) : (
            <>
              {/* Top 3 Podium */}
              {podiumTop3.length > 0 && (
                <div className="mb-8">
                  <div
                    className={`grid gap-4 items-end ${
                      podiumTop3.length === 1
                        ? 'grid-cols-1 max-w-sm mx-auto'
                        : podiumTop3.length === 2
                        ? 'grid-cols-2 max-w-xl mx-auto'
                        : 'grid-cols-1 sm:grid-cols-3'
                    }`}
                  >
                    {podiumOrder.map((entry) => {
                      const isFirst = entry.rank === 1;
                      const isSecond = entry.rank === 2;
                      const tone = isFirst
                        ? {
                            card: 'bg-amber-50/80 border-amber-300 sm:pb-8 sm:pt-6',
                            badge: 'bg-amber-500 text-white',
                            score: 'text-amber-700',
                          }
                        : isSecond
                        ? {
                            card: 'bg-slate-50 border-slate-300',
                            badge: 'bg-slate-500 text-white',
                            score: 'text-slate-800',
                          }
                        : {
                            card: 'bg-orange-50/60 border-orange-200',
                            badge: 'bg-orange-700 text-white',
                            score: 'text-orange-800',
                          };

                      return (
                        <div
                          key={entry.id}
                          className={`rounded-xl border p-5 text-center transition-colors ${tone.card}`}
                        >
                          <div
                            className={`inline-flex items-center justify-center w-9 h-9 rounded-full text-sm font-extrabold tabular-nums mb-3 ${tone.badge}`}
                          >
                            {entry.rank}
                          </div>
                          <div className="text-base font-bold text-slate-900 truncate">
                            {entry.name}
                          </div>
                          <div className="text-xs text-slate-600 mt-0.5 mb-3">
                            Lớp {entry.className} · {entry.subject}
                          </div>
                          <div className={`text-2xl font-extrabold tabular-nums ${tone.score}`}>
                            {entry.score10.toFixed(1).replace('.', ',')} điểm
                          </div>
                          <div className="text-xs text-slate-500 tabular-nums mt-0.5">
                            Đúng {entry.score}/{entry.total} câu
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Desktop Ranked Table */}
              <div className="hidden md:block overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500">
                      <th className="py-3 pl-5 pr-3 w-20">Hạng</th>
                      <th className="py-3 px-3">Học sinh</th>
                      <th className="py-3 px-3 w-28">Lớp</th>
                      <th className="py-3 px-3 w-32">Môn học</th>
                      <th className="py-3 px-3 w-48">Số câu đúng</th>
                      <th className="py-3 px-3 w-28 text-right">Điểm 10</th>
                      <th className="py-3 pl-3 pr-5 w-40 text-right">Thời gian</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {rankedResults.map((res) => (
                      <tr key={res.id} className="hover:bg-slate-50/80 transition-colors">
                        <td className="py-3.5 pl-5 pr-3 font-bold tabular-nums text-slate-700">
                          #{res.rank}
                        </td>
                        <td className="py-3.5 px-3 font-semibold text-slate-900">
                          {res.name}
                        </td>
                        <td className="py-3.5 px-3 text-slate-700 font-medium">
                          {res.className}
                        </td>
                        <td className="py-3.5 px-3 text-slate-600">
                          <span
                            className={`font-semibold ${
                              res.subject === 'Tin học' ? 'text-blue-700' : 'text-orange-700'
                            }`}
                          >
                            {res.subject}
                          </span>
                        </td>
                        <td className="py-3.5 px-3">
                          <div className="flex items-center gap-3">
                            <span className="font-semibold text-slate-800 tabular-nums w-12 shrink-0">
                              {res.score}/{res.total}
                            </span>
                            <div className="h-2 flex-1 bg-slate-100 rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${
                                  res.ratio >= 0.8
                                    ? 'bg-emerald-500'
                                    : res.ratio >= 0.5
                                    ? 'bg-amber-500'
                                    : 'bg-rose-500'
                                }`}
                                style={{ width: `${Math.round(res.ratio * 100)}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td className="py-3.5 px-3 text-right font-extrabold text-slate-900 tabular-nums">
                          {res.score10.toFixed(1).replace('.', ',')}
                        </td>
                        <td className="py-3.5 pl-3 pr-5 text-right text-xs text-slate-500 tabular-nums whitespace-nowrap">
                          {new Date(res.timestamp).toLocaleString('vi-VN', {
                            day: '2-digit',
                            month: '2-digit',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Ranked Cards */}
              <div className="md:hidden divide-y divide-slate-200 border border-slate-200 rounded-xl overflow-hidden">
                {rankedResults.map((res) => (
                  <div key={res.id} className="p-4 bg-white">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-extrabold text-slate-500 tabular-nums">
                            #{res.rank}
                          </span>
                          <span className="font-bold text-slate-900 truncate">{res.name}</span>
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">
                          Lớp {res.className} ·{' '}
                          <span
                            className={
                              res.subject === 'Tin học'
                                ? 'text-blue-700 font-medium'
                                : 'text-orange-700 font-medium'
                            }
                          >
                            {res.subject}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div className="text-lg font-extrabold text-slate-900 tabular-nums">
                          {res.score10.toFixed(1).replace('.', ',')} đ
                        </div>
                        <div className="text-xs text-slate-500 tabular-nums">
                          {res.score}/{res.total} câu
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <div className="h-1.5 flex-1 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            res.ratio >= 0.8
                              ? 'bg-emerald-500'
                              : res.ratio >= 0.5
                              ? 'bg-amber-500'
                              : 'bg-rose-500'
                          }`}
                          style={{ width: `${Math.round(res.ratio * 100)}%` }}
                        />
                      </div>
                      <span className="text-[11px] text-slate-400 tabular-nums shrink-0">
                        {new Date(res.timestamp).toLocaleString('vi-VN', {
                          day: '2-digit',
                          month: '2-digit',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </motion.div>
  );
}
