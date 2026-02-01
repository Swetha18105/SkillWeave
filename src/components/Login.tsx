import React, { useState } from 'react';
import { Mail, Lock, BookOpen } from 'lucide-react';
import { UserType } from '../types';

interface LoginProps {
  onLogin: (userType: UserType, userName: string) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [userType, setUserType] = useState<'student' | 'admin'>('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!email.includes('@')) {
      setError('Please enter a valid email');
      return;
    }

    // Mock validation
    const userName = email.split('@')[0];
    onLogin(userType, userName);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8">
        <div className="flex items-center justify-center mb-8">
          <BookOpen className="w-12 h-12 text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600" />
          <h1 className="text-3xl font-bold ml-3 bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600">
            SkillWeave
          </h1>
        </div>

        <p className="text-center text-gray-600 mb-8 text-sm">
          Learn, Grow, Succeed Together
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex gap-4 mb-6">
            <button
              type="button"
              onClick={() => setUserType('student')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                userType === 'student'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Student
            </button>
            <button
              type="button"
              onClick={() => setUserType('admin')}
              className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                userType === 'admin'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              Admin
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all transform hover:scale-105"
          >
            Sign In as {userType === 'student' ? 'Student' : 'Admin'}
          </button>
        </form>

        <p className="text-center text-gray-600 text-xs mt-6">
          Demo: Use any email and password to continue
        </p>
      </div>
    </div>
  );
};
