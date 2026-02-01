import React, { useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';

interface HeaderProps {
  userName: string;
  userType: 'student' | 'admin';
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ userName, userType, onLogout }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 font-bold text-2xl">
            SkillWeave
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          <div className="hidden md:flex items-center gap-8">
            <div className="text-sm">
              <p className="text-purple-100">Logged in as</p>
              <p className="font-semibold">{userName}</p>
            </div>
            <div className="text-xs bg-white bg-opacity-20 px-3 py-1 rounded-full">
              {userType === 'admin' ? '👨‍💼 Admin' : '👨‍🎓 Student'}
            </div>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <div className="text-sm">
              <p className="text-purple-100">Logged in as</p>
              <p className="font-semibold">{userName}</p>
            </div>
            <div className="text-xs bg-white bg-opacity-20 px-3 py-1 rounded-full inline-block">
              {userType === 'admin' ? '👨‍💼 Admin' : '👨‍🎓 Student'}
            </div>
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 bg-white bg-opacity-20 hover:bg-opacity-30 px-4 py-2 rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
