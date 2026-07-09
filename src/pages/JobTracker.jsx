import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Briefcase, Calendar, TrendingUp, Trophy } from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';
import { jobCards } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const columns = [
  { key: 'applied', label: 'Applied', color: 'brand', icon: Briefcase, badgeColor: 'brand' },
  { key: 'interview', label: 'Interview', color: 'amber', icon: Calendar, badgeColor: 'amber' },
  { key: 'offer', label: 'Offer', color: 'emerald', icon: Trophy, badgeColor: 'emerald' },
  { key: 'rejected', label: 'Rejected', color: 'rose', icon: TrendingUp, badgeColor: 'rose' },
];

const priorityColors = { high: 'rose', medium: 'amber', low: 'emerald' };

function JobCard({ job, color }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -2 }}
      className="glass-card rounded-xl p-4 cursor-pointer border border-white/5 hover:border-brand-500/30 transition-all"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-2xl">{job.logo}</span>
          <div>
            <p className="text-sm font-semibold text-white">{job.company}</p>
            <p className="text-xs text-slate-400">{job.role}</p>
          </div>
        </div>
        <Badge color={priorityColors[job.priority]}>{job.priority}</Badge>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-500 flex items-center gap-1">
          <Calendar className="w-3 h-3" />
          {new Date(job.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </span>
        <button className="text-xs text-brand-400 hover:text-brand-300 transition-colors">Details →</button>
      </div>
    </motion.div>
  );
}

export default function JobTracker() {
  const [cards, setCards] = useState(jobCards);

  const total = Object.values(cards).flat().length;
  const interviews = cards.interview.length;
  const offers = cards.offer.length;
  const conversionRate = total > 0 ? Math.round((interviews / total) * 100) : 0;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-7xl">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Job Tracker</h1>
          <p className="text-slate-400 mt-1 text-sm">Track your applications through every stage</p>
        </div>
        <Button variant="primary">
          <Plus className="w-4 h-4" /> Add Application
        </Button>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Applied', value: total, color: 'text-brand-400' },
          { label: 'Interviews', value: interviews, color: 'text-amber-400' },
          { label: 'Offers', value: offers, color: 'text-emerald-400' },
          { label: 'Interview Rate', value: `${conversionRate}%`, color: 'text-accent-400' },
        ].map((s) => (
          <Card key={s.label} className="text-center">
            <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-slate-400 mt-1">{s.label}</p>
          </Card>
        ))}
      </motion.div>

      {/* Kanban */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {columns.map((col) => {
          const colCards = cards[col.key] || [];
          return (
            <div key={col.key} className="flex flex-col gap-3">
              {/* Column header */}
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <col.icon className={`w-4 h-4 text-${col.color}-400`} />
                  <span className="text-sm font-semibold text-white">{col.label}</span>
                </div>
                <Badge color={col.badgeColor}>{colCards.length}</Badge>
              </div>

              {/* Column body */}
              <div className="glass-card rounded-2xl p-3 min-h-48 flex flex-col gap-3 border border-white/5">
                {colCards.map((job) => (
                  <JobCard key={job.id} job={job} color={col.color} />
                ))}
                <button className="mt-auto flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors py-2 px-2 rounded-xl hover:bg-dark-700 border border-dashed border-dark-600 hover:border-dark-500 justify-center">
                  <Plus className="w-3.5 h-3.5" /> Add card
                </button>
              </div>
            </div>
          );
        })}
      </motion.div>
    </motion.div>
  );
}
