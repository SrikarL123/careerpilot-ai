import { useState } from 'react';
import { motion } from 'framer-motion';
import { Upload, CheckCircle, XCircle, AlertCircle, FileText, Sparkles, Download } from 'lucide-react';
import { Card, Button, Badge, Progress, ScoreGauge } from '@/components/ui';
import { resumeKeywords, resumeStrengths, resumeImprovements } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const formatIssues = [
  { text: 'Contact info section is properly formatted', ok: true },
  { text: 'Font sizes are consistent throughout', ok: true },
  { text: 'Bullet points are properly aligned', ok: true },
  { text: 'Missing professional summary at top', ok: false },
  { text: 'Some date formats are inconsistent', ok: false },
];

export default function ResumeAnalyzer() {
  const [uploaded, setUploaded] = useState(true);
  const [dragging, setDragging] = useState(false);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-7xl">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-white">Resume Analyzer</h1>
        <p className="text-slate-400 mt-1 text-sm">AI-powered ATS optimization and resume scoring</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Upload + Score */}
        <motion.div variants={item} className="space-y-4">
          {/* Upload */}
          <Card
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); setUploaded(true); }}
            className={`border-2 border-dashed transition-colors ${dragging ? 'border-brand-500 bg-brand-500/5' : 'border-dark-600'}`}
          >
            <div className="flex flex-col items-center gap-3 py-6 text-center">
              <div className="w-14 h-14 rounded-2xl bg-brand-500/10 flex items-center justify-center">
                <Upload className="w-7 h-7 text-brand-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-white">Drop your resume here</p>
                <p className="text-xs text-slate-500 mt-1">PDF, DOCX up to 5MB</p>
              </div>
              <Button variant="secondary" size="sm">Browse File</Button>
            </div>
          </Card>

          {/* Uploaded file */}
          {uploaded && (
            <Card className="border border-emerald-500/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white">Srikar_Resume_2026.pdf</p>
                  <p className="text-xs text-slate-500">2.4 MB • Uploaded just now</p>
                </div>
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              </div>
            </Card>
          )}

          {/* Score Gauge */}
          <Card className="text-center">
            <h3 className="text-sm font-semibold text-white mb-4">ATS Score</h3>
            <div className="flex justify-center">
              <ScoreGauge value={91} size={140} label="ATS" />
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="bg-dark-800 rounded-xl p-3">
                <p className="text-lg font-bold text-brand-400">87%</p>
                <p className="text-xs text-slate-500">Keyword Match</p>
              </div>
              <div className="bg-dark-800 rounded-xl p-3">
                <p className="text-lg font-bold text-accent-400">94%</p>
                <p className="text-xs text-slate-500">Formatting</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Right: Analysis */}
        <motion.div variants={item} className="lg:col-span-2 space-y-4">
          {/* Keywords */}
          <Card>
            <h3 className="text-sm font-semibold text-white mb-3">Keyword Analysis</h3>
            <div className="space-y-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-medium text-emerald-400">Matched Keywords ({resumeKeywords.matched.length})</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeKeywords.matched.map(k => (
                    <Badge key={k} color="emerald">{k}</Badge>
                  ))}
                </div>
              </div>
              <div className="border-t border-white/5 pt-3">
                <div className="flex items-center gap-2 mb-2">
                  <XCircle className="w-4 h-4 text-rose-400" />
                  <span className="text-xs font-medium text-rose-400">Missing Keywords ({resumeKeywords.missing.length})</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {resumeKeywords.missing.map(k => (
                    <Badge key={k} color="rose">{k}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Strengths */}
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <CheckCircle className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-semibold text-white">Strengths</h3>
              </div>
              <div className="space-y-2">
                {resumeStrengths.map((s, i) => (
                  <div key={i} className="flex gap-2 text-xs text-slate-400">
                    <span className="text-emerald-400 mt-0.5">✓</span> {s}
                  </div>
                ))}
              </div>
            </Card>

            {/* Improvements */}
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-semibold text-white">Areas to Improve</h3>
              </div>
              <div className="space-y-2">
                {resumeImprovements.map((s, i) => (
                  <div key={i} className="flex gap-2 text-xs text-slate-400">
                    <span className="text-amber-400 mt-0.5">→</span> {s}
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Formatting */}
          <Card>
            <h3 className="text-sm font-semibold text-white mb-3">Formatting Issues</h3>
            <div className="space-y-2.5">
              {formatIssues.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  {f.ok
                    ? <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    : <XCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />}
                  <span className={`text-xs ${f.ok ? 'text-slate-400' : 'text-rose-400'}`}>{f.text}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* AI Suggestions */}
          <Card className="border border-brand-500/20 bg-brand-500/5">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-4 h-4 text-brand-400" />
              <h3 className="text-sm font-semibold text-white">AI Suggestions</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              Your resume is strong! To push from 91% → 95%+: Add a professional summary, include Tableau in your skills section, and quantify your internship impact with specific metrics. These three changes will significantly boost recruiter response rates.
            </p>
            <div className="flex gap-3">
              <Button variant="primary" size="sm">
                <Sparkles className="w-3.5 h-3.5" /> Improve Resume
              </Button>
              <Button variant="secondary" size="sm">
                <Download className="w-3.5 h-3.5" /> Export Report
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
