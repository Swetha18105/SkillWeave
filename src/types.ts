export type UserType = 'student' | 'admin' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  type: 'student' | 'admin';
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  duration: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  lessonId: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface StudentProgress {
  studentId: string;
  lessonId: string;
  completed: boolean;
  score?: number;
}
