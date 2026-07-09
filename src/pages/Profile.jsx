import { motion } from 'framer-motion';
import { Github, Linkedin, ExternalLink, Star, GitFork, Award, MapPin, GraduationCap } from 'lucide-react';
import { Card, Button, Badge, Progress } from '@/components/ui';
import { user, achievements, projects, summaryStats } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const certificates = [
  { title: 'Python for Data Science', issuer: 'Coursera', date: 'Mar 2026', color: 'brand' },
  { title: 'Power BI Data Analyst', issuer: 'Microsoft', date: 'Feb 2026', color: 'accent' },
  { title: 'Machine Learning Basics', issuer: 'Andrew Ng', date: 'Jan 2026', color: 'emerald' },
  { title: 'Flask Web Development', issuer: 'Udemy', date: 'Dec 2025', color: 'amber' },
];

export default function Profile() {
  const unlocked = achievements.filter(a => a.unlocked).length;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-7xl">
      {/* Hero */}
      <motion.div variants={item}>
        <Card className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-600/20 via-accent-600/10 to-transparent" />
          <div className="relative flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-24 h-24 rounded-3xl gradient-brand flex items-center justify-center text-3xl font-bold text-white flex-shrink-0 glow">
              SL
            </div>
            <div className="flex-1">
              <div className="flex flex-wrap items-start gap-3 mb-2">
                <h1 className="text-2xl font-bold text-white">{user.name}</h1>
                <Badge color="brand">Open to Work</Badge>
                <Badge color="emerald">Available</Badge>
              </div>
              <p className="text-slate-300 text-sm">{user.role}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-400">
                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{user.location}</span>
                <span className="flex items-center gap-1"><GraduationCap className="w-3 h-3" />{user.college} • Batch 2027</span>
              </div>
              <div className="flex gap-2 mt-4">
                <Button variant="secondary" size="sm"><Github className="w-3.5 h-3.5" />GitHub</Button>
                <Button variant="secondary" size="sm"><Linkedin className="w-3.5 h-3.5" />LinkedIn</Button>
                <Button variant="primary" size="sm"><ExternalLink className="w-3.5 h-3.5" />Portfolio</Button>
              </div>
            </div>
            {/* Career Health Score */}
            <div className="flex-shrink-0 text-center px-6 py-4 bg-dark-800 rounded-2xl border border-brand-500/20">
              <p className="text-xs text-slate-400 mb-1">Career Health Score</p>
              <p className="text-4xl font-bold gradient-text">87</p>
              <p className="text-xs text-emerald-400 mt-1">↑ +5 this week</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Stats row */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {summaryStats.map(s => (
          <Card key={s.label} className="text-center py-4">
            <p className="text-2xl font-bold text-brand-400">{s.value}</p>
            <p className="text-xs text-slate-400 mt-1">{s.label}</p>
          </Card>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Achievements */}
        <motion.div variants={item} className="lg:col-span-2">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-white">Achievements</h3>
              </div>
              <Badge color="amber">{unlocked}/{achievements.length} unlocked</Badge>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {achievements.map((a) => (
                <div key={a.id}
                  className={`p-3 rounded-xl border text-center transition-all ${a.unlocked ? 'bg-dark-800 border-brand-500/20 hover:border-brand-500/40' : 'bg-dark-900 border-dark-700 opacity-50'}`}>
                  <div className="text-2xl mb-1">{a.icon}</div>
                  <p className="text-xs font-medium text-white">{a.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5 leading-tight">{a.desc}</p>
                  {!a.unlocked && <Badge color="slate" className="mt-1.5 text-xs">Locked</Badge>}
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Certificates */}
        <motion.div variants={item}>
          <Card className="h-full">
            <h3 className="text-sm font-semibold text-white mb-4">Certificates</h3>
            <div className="space-y-3">
              {certificates.map((c) => (
                <div key={c.title} className="flex items-center gap-3 p-3 bg-dark-800 rounded-xl">
                  <div className={`w-8 h-8 rounded-lg bg-${c.color}-500/20 flex items-center justify-center flex-shrink-0`}>
                    <Award className={`w-4 h-4 text-${c.color}-400`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-white truncate">{c.title}</p>
                    <p className="text-xs text-slate-500">{c.issuer} • {c.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Projects */}
      <motion.div variants={item}>
        <Card>
          <h3 className="text-sm font-semibold text-white mb-4">Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {projects.map((p) => (
              <div key={p.id} className="p-4 bg-dark-800 rounded-xl border border-dark-600 hover:border-brand-500/30 transition-all hover:-translate-y-1 group">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-white">{p.name}</p>
                  {p.live && <Badge color="emerald">Live</Badge>}
                </div>
                <div className="flex flex-wrap gap-1 mb-3">
                  {p.tech.map(t => <Badge key={t} color="brand" className="text-xs">{t}</Badge>)}
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400 fill-amber-400" />{p.stars}</span>
                  <span className="flex items-center gap-1"><GitFork className="w-3 h-3" />{Math.floor(p.stars / 3)}</span>
                </div>
                <Button variant="ghost" size="sm" className="mt-3 w-full justify-center text-xs opacity-0 group-hover:opacity-100">
                  <ExternalLink className="w-3 h-3" /> View
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
