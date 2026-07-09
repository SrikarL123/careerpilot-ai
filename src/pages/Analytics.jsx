import { motion } from 'framer-motion';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { BarChart3, TrendingUp, Target, Zap } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { analyticsData } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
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

const aiUsage = [
  { name: 'Resume', value: 35, color: '#6366f1' },
  { name: 'LinkedIn', value: 25, color: '#8b5cf6' },
  { name: 'Interview', value: 20, color: '#a78bfa' },
  { name: 'Skills', value: 12, color: '#818cf8' },
  { name: 'Other', value: 8, color: '#4f46e5' },
];

const weeklyActivity = [
  { day: 'Mon', tasks: 4, hours: 2 },
  { day: 'Tue', tasks: 7, hours: 3.5 },
  { day: 'Wed', tasks: 5, hours: 2.5 },
  { day: 'Thu', tasks: 9, hours: 4 },
  { day: 'Fri', tasks: 6, hours: 3 },
  { day: 'Sat', tasks: 3, hours: 1.5 },
  { day: 'Sun', tasks: 2, hours: 1 },
];

export default function Analytics() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-7xl">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-slate-400 mt-1 text-sm">Track your career journey progress over time</p>
      </motion.div>

      {/* KPI row */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: BarChart3, label: 'Total Applications', value: '42', change: '+18 this month', color: 'text-brand-400' },
          { icon: TrendingUp, label: 'Interview Rate', value: '19%', change: '+4% vs last month', color: 'text-emerald-400' },
          { icon: Target, label: 'Resume Score', value: '91%', change: '+20pts from start', color: 'text-accent-400' },
          { icon: Zap, label: 'AI Interactions', value: '124', change: 'This month', color: 'text-amber-400' },
        ].map((kpi) => (
          <Card key={kpi.label}>
            <div className="flex items-center gap-2 mb-2">
              <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
              <span className="text-xs text-slate-400">{kpi.label}</span>
            </div>
            <p className={`text-2xl font-bold ${kpi.color}`}>{kpi.value}</p>
            <p className="text-xs text-slate-500 mt-1">{kpi.change}</p>
          </Card>
        ))}
      </motion.div>

      {/* Applications over time */}
      <motion.div variants={item}>
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-white">Applications, Interviews & Offers</h3>
            <Badge color="brand">7 months</Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={analyticsData.monthly}>
              <defs>
                <linearGradient id="appGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="intGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4d" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="applications" stroke="#6366f1" fill="url(#appGrad)" strokeWidth={2} name="Applications" />
              <Area type="monotone" dataKey="interviews" stroke="#8b5cf6" fill="url(#intGrad)" strokeWidth={2} name="Interviews" />
              <Line type="monotone" dataKey="offers" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} name="Offers" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* ATS + AI Usage */}
        <motion.div variants={item}>
          <Card className="h-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold text-white">Resume Score Growth</h3>
              <Badge color="emerald">+21pts</Badge>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={[
                { week: 'W1', score: 70 }, { week: 'W2', score: 74 }, { week: 'W3', score: 78 },
                { week: 'W4', score: 82 }, { week: 'W5', score: 85 }, { week: 'W6', score: 88 }, { week: 'W7', score: 91 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4d" vertical={false} />
                <XAxis dataKey="week" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[65, 95]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2.5}
                  dot={{ fill: '#6366f1', r: 4 }} activeDot={{ r: 6, fill: '#818cf8' }} name="ATS Score" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* AI Usage pie */}
        <motion.div variants={item}>
          <Card className="h-full">
            <h3 className="text-sm font-semibold text-white mb-4">AI Usage Breakdown</h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={aiUsage} cx="50%" cy="50%" innerRadius={55} outerRadius={85}
                  paddingAngle={3} dataKey="value">
                  {aiUsage.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconType="circle" iconSize={8}
                  formatter={(v) => <span className="text-xs text-slate-400">{v}</span>} />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Weekly activity */}
        <motion.div variants={item}>
          <Card>
            <h3 className="text-sm font-semibold text-white mb-4">Weekly Activity</h3>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={weeklyActivity} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4d" vertical={false} />
                <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="tasks" fill="#6366f1" radius={[4, 4, 0, 0]} name="Tasks" />
                <Bar dataKey="hours" fill="#8b5cf6" radius={[4, 4, 0, 0]} name="Hours" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>

        {/* Interview rate */}
        <motion.div variants={item}>
          <Card>
            <h3 className="text-sm font-semibold text-white mb-4">Interview Rate (%)</h3>
            <ResponsiveContainer width="100%" height={180}>
              <AreaChart data={analyticsData.monthly.map((m, i) => ({
                month: m.month, rate: Math.round((m.interviews / (m.applications || 1)) * 100)
              }))}>
                <defs>
                  <linearGradient id="rateGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e2d4d" vertical={false} />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="rate" stroke="#10b981" fill="url(#rateGrad)" strokeWidth={2} name="Interview Rate %" />
              </AreaChart>
            </ResponsiveContainer>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
