import React from 'react';

interface BackgroundPatternProps {
  variant?: 'dashboard' | 'focus' | 'analytics' | 'chat' | 'default';
  children: React.ReactNode;
}

export function BackgroundPattern({ variant = 'default', children }: BackgroundPatternProps) {
  const getBackgroundStyle = () => {
    switch (variant) {
      case 'dashboard':
        return 'bg-gradient-to-br from-indigo-950 via-purple-900 to-blue-950';
      case 'focus':
        return 'bg-gradient-to-br from-gray-950 via-slate-900 to-gray-950';
      case 'analytics':
        return 'bg-gradient-to-br from-blue-950 via-indigo-900 to-purple-950';
      case 'chat':
        return 'bg-gradient-to-br from-purple-950 via-pink-900 to-indigo-950';
      default:
        return 'bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-950';
    }
  };

  return (
    <div className={`min-h-screen relative ${getBackgroundStyle()}`}>
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large orb top-right */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '8s' }} />
        
        {/* Medium orb bottom-left */}
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-cyan-500/15 via-blue-500/15 to-purple-500/15 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '10s', animationDelay: '2s' }} />
        
        {/* Small orb center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '12s', animationDelay: '4s' }} />
        
        {/* Accent glow top-left */}
        <div className="absolute top-20 left-20 w-[400px] h-[400px] bg-gradient-to-br from-indigo-500/15 to-blue-500/15 rounded-full blur-3xl animate-pulse" 
             style={{ animationDuration: '9s', animationDelay: '1s' }} />
      </div>

      {/* Subtle Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
           style={{
             backgroundImage: `
               linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
               linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
             `,
             backgroundSize: '100px 100px'
           }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-[10%] left-[15%] w-2 h-2 bg-blue-400 rounded-full animate-float" 
             style={{ animationDuration: '6s' }} />
        <div className="absolute top-[30%] right-[20%] w-1.5 h-1.5 bg-purple-400 rounded-full animate-float" 
             style={{ animationDuration: '8s', animationDelay: '1s' }} />
        <div className="absolute bottom-[40%] left-[25%] w-1 h-1 bg-cyan-400 rounded-full animate-float" 
             style={{ animationDuration: '7s', animationDelay: '2s' }} />
        <div className="absolute top-[60%] right-[35%] w-2 h-2 bg-pink-400 rounded-full animate-float" 
             style={{ animationDuration: '9s', animationDelay: '3s' }} />
        <div className="absolute bottom-[20%] right-[15%] w-1.5 h-1.5 bg-indigo-400 rounded-full animate-float" 
             style={{ animationDuration: '10s', animationDelay: '4s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
