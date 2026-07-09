import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, LayoutDashboard, FileText, Briefcase, Zap, BarChart3, Bot } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const commands = [
  { label: 'Go to Dashboard', icon: LayoutDashboard, to: '/', category: 'Navigation' },
  { label: 'Resume Analyzer', icon: FileText, to: '/resume', category: 'Navigation' },
  { label: 'Job Tracker', icon: Briefcase, to: '/jobs', category: 'Navigation' },
  { label: 'Skill Gap Analysis', icon: Zap, to: '/skills', category: 'Navigation' },
  { label: 'Analytics', icon: BarChart3, to: '/analytics', category: 'Navigation' },
  { label: 'AI Assistant', icon: Bot, to: '/ai', category: 'Navigation' },
  { label: 'Improve my resume', icon: Bot, to: '/ai', category: 'AI Actions', prompt: true },
  { label: 'Generate LinkedIn headline', icon: Bot, to: '/ai', category: 'AI Actions', prompt: true },
  { label: 'Find skill gaps', icon: Bot, to: '/ai', category: 'AI Actions', prompt: true },
];

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) { e.preventDefault(); }
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const filtered = commands.filter(c =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const grouped = filtered.reduce((acc, c) => {
    (acc[c.category] = acc[c.category] || []).push(c);
    return acc;
  }, {});

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 w-full max-w-lg z-50"
          >
            <div className="glass-card rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
              <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
                <Search className="w-4 h-4 text-slate-400" />
                <input
                  autoFocus
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Search pages, actions..."
                  className="flex-1 bg-transparent text-white placeholder-slate-500 text-sm outline-none"
                />
                <kbd className="text-xs text-slate-500 bg-dark-800 px-2 py-1 rounded">ESC</kbd>
              </div>
              <div className="max-h-80 overflow-y-auto py-2">
                {Object.entries(grouped).map(([category, items]) => (
                  <div key={category}>
                    <p className="px-4 py-1.5 text-xs text-slate-500 font-medium uppercase tracking-wider">{category}</p>
                    {items.map((cmd, i) => (
                      <button
                        key={i}
                        onClick={() => { navigate(cmd.to); onClose(); }}
                        className="w-full flex items-center gap-3 px-4 py-2.5 hover:bg-dark-700 text-left transition-colors group"
                      >
                        <div className="w-7 h-7 rounded-lg bg-dark-700 group-hover:bg-brand-500/20 flex items-center justify-center transition-colors">
                          <cmd.icon className="w-4 h-4 text-slate-400 group-hover:text-brand-400" />
                        </div>
                        <span className="text-sm text-slate-300 group-hover:text-white">{cmd.label}</span>
                      </button>
                    ))}
                  </div>
                ))}
                {filtered.length === 0 && (
                  <p className="px-4 py-8 text-center text-sm text-slate-500">No results found</p>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
