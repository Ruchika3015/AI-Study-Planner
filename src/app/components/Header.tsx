import React from 'react';
import { Sparkles, LayoutDashboard, Calendar, BarChart3, MessageCircle, Heart, User, ChevronDown, Map, Brain } from 'lucide-react';

interface HeaderProps {
  currentView: string;
  onNavigate: (view: string) => void;
  userName: string;
}

export function Header({ currentView, onNavigate, userName }: HeaderProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'profile', label: 'Intelligence', icon: Brain },
    { id: 'path', label: 'Learning Path', icon: Map },
    { id: 'weekly', label: 'Weekly Plan', icon: Calendar },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'mentor', label: 'Mentor Chat', icon: MessageCircle },
    { id: 'buddy', label: 'AI Buddy', icon: Heart },
  ];

  // Get initials from userName
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 border-b border-white/10 backdrop-blur-xl shadow-2xl sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo/Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl text-white">AI Study Planner</h1>
              <p className="text-xs text-gray-300">Smart learning, personalized</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/30'
                      : 'text-gray-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* User Profile */}
          <div className="flex items-center gap-3">
            <div className="text-right hidden md:block">
              <p className="text-sm text-white">{userName}</p>
              <p className="text-xs text-gray-400">Your Study Plan</p>
            </div>
            <button className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:shadow-xl group-hover:shadow-blue-500/40 transition-all duration-200">
                <span className="text-sm">{getInitials(userName)}</span>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-400 hidden md:block group-hover:text-gray-300 transition-colors duration-200" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
