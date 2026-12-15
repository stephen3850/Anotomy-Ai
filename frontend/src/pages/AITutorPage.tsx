import React, { useState } from 'react';
import { HelpCircle, Send, Sparkles, User, Bot } from 'lucide-react';
import { TutorMessage } from '../types';

export const AITutorPage: React.FC = () => {
  const [messages, setMessages] = useState<TutorMessage[]>([
    {
      id: 'm1',
      sender: 'tutor',
      text: 'Hello! I am your AI Anatomy Tutor. Ask me any question regarding human anatomy, physiological mechanisms, or nerve pathways!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: TutorMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: inputText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    // Simulate AI response
    setTimeout(() => {
      const tutorReply: TutorMessage = {
        id: `t-${Date.now()}`,
        sender: 'tutor',
        text: `In response to "${userMsg.text}": Anatomical structures adhere to standard anatomical position conventions. Key innervation and vascular supply maintain regional tissue viability. Would you like me to generate flashcards for this topic?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, tutorReply]);
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 py-4 flex flex-col h-[calc(100vh-140px)]">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-white flex items-center space-x-2">
          <HelpCircle className="w-6 h-6 text-turquoise-400" />
          <span>AI Anatomy Tutor</span>
        </h1>
        <p className="text-xs text-slate-400">Ask questions, clarify physiological concepts, and create personalized study plans.</p>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 bg-navy-800/80 border border-navy-700/80 rounded-3xl p-6 overflow-y-auto space-y-4 shadow-2xl">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex items-start space-x-3 ${m.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                m.sender === 'user' ? 'bg-electric-500 text-white' : 'bg-turquoise-500 text-navy-900 font-bold'
              }`}
            >
              {m.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
            </div>

            <div
              className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-electric-600 text-white font-medium'
                  : 'bg-navy-900 text-slate-200 border border-navy-700'
              }`}
            >
              <p>{m.text}</p>
              <span className="text-[10px] text-slate-400 block mt-1 text-right">{m.timestamp}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Input Field */}
      <form onSubmit={handleSend} className="flex items-center space-x-2">
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask AI Tutor about muscle origins, nerve pathways, or cardiac cycles..."
          className="flex-1 bg-navy-800 border border-navy-700 focus:border-turquoise-400 rounded-2xl px-4 py-3 text-xs text-white placeholder-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-turquoise-500 hover:bg-turquoise-400 text-navy-900 font-bold p-3.5 rounded-2xl shadow-glow-turquoise transition"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
