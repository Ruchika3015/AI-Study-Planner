import React, { useState } from 'react';
import { Send, Heart, User, Sparkles } from 'lucide-react';
import { BackgroundPattern } from './BackgroundPattern';

interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

const initialMessages: Message[] = [
  {
    id: '1',
    sender: 'ai',
    text: "Hey there! 👋 I'm your AI study buddy, and I'm here to support you on your learning journey! Whether you need help understanding a concept, motivation to keep going, career advice, or just want to chat about tech - I'm all ears! What's on your mind today?",
    timestamp: '9:00 AM',
  },
];

const suggestionChips = [
  "What should I study now?",
  "Explain this topic",
  "Why am I falling behind?",
  "How do I stay motivated?",
  "Career advice for developers",
  "Best coding practices",
];

const aiResponses: { [key: string]: string } = {
  "what should i study now?": "Based on where you are right now, I'd recommend diving into Graph Algorithms! 🎯\n\nYou've already built a solid foundation with Binary Trees this morning, and graphs are a natural next step. They're super important for interviews and real-world applications.\n\nYour 2:00 PM slot today is perfect for this - you're usually most focused in the afternoon! Want me to suggest some specific problems to start with?",
  
  "explain this topic": "I'd love to help explain a topic! 📚\n\nCould you tell me which topic you'd like me to break down? I can help with:\n\n• Data Structures (Arrays, Trees, Graphs, etc.)\n• Algorithms (Sorting, Searching, Dynamic Programming)\n• System Design concepts\n• Programming concepts\n• Interview preparation strategies\n\nJust let me know what you're curious about, and I'll explain it in a way that makes sense!",
  
  "why am i falling behind?": "Hey, first of all - you're NOT falling behind! 💙\n\nLet me share what I'm seeing:\n✅ You've completed 40% of today's tasks - that's actually on track!\n✅ Your consistency over the past week has been solid\n✅ You're making real progress on challenging topics\n\nI did notice you skipped yesterday's evening review session. Review sessions are crucial for retention - they help your brain consolidate what you learned.\n\nHere's the thing: learning DSA isn't a race. Everyone moves at their own pace. What matters is that you're showing up and putting in the work. And you ARE doing that!\n\nWant to talk about what's making you feel this way? Sometimes it helps to share. 🤗",
  
  "how do i stay motivated?": "Staying motivated is one of the biggest challenges in learning - you're not alone in this! 💪\n\nHere's what actually works (backed by research and experience):\n\n**1. Celebrate small wins** 🎉\nEvery problem you solve, every concept you understand - that's progress! Don't wait for the big victories.\n\n**2. Remember your 'why'** 🎯\nWhy did you start learning DSA? Keep that reason front and center. Write it down!\n\n**3. Mix it up** 🔄\nDon't just grind problems. Watch videos, read articles, build projects. Variety keeps it interesting.\n\n**4. Join a community** 👥\nStudy with others! Share your progress, help beginners, ask questions.\n\n**5. Take breaks** ☕\nBurnout is real. Rest is productive. Your brain needs time to process.\n\n**6. Track your progress** 📊\nLook at how far you've come! You've completed 42 tasks this week - that's amazing!\n\nWhat do you think would help you most right now?",
  
  "career advice for developers": "Great question! Let's talk about building a strong developer career 🚀\n\n**For Students/Early Career:**\n\n1. **Build projects** 🛠️\n   - Real projects > Tutorial hell\n   - Put them on GitHub\n   - Write good READMEs\n\n2. **Master the fundamentals** 📚\n   - DSA (you're already doing this! 👏)\n   - System Design basics\n   - One language really well\n\n3. **Network genuinely** 🤝\n   - LinkedIn presence\n   - Tech Twitter/communities\n   - Contribute to open source\n   - Attend meetups/conferences\n\n4. **Learn in public** 📝\n   - Blog about what you learn\n   - Share your journey\n   - Teach others\n\n5. **Interview prep** 💼\n   - LeetCode/HackerRank\n   - Mock interviews\n   - Behavioral prep\n\n**Most Important:**\nBe consistent, stay curious, and be kind to yourself. Every senior developer was once where you are now.\n\nWhat specific area of career development interests you most?",
  
  "best coding practices": "Let's talk about writing clean, maintainable code! 💻✨\n\n**Code Quality Essentials:**\n\n1. **Readable Code** 📖\n   - Clear variable names (no 'x', 'temp', 'data')\n   - Functions do ONE thing\n   - Comments explain WHY, not WHAT\n\n2. **DRY Principle** 🔄\n   - Don't Repeat Yourself\n   - Extract reusable functions\n   - Avoid copy-paste coding\n\n3. **Error Handling** 🛡️\n   - Always validate inputs\n   - Handle edge cases\n   - Fail gracefully\n\n4. **Testing** ✅\n   - Write tests for critical logic\n   - Test edge cases\n   - TDD when appropriate\n\n5. **Code Reviews** 👀\n   - Review your own code first\n   - Be open to feedback\n   - Learn from others' code\n\n6. **Version Control** 📝\n   - Meaningful commit messages\n   - Small, focused commits\n   - Use branches properly\n\n**Golden Rule:**\nWrite code for humans first, computers second. Your future self (and teammates) will thank you!\n\nWant to dive deeper into any of these?",
};

export function AIBuddy() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isELI5Mode, setIsELI5Mode] = useState(false);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI response with typing delay
    setTimeout(() => {
      setIsTyping(false);
      const normalizedInput = text.toLowerCase().trim();
      const response =
        aiResponses[normalizedInput] ||
        `I hear you! 💙\n\nThat's a really interesting question. While I'm still learning and growing, I'm here to help however I can!\n\nI'm especially good at:\n• Helping you figure out what to study next\n• Explaining coding concepts\n• Giving motivation and study tips\n• Discussing career paths in tech\n• Breaking down complex topics\n\nWant to ask me about any of these? Or feel free to share what you're working on - sometimes it just helps to talk things through!`;

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: response,
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };

      setMessages((prev) => [...prev, aiMessage]);
    }, 1500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputValue);
  };

  return (
    <BackgroundPattern variant="chat">
      <div className="max-w-5xl mx-auto px-6 py-8 h-screen flex flex-col">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Heart className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl text-gray-900">AI Buddy</h1>
                <p className="text-gray-600">Ask me anything about studies, coding, careers</p>
              </div>
            </div>
            {/* ELI5 Toggle */}
            <button
              onClick={() => setIsELI5Mode(!isELI5Mode)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl transition-all duration-200 border-2 shadow-lg ${
                isELI5Mode
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white border-transparent shadow-purple-500/30'
                  : 'bg-white text-gray-700 border-gray-200 hover:border-purple-300'
              }`}
            >
              <span className="text-lg">🧸</span>
              <span className="text-sm font-medium">Explain Like I'm 5</span>
            </button>
          </div>
        </div>

        {/* Chat Container */}
        <div
          className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
          style={{ height: 'calc(100vh - 280px)' }}
        >
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.sender === 'ai'
                      ? 'bg-gradient-to-br from-blue-600 to-purple-600'
                      : 'bg-gray-700'
                  }`}
                >
                  {message.sender === 'ai' ? (
                    <Heart className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-white" />
                  )}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[75%] ${
                    message.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`rounded-2xl px-5 py-3 ${
                      message.sender === 'ai'
                        ? 'bg-gray-100 text-gray-900'
                        : 'bg-blue-600 text-white'
                    }`}
                  >
                    <p className="whitespace-pre-wrap leading-relaxed">{message.text}</p>
                  </div>
                  <span className="text-xs text-gray-500 mt-1 block px-1">
                    {message.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-br from-blue-600 to-purple-600">
                  <Heart className="w-5 h-5 text-white" />
                </div>
                <div className="bg-gray-100 rounded-2xl px-5 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Suggestion Chips */}
          <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-gray-500" />
              <p className="text-xs text-gray-600">Try asking:</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {suggestionChips.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleSendMessage(suggestion)}
                  className="bg-white hover:bg-gray-100 text-gray-700 text-sm px-3 py-2 rounded-lg border border-gray-200 transition-all duration-200 hover:border-blue-300 hover:shadow-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-gray-200 bg-white">
            <form onSubmit={handleSubmit} className="flex gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask any question..."
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 placeholder-gray-400"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white px-6 py-3 rounded-xl transition-colors duration-200 flex items-center gap-2 shadow-sm"
              >
                <Send className="w-5 h-5" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>

        {/* Info Cards */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-xl p-4">
            <p className="text-gray-900 text-sm">
              💬 <strong>Your friendly companion:</strong> I'm here to chat, support, and help you navigate your learning journey with empathy and understanding!
            </p>
          </div>
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
            <p className="text-blue-900 text-sm">
              ✨ <strong>Always improving:</strong> I learn from our conversations to provide better, more personalized support over time!
            </p>
          </div>
        </div>
      </div>
    </BackgroundPattern>
  );
}