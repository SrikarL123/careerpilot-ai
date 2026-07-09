import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, RotateCcw } from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';
import { chatMessages, suggestedPrompts, aiResponses } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

function MessageBubble({ msg }) {
  const isUser = msg.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
    >
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 ${isUser ? 'gradient-brand' : 'bg-dark-700 border border-brand-500/30'}`}>
        {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-brand-400" />}
      </div>
      <div className={`max-w-[75%] ${isUser ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
        <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
          isUser
            ? 'gradient-brand text-white rounded-tr-sm'
            : 'glass-card border border-white/8 text-slate-300 rounded-tl-sm'
        }`}>
          {msg.content}
        </div>
        <span className="text-xs text-slate-600 px-1">{msg.time}</span>
      </div>
    </motion.div>
  );
}

export default function AIAssistant() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const getTime = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    const userMsg = { id: Date.now(), role: 'user', content: msg, time: getTime() };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const reply = aiResponses[msg] || aiResponses.default;
    setMessages(prev => [...prev, { id: Date.now() + 1, role: 'assistant', content: reply, time: getTime() }]);
    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col gap-4">
      <motion.div variants={item} className="flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Bot className="w-6 h-6 text-brand-400" /> AI Assistant
          </h1>
          <p className="text-slate-400 mt-1 text-sm">Your personal career coach, powered by AI</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-emerald-400">Online</span>
          <Button variant="ghost" size="sm" onClick={() => setMessages(chatMessages)}>
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </Button>
        </div>
      </motion.div>

      {/* Suggested prompts */}
      <motion.div variants={item} className="flex gap-2 flex-wrap flex-shrink-0">
        {suggestedPrompts.map((p) => (
          <button
            key={p.label}
            onClick={() => sendMessage(p.prompt)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-dark-800 border border-dark-600 hover:border-brand-500/50 rounded-xl text-xs text-slate-400 hover:text-white transition-all hover:-translate-y-0.5"
          >
            <span>{p.icon}</span> {p.label}
          </button>
        ))}
      </motion.div>

      {/* Chat window */}
      <motion.div variants={item} className="flex-1 overflow-y-auto glass-card rounded-2xl p-5 space-y-5 min-h-0">
        {messages.map((msg) => <MessageBubble key={msg.id} msg={msg} />)}
        {loading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
            <div className="w-8 h-8 rounded-xl bg-dark-700 border border-brand-500/30 flex items-center justify-center">
              <Bot className="w-4 h-4 text-brand-400" />
            </div>
            <div className="glass-card rounded-2xl rounded-tl-sm px-4 py-3 flex items-center gap-1.5">
              {[0, 1, 2].map(i => (
                <motion.div key={i} className="w-2 h-2 bg-brand-400 rounded-full"
                  animate={{ y: [0, -6, 0] }} transition={{ duration: 0.8, delay: i * 0.15, repeat: Infinity }} />
              ))}
            </div>
          </motion.div>
        )}
        <div ref={bottomRef} />
      </motion.div>

      {/* Input */}
      <motion.div variants={item} className="flex-shrink-0">
        <div className="glass-card rounded-2xl border border-white/8 flex items-end gap-3 p-3">
          <div className="w-7 h-7 rounded-lg gradient-brand flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-3.5 h-3.5 text-white" />
          </div>
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask me anything about your career..."
            rows={1}
            className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none resize-none max-h-32"
            style={{ lineHeight: '1.5' }}
          />
          <button
            onClick={() => sendMessage()}
            disabled={!input.trim() || loading}
            className="w-8 h-8 rounded-xl gradient-brand flex items-center justify-center flex-shrink-0 hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Send className="w-4 h-4 text-white" />
          </button>
        </div>
        <p className="text-xs text-slate-600 text-center mt-2">Press Enter to send · Shift+Enter for new line</p>
      </motion.div>
    </motion.div>
  );
}
