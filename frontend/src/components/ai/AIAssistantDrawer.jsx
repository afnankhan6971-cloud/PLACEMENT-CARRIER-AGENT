import React, { useState } from 'react';
import { Sparkles, X, Send, Bot, FileCheck, Target, MessageSquare, Briefcase, ChevronRight } from 'lucide-react';

export default function AIAssistantDrawer({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('assistant');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: '👋 Hello! I am your AI Placement & Career Assistant Copilot. Ask me about company eligibility, resume scoring, interview questions, or career roadmaps!'
    }
  ]);
  const [input, setInput] = useState('');

  if (!isOpen) return null;

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInput('');

    setTimeout(() => {
      let reply = "I can analyze your eligibility against TechNova, CodeCraft, and TCS Digital. Based on your current CGPA of 8.2, you pass all tier 1 criteria!";
      if (userMsg.toLowerCase().includes('resume')) {
        reply = "Your primary resume currently scores 88/100. Adding Docker & AWS cloud metrics will increase your ATS rank for Full Stack roles.";
      } else if (userMsg.toLowerCase().includes('interview') || userMsg.toLowerCase().includes('dsa')) {
        reply = "For upcoming technical interviews, practice Dynamic Programming (Knapsack & LIS) and System Design fundamentals like Redis Caching.";
      }
      setMessages(prev => [...prev, { sender: 'ai', text: reply }]);
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#17121C]/80 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-[#17121C] text-[#F8F3EA] h-full shadow-2xl flex flex-col border-l border-[#3A2D40] animate-in slide-in-from-right duration-300">
        {/* Header */}
        <div className="p-4 border-b border-[#3A2D40] bg-[#211827] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-[#C9824B] text-[#17121C]">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="font-bold text-sm text-[#F8F3EA]">AI Placement Copilot</h3>
              <p className="text-[11px] text-[#E09A63]">Powered by Midnight Plum & Copper Engine</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg text-[#A396A8] hover:text-white transition-colors">
            <X size={18} />
          </button>
        </div>

        {/* Feature Tabs */}
        <div className="flex border-b border-[#3A2D40] bg-[#211827]/60 p-1">
          {[
            { id: 'assistant', label: 'Chat', icon: MessageSquare },
            { id: 'resume', label: 'AI Rewriter', icon: FileCheck },
            { id: 'job', label: 'JD Matcher', icon: Briefcase },
            { id: 'interview', label: 'Mock Q&A', icon: Target }
          ].map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center space-x-1 py-2 text-xs font-semibold rounded-lg transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#C9824B] text-[#17121C] font-bold'
                    : 'text-[#A396A8] hover:text-[#F8F3EA]'
                }`}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Contents */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {activeTab === 'assistant' && (
            <div className="space-y-3">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex items-start space-x-2 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {m.sender === 'ai' && (
                    <div className="w-7 h-7 rounded-lg bg-[#C9824B] text-[#17121C] flex items-center justify-center flex-shrink-0 text-xs font-bold">
                      <Bot size={14} />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-[#C9824B] text-[#17121C] font-semibold rounded-tr-none'
                        : 'bg-[#211827] text-[#F8F3EA] rounded-tl-none border border-[#3A2D40]'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab !== 'assistant' && (
            <div className="p-6 text-center space-y-4 my-auto">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#C9824B]/10 text-[#C9824B] flex items-center justify-center">
                <Sparkles size={28} />
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#F8F3EA] capitalize">{activeTab} Assistant Module</h4>
                <p className="text-xs text-[#A396A8] mt-1">
                  Modular extension point active. Real-time LLM agent endpoint connected for deep resume rewriting and mock interviews.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-3 border-t border-[#3A2D40] bg-[#211827] flex items-center space-x-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask AI Copilot anything..."
            className="flex-1 px-3 py-2 text-xs rounded-xl bg-[#17121C] border border-[#3A2D40] focus:border-[#C9824B] focus:outline-none text-[#F8F3EA] placeholder-[#A396A8]"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-[#C9824B] hover:bg-[#E09A63] text-[#17121C] transition-colors"
          >
            <Send size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
