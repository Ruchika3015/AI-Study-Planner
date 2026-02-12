import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles, Brain, Lightbulb, Target, TrendingUp, Book, Zap } from 'lucide-react';
import { BackgroundPattern } from './BackgroundPattern';
import { AIThinkingIndicator } from './AIThinkingIndicator';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export function MentorChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: 'Hi! I\'m your AI Study Mentor. I can help you with study strategies, explain concepts, review your progress, or answer any tech-related questions. How can I assist you today?',
      timestamp: new Date(),
      suggestions: [
        'Explain Binary Search Trees',
        'How do I improve my problem-solving speed?',
        'Review my progress',
        'Best way to prepare for interviews',
      ],
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, { content: string; suggestions?: string[] }> = {
        'binary search': {
          content: 'A **Binary Search Tree (BST)** is a tree data structure where:\n\n1. Each node has at most two children (left and right)\n2. Left subtree contains nodes with values less than the parent\n3. Right subtree contains nodes with values greater than the parent\n\n**Time Complexity:**\n- Search: O(log n) average, O(n) worst\n- Insert: O(log n) average, O(n) worst\n- Delete: O(log n) average, O(n) worst\n\nWould you like me to explain BST operations in detail?',
          suggestions: ['Show me BST insertion code', 'Explain BST traversal methods', 'When to use BST vs Hash Table'],
        },
        'improve': {
          content: 'Great question! Here are proven strategies to improve problem-solving speed:\n\n**1. Pattern Recognition** - Study common patterns (sliding window, two pointers, DFS/BFS)\n\n**2. Time-boxed Practice** - Set 20-minute timers for each problem\n\n**3. Learn from Solutions** - After solving, study optimal solutions\n\n**4. Mock Interviews** - Practice explaining your thought process aloud\n\n**5. Focus on Fundamentals** - Master arrays, strings, and hash maps first\n\nShall I create a personalized practice plan for you?',
          suggestions: ['Create practice plan', 'Show me common patterns', 'Recommend easy problems to start'],
        },
        'progress': {
          content: 'Based on your activity, here\'s your progress summary:\n\n✅ **Completed:** 14 tasks this week\n📈 **Streak:** 7 days strong!\n⏱️ **Study Time:** 18.5 hours\n🎯 **Focus Score:** 82%\n\nYou\'re doing great! Your retention rate is 88%, which is above average. I notice you perform better in evening sessions. Would you like me to adjust your study schedule to optimize this?',
          suggestions: ['Optimize my schedule', 'Show weak areas', 'Set new goals'],
        },
        'interview': {
          content: 'Here\'s a comprehensive interview prep strategy:\n\n**Phase 1 (Weeks 1-2): Foundations**\n- Master 50 Easy problems\n- Focus on arrays, strings, hash maps\n\n**Phase 2 (Weeks 3-4): Intermediate**\n- Solve 30 Medium problems\n- Learn trees, graphs, DP basics\n\n**Phase 3 (Weeks 5-6): Advanced**\n- Tackle hard problems\n- Practice system design basics\n\n**Phase 4 (Week 7): Mock Interviews**\n- Daily mock sessions\n- Behavioral prep\n\nWant me to generate a detailed week-by-week plan?',
          suggestions: ['Generate detailed plan', 'Recommend mock platforms', 'Behavioral question tips'],
        },
      };

      let responseData = {
        content: 'I understand you\'re asking about "' + input + '". Let me help you with that!\n\nCould you provide more details so I can give you a more specific answer? Or would you like me to:\n\n• Explain a specific concept\n• Review your study plan\n• Suggest practice problems\n• Provide study tips',
        suggestions: ['Explain Data Structures', 'How to approach DSA', 'Time management tips'],
      };

      // Match user input to responses
      const lowerInput = input.toLowerCase();
      for (const [key, value] of Object.entries(responses)) {
        if (lowerInput.includes(key)) {
          responseData = value;
          break;
        }
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseData.content,
        timestamp: new Date(),
        suggestions: responseData.suggestions,
      };

      setMessages((prev) => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <BackgroundPattern variant="default">
      <div className="max-w-5xl mx-auto px-6 py-8 h-screen flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/30">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl text-white">
                AI <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Study Mentor</span>
              </h1>
              <p className="text-gray-300 text-sm">Your personal learning assistant</p>
            </div>
          </div>
        </div>

        {/* Chat Container */}
        <div className="flex-1 bg-white/70 backdrop-blur-xl rounded-3xl border border-white/50 shadow-2xl flex flex-col overflow-hidden">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message, index) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {message.role === 'assistant' && (
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                )}

                <div className={`max-w-[70%] ${message.role === 'user' ? 'order-first' : ''}`}>
                  <div
                    className={`rounded-2xl p-4 shadow-lg ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white'
                        : 'bg-white border border-gray-200'
                    }`}
                  >
                    <p className={`text-sm leading-relaxed whitespace-pre-line ${
                      message.role === 'user' ? 'text-white' : 'text-gray-800'
                    }`}>
                      {message.content}
                    </p>
                  </div>

                  {/* Suggestions */}
                  {message.role === 'assistant' && message.suggestions && (
                    <div className="mt-3 space-y-2">
                      <p className="text-xs text-gray-400 px-1">Suggested questions:</p>
                      <div className="flex flex-wrap gap-2">
                        {message.suggestions.map((suggestion, idx) => (
                          <button
                            key={idx}
                            onClick={() => handleSuggestionClick(suggestion)}
                            className="text-xs bg-gradient-to-r from-purple-50 to-pink-50 hover:from-purple-100 hover:to-pink-100 text-purple-700 px-3 py-1.5 rounded-full border border-purple-200 transition-all duration-200 hover:shadow-md"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <p className={`text-xs mt-1 px-1 ${
                    message.role === 'user' ? 'text-right text-gray-300' : 'text-gray-400'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                {message.role === 'user' && (
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/30">
                    <User className="w-5 h-5 text-white" />
                  </div>
                )}
              </div>
            ))}

            {/* AI Thinking Indicator */}
            {isTyping && (
              <div className="flex gap-3 animate-fadeIn">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/30">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-200">
                  <AIThinkingIndicator />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 bg-gradient-to-r from-gray-50 to-white p-4">
            {/* Quick Actions */}
            <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
              <button
                onClick={() => handleSuggestionClick('Explain a concept')}
                className="flex items-center gap-1.5 text-xs bg-white hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-xl border border-gray-200 transition-all duration-200 hover:shadow-md whitespace-nowrap"
              >
                <Book className="w-3.5 h-3.5" />
                Explain Concept
              </button>
              <button
                onClick={() => handleSuggestionClick('Review my progress')}
                className="flex items-center gap-1.5 text-xs bg-white hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-xl border border-gray-200 transition-all duration-200 hover:shadow-md whitespace-nowrap"
              >
                <TrendingUp className="w-3.5 h-3.5" />
                Check Progress
              </button>
              <button
                onClick={() => handleSuggestionClick('Give me study tips')}
                className="flex items-center gap-1.5 text-xs bg-white hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-xl border border-gray-200 transition-all duration-200 hover:shadow-md whitespace-nowrap"
              >
                <Lightbulb className="w-3.5 h-3.5" />
                Study Tips
              </button>
              <button
                onClick={() => handleSuggestionClick('Set a new goal')}
                className="flex items-center gap-1.5 text-xs bg-white hover:bg-gray-50 text-gray-700 px-3 py-2 rounded-xl border border-gray-200 transition-all duration-200 hover:shadow-md whitespace-nowrap"
              >
                <Target className="w-3.5 h-3.5" />
                Set Goal
              </button>
            </div>

            {/* Input Box */}
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Ask me anything about your studies..."
                  className="w-full bg-white border border-gray-300 rounded-2xl px-4 py-3 pr-12 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none shadow-sm"
                  rows={1}
                  style={{
                    maxHeight: '120px',
                    minHeight: '48px',
                  }}
                />
                <Sparkles className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className={`px-6 py-3 rounded-2xl transition-all duration-200 shadow-lg flex items-center justify-center gap-2 ${
                  !input.trim() || isTyping
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-purple-500/30 hover:shadow-xl hover:shadow-purple-500/40'
                }`}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Tip */}
        <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-4 border border-purple-100 backdrop-blur-sm">
          <p className="text-gray-700 text-sm text-center">
            💡 <strong>Pro Tip:</strong> I can explain concepts, review your progress, suggest practice problems, and provide personalized study strategies!
          </p>
        </div>
      </div>
    </BackgroundPattern>
  );
}
