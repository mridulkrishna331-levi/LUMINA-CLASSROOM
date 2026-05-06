import React, { useState, useRef, useEffect } from 'react';
import { Send, User } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

export default function ChatPanel() {
  const { messages, addMessage } = useAppContext();
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    addMessage(inputValue, 'Me');
    setInputValue('');
  };

  return (
    <div className="flex flex-col h-full bg-app-surface/40 rounded-2xl shadow-2xl overflow-hidden border border-app-border backdrop-blur-sm">
      <div className="p-4 border-b border-app-border flex items-center justify-between bg-app-surface/40">
        <h3 className="font-bold text-app-text flex items-center gap-2">
          <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full shadow-[0_0_5px_#6366f1]"></div>
          Class Chat
        </h3>
        <span className="text-[10px] text-app-muted font-bold uppercase tracking-widest">{messages.length} messages</span>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin">
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const isMe = msg.sender === 'Me';
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`flex flex-col gap-1 ${isMe ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-center gap-2 px-1">
                  <span className={`text-[10px] font-bold uppercase tracking-widest ${isMe ? 'text-indigo-400' : 'text-app-muted'}`}>
                    {isMe ? 'Instructor' : msg.sender}
                  </span>
                  <span className="text-[9px] text-app-muted opacity-60">{msg.timestamp}</span>
                </div>
                <div
                  className={`max-w-[90%] rounded-xl p-3 text-sm leading-relaxed border ${
                    isMe
                      ? 'bg-indigo-500/5 text-app-text border-indigo-500/20 rounded-tr-sm'
                      : 'bg-app-surface/50 text-app-text border-app-border rounded-tl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSend} className="p-4 bg-app-bg border-t border-app-border">
        <div className="relative flex items-center">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask a question..."
            className="w-full pl-4 pr-12 py-3 bg-app-surface border border-app-border rounded-xl focus:outline-none focus:border-indigo-500 transition-all text-xs text-app-text placeholder-app-muted shadow-inner"
          />
          <button
            type="submit"
            className="absolute right-2 top-1.5 p-1.5 text-indigo-400 bg-indigo-500/10 rounded-lg hover:bg-indigo-500 hover:text-white transition-all"
          >
            <Send size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}
