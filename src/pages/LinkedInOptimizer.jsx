import { motion } from 'framer-motion';
import { Linkedin, CheckCircle, Lightbulb, Users, Sparkles } from 'lucide-react';
import { Card, Button, Badge, Progress, ScoreGauge } from '@/components/ui';
import { linkedinScores, headlineSuggestions, recruitertips } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const summarySuggestions = [
  'Start with a strong hook about your AI development background',
  'Mention your 10+ deployed projects with live links',
  'Add a clear call-to-action: "Open to Data/AI internships — let\'s connect!"',
  'Include specific technologies: Groq, LLaMA, Flask, Power BI',
];

export default function LinkedInOptimizer() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-7xl">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-white">LinkedIn Optimizer</h1>
        <p className="text-slate-400 mt-1 text-sm">Maximize your LinkedIn profile visibility and recruiter reach</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Score overview */}
        <motion.div variants={item} className="space-y-4">
          <Card className="text-center">
            <h3 className="text-sm font-semibold text-white mb-4">Overall Profile Score</h3>
            <div className="flex justify-center">
              <ScoreGauge value={84} size={140} label="LinkedIn" />
            </div>
            <p className="text-xs text-slate-400 mt-3">Top 15% of profiles in your field</p>
            <Badge color="brand" className="mt-2">All-Star Profile</Badge>
          </Card>

          {/* Section scores */}
          <Card>
            <h3 className="text-sm font-semibold text-white mb-4">Section Scores</h3>
            <div className="space-y-4">
              {linkedinScores.map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-400">{s.label}</span>
                    <span className="text-white font-medium">{s.score}%</span>
                  </div>
                  <Progress value={s.score} max={100} size="sm" />
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Suggestions */}
        <motion.div variants={item} className="lg:col-span-2 space-y-4">
          {/* Profile preview card */}
          <Card className="border border-brand-500/20">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 rounded-full gradient-brand flex items-center justify-center text-xl font-bold text-white">
                SL
              </div>
              <div>
                <h3 className="font-semibold text-white">Srikar Lokai</h3>
                <p className="text-sm text-slate-400">AI/ML Developer | ECE @ JBREC | Open to Internships</p>
                <p className="text-xs text-slate-500 mt-0.5">Hyderabad, India • 342 connections</p>
              </div>
              <div className="ml-auto">
                <Badge color="brand"><Linkedin className="w-3 h-3 mr-1" />Connected</Badge>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[['342', 'Connections'], ['1.2K', 'Profile Views'], ['48', 'Search Appearances']].map(([v, l]) => (
                <div key={l} className="bg-dark-800 rounded-xl p-3">
                  <p className="text-lg font-bold text-brand-400">{v}</p>
                  <p className="text-xs text-slate-500">{l}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Headline suggestions */}
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-4 h-4 text-amber-400" />
              <h3 className="text-sm font-semibold text-white">Headline Suggestions</h3>
            </div>
            <div className="space-y-2">
              {headlineSuggestions.map((h, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-dark-800 rounded-xl hover:bg-dark-700 transition-colors cursor-pointer group">
                  <span className="text-xs font-bold text-brand-400 mt-0.5">{i + 1}</span>
                  <p className="text-xs text-slate-300 flex-1">{h}</p>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 text-xs px-2 py-1">Use</Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Summary suggestions */}
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <h3 className="text-sm font-semibold text-white">Summary Improvements</h3>
            </div>
            <div className="space-y-2">
              {summarySuggestions.map((s, i) => (
                <div key={i} className="flex gap-2 text-xs text-slate-400">
                  <CheckCircle className="w-3.5 h-3.5 text-brand-400 mt-0.5 flex-shrink-0" />
                  {s}
                </div>
              ))}
            </div>
          </Card>

          {/* Recruiter tips */}
          <Card>
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-accent-400" />
              <h3 className="text-sm font-semibold text-white">Recruiter Tips</h3>
            </div>
            <div className="space-y-2.5">
              {recruitertips.map((t, i) => (
                <div key={i} className="flex gap-2 text-xs text-slate-400 items-start">
                  <span className="w-4 h-4 rounded-full bg-accent-500/20 text-accent-400 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                  {t}
                </div>
              ))}
            </div>
          </Card>

          <div className="flex gap-3">
            <Button variant="primary">
              <Linkedin className="w-4 h-4" /> Optimize Profile
            </Button>
            <Button variant="secondary">Generate AI Summary</Button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
