export type Grade = '3' | '4' | '5';
export type Subject = 'Công nghệ' | 'Tin học';

export interface QuestionOptionImage {
  src: string;
  alt: string;
  label?: string;
}

export interface QuestionImage {
  src: string;
  alt: string;
}

export interface Question {
  id: string;
  text: string;
  image?: QuestionImage;
  options: string[];
  optionImages?: QuestionOptionImage[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface EssayQuestion {
  id: string;
  text: string;
  suggestedAnswer: string;
}

import { grade3TinHoc, grade3CongNghe, grade3Essay } from './questions/grade3';
import { grade4TinHoc, grade4CongNghe, grade4Essay } from './questions/grade4';
import { grade5TinHoc, grade5CongNghe, grade5Essay } from './questions/grade5';

export const SCHOOL_NAME = 'TH Ngô Gia Tự';
export const SCHOOL_YEAR = '2026 - 2027';
export const SEMESTER_LABEL = 'Học kỳ I';

export const CLASSES_BY_GRADE: Record<Grade, string[]> = {
  '3': ['3A1', '3A2', '3A3', '3A4', '3A5', '3A6', '3A7', '3A8'],
  '4': ['4A1', '4A2', '4A3', '4A4', '4A5', '4A6', '4A7', '4A8'],
  '5': ['5A1', '5A2', '5A3', '5A4', '5A5', '5A6', '5A7', '5A8'],
};

export const ALL_CLASSES: string[] = [
  ...CLASSES_BY_GRADE['3'],
  ...CLASSES_BY_GRADE['4'],
  ...CLASSES_BY_GRADE['5'],
];

export const essayBank: Record<Grade, Record<Subject, EssayQuestion[]>> = {
  '3': {
    'Tin học': grade3Essay.filter((e) => e.id.startsWith('e_t')),
    'Công nghệ': grade3Essay.filter((e) => e.id.startsWith('e_c')),
  },
  '4': {
    'Tin học': grade4Essay.filter((e) => e.id.startsWith('e_t')),
    'Công nghệ': grade4Essay.filter((e) => e.id.startsWith('e_c')),
  },
  '5': {
    'Tin học': grade5Essay.filter((e) => e.id.startsWith('e_t')),
    'Công nghệ': grade5Essay.filter((e) => e.id.startsWith('e_c')),
  },
};

export const questionBank: Record<Grade, Record<Subject, Question[]>> = {
  '3': {
    'Tin học': grade3TinHoc,
    'Công nghệ': grade3CongNghe,
  },
  '4': {
    'Tin học': grade4TinHoc,
    'Công nghệ': grade4CongNghe,
  },
  '5': {
    'Tin học': grade5TinHoc,
    'Công nghệ': grade5CongNghe,
  },
};

export function shuffleQuestions(questions: Question[]): Question[] {
  const result = [...questions];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

