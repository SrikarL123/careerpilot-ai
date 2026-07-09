import { motion } from 'framer-motion';
import { Zap, Target, BookOpen, ExternalLink, Star } from 'lucide-react';
import { Card, Button, Badge, Progress } from '@/components/ui';
import { currentSkills, missingSkills, recommendedCourses } from '@/data/mockData';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const priorityColor = { high: 'rose', medium: 'amber', low: 'emerald' };
const skillColor = (level) => level >= 75 ? 'brand' : level >= 55 ? 'amber' : 'rose';

export default function SkillGap() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-7xl">
      <motion.div variants={item} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Skill Gap Analysis</h1>
          <p className="text-slate-400 mt-1 text-sm">Identify and close the gaps for your target role</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-dark-800 rounded-xl border border-dark-600">
            <Target className="w-4 h-4 text-brand-400" />
            <span className="text-sm text-white font-medium">Data Analyst</span>
            <span className="text-xs text-slate-500">Target Role</span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Current skills */}
        <motion.div variants={item}>
          <Card className="h-full">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-brand-400" />
              <h3 className="text-sm font-semibold text-white">Current Skills</h3>
              <Badge color="emerald" className="ml-auto">{currentSkills.length} skills</Badge>
            </div>
            <div className="space-y-4">
              {currentSkills.map((skill) => (
                <div key={skill.name}>
                  <div className="flex justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-slate-300">{skill.name}</span>
                      <Badge color="brand" className="text-xs">{skill.category}</Badge>
                    </div>
                    <span className="text-sm font-semibold text-white">{skill.level}%</span>
                  </div>
                  <Progress value={skill.level} size="md" color={skillColor(skill.level)} />
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Missing skills */}
        <motion.div variants={item}>
          <Card className="h-full">
            <div className="flex items-center gap-2 mb-4">
              <Target className="w-4 h-4 text-rose-400" />
              <h3 className="text-sm font-semibold text-white">Missing Skills</h3>
              <Badge color="rose" className="ml-auto">{missingSkills.length} gaps</Badge>
            </div>
            <div className="space-y-4">
              {missingSkills.map((skill) => (
                <div key={skill.name} className="p-3 bg-dark-800 rounded-xl border border-rose-500/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">{skill.name}</span>
                    <div className="flex items-center gap-2">
                      <Badge color={priorityColor[skill.priority]}>{skill.priority} priority</Badge>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>~{skill.estimatedHours}h to learn</span>
                    <span className="text-rose-400">In {skill.demand}% of job posts</span>
                  </div>
                  <div className="mt-2">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500">Your proficiency</span>
                      <span className="text-slate-500">0%</span>
                    </div>
                    <Progress value={0} size="sm" color="rose" animated={false} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Recommended Courses */}
      <motion.div variants={item}>
        <Card>
          <div className="flex items-center gap-2 mb-4">
            <BookOpen className="w-4 h-4 text-accent-400" />
            <h3 className="text-sm font-semibold text-white">Recommended Courses</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {recommendedCourses.map((course) => (
              <div key={course.title} className="p-4 bg-dark-800 rounded-xl border border-dark-600 hover:border-brand-500/30 transition-all hover:-translate-y-1 group">
                <div className="flex items-start justify-between mb-2">
                  <Badge color="brand" className="text-xs">{course.platform}</Badge>
                  {course.badge && (
                    <Badge color={course.badge === 'Free' ? 'emerald' : course.badge === 'Hot' ? 'rose' : 'amber'}>
                      {course.badge}
                    </Badge>
                  )}
                </div>
                <h4 className="text-sm font-medium text-white mt-2 leading-tight">{course.title}</h4>
                <div className="flex items-center gap-2 mt-2 text-xs text-slate-400">
                  <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                  <span>{course.rating}</span>
                  <span>• {course.duration}</span>
                </div>
                <Button variant="ghost" size="sm" className="mt-3 w-full justify-center text-xs">
                  <ExternalLink className="w-3 h-3" /> Enroll
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}
