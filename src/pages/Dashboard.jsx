import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from 'recharts';
import {
  FileText, Linkedin, Briefcase, MessageSquare, Star,
  Award, CheckCircle2, Circle, Sparkles, TrendingUp
} from 'lucide-react';
import { Card, Badge, Progress, StatCard } from '@/components/ui';
import {
  user, summaryStats, weeklyApplications, skillDistribution,
  atsTrend, recentActivities, aiSuggestions, todayGoals
} from '@/data/mockData';
import { getHour } from '@/utils/helpers';

const iconMap = { briefcase: Briefcase, calendar: MessageSquare, 'file-text': FileText, award: Award, star: Star };
const colorMap = { brand: '#6366f1', emerald: '#10b981', accent: '#8b5cf6', amber: '#f59e0b', rose: '#f43f5e' };
const statIcons = [FileText, Linkedin, Briefcase, MessageSquare, Star];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-card rounded-xl px-3 py-2 text-xs border border-white/10">
      <p className="text-slate-400 mb-1">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }}>{p.name}: <span className="font-semibold">{p.value}</span></p>
      ))}
    </div>
  );
};

export default function Dashboard() {
  const [goals, setGoals] = useState(todayGoals);

  const toggleGoal = (id) => {
    setGoals(g => g.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-7xl">
      {/* Greeting */}
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-white">
          Good {getHour()}, {user.name.split(' ')[0]} 👋
        </h1>
        <p className="text-slate-400 mt-1 text-sm">Here's your career overview for today. You're on a great trajectory!</p>
      </motion.div>

      {/* Summary Stats */}
      <motion.div variants={item} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {summaryStats.map((s, i) => (
          <StatCard key={s.label} {...s} icon={statIcons[i]} />
        ))}
      </motion.div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Weekly Applications */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white text-sm">Weekly Applications</h3>
              <Badge color="brand">This Week</Badge>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyApplications} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4d" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="applications" fill="#6366f1" radius={[6, 6, 0, 0]} name="Applications" />
                <Bar dataKey="interviews" fill="#8b5cf6" radius={[6, 6, 0, 0]} name="Interviews" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* ATS Score Trend */}
        <motion.div variants={item}>
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-white text-sm">ATS Score Trend</h3>
              <Badge color="emerald">+20pts</Badge>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={atsTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4d" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[60, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5}
                  dot={{ fill: '#6366f1', r: 4 }} name="ATS Score"
                  activeDot={{ r: 6, fill: '#818cf8' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>

      {/* Skill Distribution + Activities + Goals */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Skill Radar */}
        <motion.div variants={item}>
          <Card className="h-full">
            <h3 className="font-semibold text-white text-sm mb-4">Skill Distribution</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={skillDistribution}>
                <PolarGrid stroke="#1e2d4d" />
                <PolarAngleAxis dataKey="name" tick={{ fill: '#64748b', fontSize: 10 }} />
                <Radar dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} strokeWidth={2} />
                <Tooltip content={<CustomTooltip />} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Recent Activities */}
        <motion.div variants={item}>
          <Card className="h-full">
            <h3 className="font-semibold text-white text-sm mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivities.map((a) => {
                const Icon = iconMap[a.icon] || Briefcase;
                return (
                  <div key={a.id} className="flex items-start gap-3 group">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `${colorMap[a.color]}20` }}>
                      <Icon className="w-3.5 h-3.5" style={{ color: colorMap[a.color] }} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-slate-300 leading-relaxed">{a.text}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </motion.div>

        {/* AI Suggestions + Today's Goals */}
        <motion.div variants={item} className="flex flex-col gap-4">
          {/* AI Suggestions */}
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <h3 className="font-semibold text-white text-sm">AI Suggestions</h3>
            </div>
            <div className="space-y-2">
              {aiSuggestions.slice(0, 3).map((s, i) => (
                <div key={i} className="flex gap-2 text-xs text-slate-400 leading-relaxed">
                  <TrendingUp className="w-3 h-3 text-brand-400 mt-0.5 flex-shrink-0" />
                  {s}
                </div>
              ))}
            </div>
          </Card>

          {/* Today's Goals */}
          <Card className="flex-1">
            <h3 className="font-semibold text-white text-sm mb-3">Today's Goals</h3>
            <div className="space-y-2">
              {goals.map((g) => (
                <button
                  key={g.id}
                  onClick={() => toggleGoal(g.id)}
                  className="w-full flex items-start gap-2.5 text-left group"
                >
                  {g.done
                    ? <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    : <Circle className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0 group-hover:text-slate-400" />
                  }
                  <span className={`text-xs leading-relaxed ${g.done ? 'text-slate-500 line-through' : 'text-slate-300'}`}>
                    {g.task}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-white/5">
              <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                <span>Progress</span>
                <span>{goals.filter(g => g.done).length}/{goals.length}</span>
              </div>
              <Progress value={goals.filter(g => g.done).length} max={goals.length} size="sm" color="emerald" />
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
