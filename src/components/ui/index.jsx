import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

export function Card({ children, className, hover = true, onClick }) {
  return (
    <motion.div
      whileHover={hover ? { y: -2 } : {}}
      transition={{ type: 'spring', stiffness: 300 }}
      onClick={onClick}
      className={cn(
        'glass-card rounded-2xl p-5 card-hover',
        onClick && 'cursor-pointer',
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function Button({ children, variant = 'primary', size = 'md', className, onClick, disabled }) {
  const base = 'inline-flex items-center gap-2 font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50';
  const variants = {
    primary: 'gradient-brand text-white hover:opacity-90 hover:shadow-lg hover:shadow-brand-500/25 active:scale-95',
    secondary: 'bg-dark-700 text-slate-300 border border-dark-600 hover:border-brand-500/50 hover:text-white',
    ghost: 'text-slate-400 hover:text-white hover:bg-dark-700',
    danger: 'bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };
  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={disabled}
      className={cn(base, variants[variant], sizes[size], disabled && 'opacity-50 cursor-not-allowed', className)}
    >
      {children}
    </motion.button>
  );
}

export function Badge({ children, color = 'brand', className }) {
  const colors = {
    brand: 'bg-brand-500/15 text-brand-400 border-brand-500/20',
    accent: 'bg-accent-500/15 text-accent-400 border-accent-500/20',
    emerald: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    amber: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
    rose: 'bg-rose-500/15 text-rose-400 border-rose-500/20',
    slate: 'bg-slate-500/15 text-slate-400 border-slate-500/20',
  };
  return (
    <span className={cn('inline-flex items-center px-2.5 py-0.5 rounded-lg text-xs font-medium border', colors[color], className)}>
      {children}
    </span>
  );
}

export function Progress({ value, max = 100, color = 'brand', size = 'md', animated = true }) {
  const pct = Math.min(100, (value / max) * 100);
  const heights = { sm: 'h-1', md: 'h-2', lg: 'h-3' };
  const colors = {
    brand: 'from-brand-500 to-accent-500',
    emerald: 'from-emerald-500 to-teal-500',
    amber: 'from-amber-500 to-orange-500',
    rose: 'from-rose-500 to-pink-500',
  };
  return (
    <div className={cn('w-full bg-dark-700 rounded-full overflow-hidden', heights[size])}>
      <motion.div
        initial={animated ? { width: 0 } : { width: `${pct}%` }}
        animate={{ width: `${pct}%` }}
        transition={{ duration: 1, ease: 'easeOut' }}
        className={cn('h-full rounded-full bg-gradient-to-r', colors[color] || 'from-brand-500 to-accent-500')}
      />
    </div>
  );
}

export function ScoreGauge({ value, size = 120, label }) {
  const circumference = 2 * Math.PI * 45;
  const strokeDash = (value / 100) * circumference;
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox="0 0 100 100" className="-rotate-90">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#1e2d4d" strokeWidth="8" />
          <motion.circle
            cx="50" cy="50" r="45" fill="none"
            stroke="url(#gauge-grad)" strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: circumference - strokeDash }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          />
          <defs>
            <linearGradient id="gauge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#a78bfa" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold gradient-text">{value}%</span>
          {label && <span className="text-xs text-slate-500">{label}</span>}
        </div>
      </div>
    </div>
  );
}

export function Skeleton({ className }) {
  return (
    <div className={cn('animate-pulse bg-dark-700 rounded-lg', className)} />
  );
}

export function EmptyState({ icon, title, desc, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="text-5xl mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-400 text-sm max-w-xs mb-6">{desc}</p>
      {action}
    </div>
  );
}

export function StatCard({ label, value, change, trend, color, icon: Icon }) {
  const colorMap = {
    brand: { bg: 'bg-brand-500/10', text: 'text-brand-400', border: 'border-brand-500/20' },
    accent: { bg: 'bg-accent-500/10', text: 'text-accent-400', border: 'border-accent-500/20' },
    emerald: { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/20' },
    amber: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/20' },
    rose: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/20' },
  };
  const c = colorMap[color] || colorMap.brand;
  return (
    <Card className={cn('border', c.border)}>
      <div className="flex items-start justify-between mb-3">
        {Icon && (
          <div className={cn('p-2 rounded-xl', c.bg)}>
            <Icon className={cn('w-5 h-5', c.text)} />
          </div>
        )}
        {change && (
          <Badge color={trend === 'up' ? 'emerald' : 'rose'}>{change}</Badge>
        )}
      </div>
      <div className={cn('text-3xl font-bold mb-1', c.text)}>{value}</div>
      <div className="text-sm text-slate-400">{label}</div>
    </Card>
  );
}
