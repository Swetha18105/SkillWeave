import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Users, BookOpen, BarChart3 } from 'lucide-react';
import { Lesson, Quiz } from '../types';

interface AdminDashboardProps {
  userName: string;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ userName }) => {
  const [activeTab, setActiveTab] = useState<'lessons' | 'quizzes' | 'students'>(
    'lessons'
  );
  const [showAddForm, setShowAddForm] = useState(false);
  const [lessons, setLessons] = useState<Lesson[]>([
    {
      id: '1',
      title: 'Introduction to Web Development',
      description: 'Learn the basics of HTML, CSS, and JavaScript',
      content: 'Web development fundamentals...',
      category: 'Web Development',
      duration: 45,
    },
    {
      id: '2',
      title: 'React Fundamentals',
      description: 'Master React components and hooks',
      content: 'React essentials...',
      category: 'Frontend',
      duration: 60,
    },
  ]);

  const [quizzes] = useState<Quiz[]>([
    {
      id: 'q1',
      title: 'Web Development Basics Quiz',
      description: 'Test your knowledge of web dev basics',
      lessonId: '1',
      questions: [
        {
          id: '1',
          question: 'What does HTML stand for?',
          options: [
            'Hyper Text Markup Language',
            'High Tech Modern Language',
            'Home Tool Markup Language',
            'Hyperlinks and Text Markup Language',
          ],
          correctAnswer: 0,
        },
      ],
    },
  ]);

  const [students] = useState([
    { id: '1', name: 'John Doe', email: 'john@example.com', lessonsCompleted: 3 },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@example.com',
      lessonsCompleted: 5,
    },
    { id: '3', name: 'Bob Johnson', email: 'bob@example.com', lessonsCompleted: 2 },
  ]);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    duration: '',
  });

  const handleAddLesson = (e: React.FormEvent) => {
    e.preventDefault();
    const newLesson: Lesson = {
      id: (lessons.length + 1).toString(),
      title: formData.title,
      description: formData.description,
      content: 'Lesson content...',
      category: formData.category,
      duration: parseInt(formData.duration),
    };
    setLessons([...lessons, newLesson]);
    setFormData({ title: '', description: '', category: '', duration: '' });
    setShowAddForm(false);
  };

  const handleDeleteLesson = (id: string) => {
    setLessons(lessons.filter((l) => l.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Admin Dashboard 👨‍💼
          </h1>
          <p className="text-gray-600">Welcome back, {userName}!</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-md p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Total Lessons</p>
                <p className="text-4xl font-bold">{lessons.length}</p>
              </div>
              <BookOpen className="w-12 h-12 opacity-30" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-md p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Total Students</p>
                <p className="text-4xl font-bold">{students.length}</p>
              </div>
              <Users className="w-12 h-12 opacity-30" />
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-xl shadow-md p-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-cyan-100 text-sm">Total Quizzes</p>
                <p className="text-4xl font-bold">{quizzes.length}</p>
              </div>
              <BarChart3 className="w-12 h-12 opacity-30" />
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          {[
            { id: 'lessons', label: '📚 Lessons', icon: BookOpen },
            { id: 'quizzes', label: '📝 Quizzes', icon: BarChart3 },
            { id: 'students', label: '👥 Students', icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:shadow-md'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Section */}
        <div className="bg-white rounded-xl shadow-md p-6">
          {/* Lessons Tab */}
          {activeTab === 'lessons' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Manage Lessons</h2>
                <button
                  onClick={() => setShowAddForm(!showAddForm)}
                  className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all"
                >
                  <Plus className="w-5 h-5" />
                  Add Lesson
                </button>
              </div>

              {showAddForm && (
                <form
                  onSubmit={handleAddLesson}
                  className="mb-6 p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      placeholder="Lesson Title"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                      required
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="text"
                      placeholder="Category"
                      value={formData.category}
                      onChange={(e) =>
                        setFormData({ ...formData, category: e.target.value })
                      }
                      required
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="text"
                      placeholder="Description"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      required
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    <input
                      type="number"
                      placeholder="Duration (minutes)"
                      value={formData.duration}
                      onChange={(e) =>
                        setFormData({ ...formData, duration: e.target.value })
                      }
                      required
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition-all"
                    >
                      Create
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-3">
                {lessons.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{lesson.title}</h3>
                      <p className="text-sm text-gray-600">{lesson.description}</p>
                      <div className="flex gap-2 mt-2">
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                          {lesson.category}
                        </span>
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                          {lesson.duration} min
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all">
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => handleDeleteLesson(lesson.id)}
                        className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Quizzes Tab */}
          {activeTab === 'quizzes' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Quizzes</h2>
              <div className="space-y-3">
                {quizzes.map((quiz) => (
                  <div
                    key={quiz.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:shadow-md transition-all"
                  >
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800">{quiz.title}</h3>
                      <p className="text-sm text-gray-600">{quiz.description}</p>
                      <p className="text-xs text-gray-500 mt-2">
                        {quiz.questions.length} questions
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all">
                        <Edit2 className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Students Tab */}
          {activeTab === 'students' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Student Management
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Name
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Email
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Lessons Completed
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr
                        key={student.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-all"
                      >
                        <td className="py-3 px-4 font-medium text-gray-800">
                          {student.name}
                        </td>
                        <td className="py-3 px-4 text-gray-600">{student.email}</td>
                        <td className="py-3 px-4">
                          <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                            {student.lessonsCompleted}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <button className="text-blue-600 hover:text-blue-800 font-semibold">
                            View Progress
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
