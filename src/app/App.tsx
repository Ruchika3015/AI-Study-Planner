import React, { useState } from 'react';
import { LoginScreen } from './components/LoginScreen';
import { SignupScreen } from './components/SignupScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { WeeklyPlanner } from './components/WeeklyPlanner';
import { Analytics } from './components/Analytics';
import { MentorChat } from './components/MentorChat';
import { AIBuddy } from './components/AIBuddy';
import { LearningPath } from './components/LearningPath';
import { ProfileScreen } from './components/ProfileScreen';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authView, setAuthView] = useState<'login' | 'signup'>('login');
  const [userName, setUserName] = useState('');
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [currentView, setCurrentView] = useState('dashboard');

  const handleLogin = (email: string, password: string) => {
    // Mock login - in real app, this would call an API
    console.log('Login:', email);
    const name = email.split('@')[0];
    setUserName(name.charAt(0).toUpperCase() + name.slice(1));
    setIsAuthenticated(true);
  };

  const handleSignup = (name: string, email: string, password: string) => {
    // Mock signup - in real app, this would call an API
    console.log('Signup:', name, email);
    setUserName(name);
    setIsAuthenticated(true);
  };

  const handleOnboardingComplete = (data: {
    studyGoal: string;
    dailyHours: string;
    preferredTime: string;
  }) => {
    console.log('Study plan data:', data);
    setIsOnboarded(true);
  };

  const handleNavigate = (view: string) => {
    setCurrentView(view);
  };

  // Show auth screens if not authenticated
  if (!isAuthenticated) {
    if (authView === 'login') {
      return (
        <LoginScreen
          onLogin={handleLogin}
          onSwitchToSignup={() => setAuthView('signup')}
        />
      );
    } else {
      return (
        <SignupScreen
          onSignup={handleSignup}
          onSwitchToLogin={() => setAuthView('login')}
        />
      );
    }
  }

  // Show onboarding screen if not onboarded
  if (!isOnboarded) {
    return <OnboardingScreen onComplete={handleOnboardingComplete} />;
  }

  // Render the current view
  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard userName={userName} onNavigate={handleNavigate} />;
      case 'profile':
        return <ProfileScreen userName={userName} />;
      case 'weekly':
        return <WeeklyPlanner />;
      case 'analytics':
        return <Analytics />;
      case 'mentor':
        return <MentorChat />;
      case 'buddy':
        return <AIBuddy />;
      case 'path':
        return <LearningPath />;
      default:
        return <Dashboard userName={userName} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      <Header currentView={currentView} onNavigate={handleNavigate} userName={userName} />
      {renderView()}
    </div>
  );
}