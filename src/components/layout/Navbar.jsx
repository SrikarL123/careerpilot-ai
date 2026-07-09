import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, Moon, Sun, Command } from 'lucide-react';
import { cn } from '@/utils/helpers';

const notifications = [
  { id: 1, text: 'Interview scheduled with Microsoft on July 5', time: '2h ago', unread: true, icon: '🎤' },
  { id: 2, text: 'Resume ATS score improved to 91%', time: '5h ago', unread: true, icon: '📄' },
  { id: 3, text: 'New job match: Data Analyst at Zomato', time: '1d ago', unread: false, icon: '💼' },
  { id: 4, text: 'Offer letter received from Deloitte', time: '2d ago', unread: false, icon: '⭐' },
];

export default function Navbar({ onCommandPalette }) {
  const [showNotifs, setShowNotifs] = useState(false);
  const [dark, setDark] = useState(true);

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="h-14 glass border-b border-white/5 flex items-center px-6 gap-4 sticky top-0 z-30">
      {/* Search */}
      <button
        onClick={onCommandPalette}
        className="flex items-center gap-2 px-3 py-1.5 bg-dark-800 border border-white/8 rounded-xl text-slate-400 text-sm hover:border-brand-500/40 hover:text-slate-300 transition-all flex-1 max-w-xs"
      >
        <Search className="w-4 h-4" />
        <span>Search anything...</span>
        <span className="ml-auto flex items-center gap-1 text-xs text-slate-600">
          <Command className="w-3 h-3" /> K
        </span>
      </button>

      <div className="ml-auto flex items-center gap-2">
        {/* Theme toggle */}
        <button
          onClick={() => setDark(!dark)}
          className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-700 transition-all"
        >
          {dark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifs(!showNotifs)}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-dark-700 transition-all relative"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-brand-500 rounded-full" />
            )}
          </button>
          <AnimatePresence>
            {showNotifs && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 top-12 w-80 glass-card rounded-2xl border border-white/8 shadow-2xl overflow-hidden z-50"
              >
                <div className="px-4 py-3 border-b border-white/5 flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <span className="text-xs text-brand-400">{unreadCount} new</span>
                </div>
                <div className="divide-y divide-white/5">
                  {notifications.map((n) => (
                    <div key={n.id} className={cn('px-4 py-3 flex gap-3 hover:bg-dark-700/50 transition-colors', n.unread && 'bg-brand-500/5')}>
                      <span className="text-lg">{n.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs text-slate-300 leading-relaxed">{n.text}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{n.time}</p>
                      </div>
                      {n.unread && <div className="w-1.5 h-1.5 rounded-full bg-brand-500 mt-1.5 flex-shrink-0" />}
                    </div>
                  ))}
                </div>
                <div className="px-4 py-2 border-t border-white/5">
                  <button className="text-xs text-brand-400 hover:text-brand-300 transition-colors">
                    Mark all as read
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full gradient-brand flex items-center justify-center text-xs font-bold text-white cursor-pointer hover:opacity-90 transition-opacity glow-sm">
          SL
        </div>
      </div>
    </header>
  );
}
