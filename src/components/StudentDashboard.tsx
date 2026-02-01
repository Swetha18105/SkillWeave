import React, { useState } from 'react';
import { BookOpen, Play, CheckCircle, Clock } from 'lucide-react';
import { Lesson } from '../types';

interface StudentDashboardProps {
  userName: string;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({ userName }) => {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);
  const [completedLessons, setCompletedLessons] = useState<Set<string>>(
    new Set(['1', '2'])
  );

  const lessons: Lesson[] = [
    {
      id: '1',
      title: 'Introduction to Web Development',
      description: 'Learn the basics of HTML, CSS, and JavaScript',
      content:
        'Web development is the process of creating websites and web applications. In this lesson, you will learn about HTML (structure), CSS (styling), and JavaScript (interactivity).',
      category: 'Web Development',
      duration: 45,
    },
    {
      id: '2',
      title: 'React Fundamentals',
      description: 'Master React components and hooks',
      content:
        'React is a JavaScript library for building user interfaces. Learn about components, JSX, hooks, and state management to build modern web applications.',
      category: 'Frontend',
      duration: 60,
    },
    {
      id: '3',
      title: 'TypeScript Essentials',
      description: 'Type-safe JavaScript development',
      content:
        'TypeScript adds static typing to JavaScript. Learn about types, interfaces, generics, and how to use TypeScript in your projects.',
      category: 'Programming',
      duration: 50,
    },
    {
      id: '4',
      title: 'Tailwind CSS Mastery',
      description: 'Build beautiful UIs with utility-first CSS',
      content:
        'Tailwind CSS is a utility-first CSS framework. Learn how to use classes to build responsive and attractive user interfaces quickly.',
      category: 'Styling',
      duration: 40,
    },
  ];

  const quizzes = [
    {
      id: 'q1',
      title: 'Web Development Basics Quiz',
      lessonId: '1',
      questions: 5,
    },
    {
      id: 'q2',
      title: 'React Components Quiz',
      lessonId: '2',
      questions: 8,
    },
  ];

  const handleMarkComplete = (lessonId: string) => {
    const newCompleted = new Set(completedLessons);
    newCompleted.add(lessonId);
    setCompletedLessons(newCompleted);
  };

  const completionPercentage = Math.round(
    (completedLessons.size / lessons.length) * 100
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Welcome, {userName}! 👋
          </h1>
          <p className="text-gray-600">
            Continue your learning journey with SkillWeave
          </p>
        </div>

        {/* Progress Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Lessons Completed</p>
                <p className="text-3xl font-bold text-purple-600">
                  {completedLessons.size}
                </p>
              </div>
              <BookOpen className="w-12 h-12 text-purple-200" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Completion</p>
                <p className="text-3xl font-bold text-blue-600">
                  {completionPercentage}%
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-600 font-bold">
                  {completionPercentage}%
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">In Progress</p>
                <p className="text-3xl font-bold text-cyan-600">
                  {lessons.length - completedLessons.size}
                </p>
              </div>
              <Clock className="w-12 h-12 text-cyan-200" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Quizzes Available</p>
                <p className="text-3xl font-bold text-green-600">
                  {quizzes.length}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                📝
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Lessons Section */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">📚 Available Lessons</h2>
            <div className="space-y-4">
              {lessons.map((lesson, index) => {
                const gradients = [
                  'from-blue-400 to-cyan-500',
                  'from-purple-400 to-pink-500',
                  'from-green-400 to-emerald-500',
                  'from-orange-400 to-red-500'
                ];
                const gradient = gradients[index % gradients.length];
                return (
                  <div
                    key={lesson.id}
                    className={`bg-gradient-to-r ${gradient} rounded-xl shadow-lg hover:shadow-2xl transition-all p-6 cursor-pointer transform hover:scale-105`}
                    onClick={() => setSelectedLesson(lesson)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-bold text-white">
                            {lesson.title}
                          </h3>
                          {completedLessons.has(lesson.id) && (
                            <CheckCircle className="w-5 h-5 text-yellow-300" />
                          )}
                        </div>
                        <p className="text-white text-sm mb-3 opacity-90">
                          {lesson.description}
                        </p>
                        <div className="flex flex-wrap gap-3 text-sm">
                          <span className="bg-white bg-opacity-30 text-white px-3 py-1 rounded-full">
                            {lesson.category}
                          </span>
                          <span className="text-white flex items-center gap-1 opacity-90">
                            ⏱️ {lesson.duration} min
                          </span>
                        </div>
                      </div>
                      <Play className="w-6 h-6 text-white flex-shrink-0 ml-4" />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Lesson Detail */}
            {selectedLesson && (
              <div className="bg-white rounded-xl shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {selectedLesson.title}
                </h3>
                <p className="text-gray-600 mb-4">{selectedLesson.content}</p>
                <button
                  onClick={() =>
                    handleMarkComplete(selectedLesson.id)
                  }
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    completedLessons.has(selectedLesson.id)
                      ? 'bg-green-500 text-white'
                      : 'bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:shadow-lg'
                  }`}
                >
                  {completedLessons.has(selectedLesson.id)
                    ? '✓ Completed'
                    : '▶ Mark Complete'}
                </button>
              </div>
            )}

            {/* Quizzes */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800 mb-4">📝 Quizzes</h3>
              <div className="space-y-3">
                {quizzes.map((quiz, index) => {
                  const quizGradients = [
                    'from-yellow-400 to-orange-500',
                    'from-rose-400 to-pink-500',
                    'from-indigo-400 to-purple-500'
                  ];
                  const quizGradient = quizGradients[index % quizGradients.length];
                  return (
                    <div
                      key={quiz.id}
                      className={`bg-gradient-to-r ${quizGradient} p-4 rounded-lg hover:shadow-lg transition-all cursor-pointer transform hover:scale-105`}
                    >
                      <p className="font-semibold text-white">{quiz.title}</p>
                      <p className="text-sm text-white opacity-90">
                        {quiz.questions} questions 🧠
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
