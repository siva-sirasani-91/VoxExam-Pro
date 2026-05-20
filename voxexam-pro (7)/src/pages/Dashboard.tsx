import React from 'react';
import { 
  Play, 
  History, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  CheckCircle2, 
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { auth } from '@/lib/firebase';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export function Dashboard() {
  const { highContrast } = useAccessibility();
  const userName = auth.currentUser?.displayName?.split(' ')[0] || 'Student';

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto space-y-12"
    >
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl">Welcome back, {userName}</h1>
          <p className={cn(
            "text-base",
            highContrast ? "text-white/80" : "text-slate-500"
          )}>You have 2 pending exams this week.</p>
        </div>
        <Link 
          to="/exams" 
          className="inline-flex items-center gap-2 px-5 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Play className="w-4 h-4 fill-current" />
          Enter Exam Center
        </Link>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Exams Completed', value: '12', icon: CheckCircle2, color: 'text-emerald-600' },
          { label: 'Avg. Score', value: '84%', icon: TrendingUp, color: 'text-blue-600' },
          { label: 'Time Spent', value: '15.4h', icon: Clock, color: 'text-slate-600' },
          { label: 'Accuracy', value: '92%', icon: History, color: 'text-slate-600' },
        ].map((stat, idx) => (
          <div 
            key={idx}
            className={cn(
              "p-6 rounded-2xl border transition-all",
              highContrast ? "bg-black border-white" : "bg-white border-slate-200"
            )}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className={cn("p-2 rounded-lg", highContrast ? "bg-white text-black" : "bg-slate-50 text-slate-400")}>
                <stat.icon className="w-5 h-5" />
              </div>
              <p className={cn("text-xs font-bold uppercase tracking-wider", highContrast ? "text-white/60" : "text-slate-400")}>{stat.label}</p>
            </div>
            <h3 className="text-3xl font-display">{stat.value}</h3>
          </div>
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <section className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="text-xl">Recent Exams</h2>
            <Link to="/exams" className="text-sm font-bold text-blue-600 hover:underline">View All</Link>
          </div>
          <div className="divide-y divide-slate-100">
            {[
              { title: 'Computer Science 101', date: '2 days ago', score: '92/100', status: 'Completed', type: 'MCQ' },
              { title: 'Advanced Mathematics', date: '5 days ago', score: '78/100', status: 'Completed', type: 'Descriptive' },
              { title: 'World History', date: '1 week ago', score: '85/100', status: 'Completed', type: 'MCQ' },
            ].map((exam, idx) => (
              <div 
                key={idx}
                className="py-4 flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs",
                    highContrast ? "bg-white text-black" : "bg-slate-50 text-slate-400"
                  )}>
                    {exam.type === 'MCQ' ? 'MC' : 'DS'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold">{exam.title}</h4>
                    <p className="text-[11px] text-slate-400 font-medium uppercase tracking-wide">{exam.date} • {exam.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="font-bold">{exam.score}</p>
                    <p className="text-[9px] uppercase font-bold text-emerald-600 tracking-wider">Pass</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-10">
           <div className={cn(
             "p-6 rounded-2xl border space-y-4",
             highContrast ? "bg-black border-white" : "bg-white border-slate-200"
           )}>
              <h2 className="text-lg">Voice Commands</h2>
              <p className="text-sm text-slate-500 leading-relaxed">
                Experience hands-free evaluation. Practice using these commands during your next exam.
              </p>
              <div className="space-y-2">
                {['"Next Question"', '"Read Options"', '"Finish Test"'].map((cmd, i) => (
                  <code key={i} className="block w-full p-2.5 bg-slate-50 text-blue-700 rounded-lg text-xs font-bold font-mono">
                    {cmd}
                  </code>
                ))}
              </div>
              <button className="w-full py-3 text-sm font-bold text-blue-600 border border-blue-600 rounded-xl hover:bg-blue-50 transition-colors">
                Open Voice Guide
              </button>
           </div>
           
           <div className={cn(
             "p-6 rounded-2xl border space-y-4",
             highContrast ? "bg-black border-white" : "bg-white border-slate-200"
           )}>
              <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400">System Checklist</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                   <div className="flex items-center gap-2">
                     <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                     <span>Network</span>
                   </div>
                   <span className="text-slate-400">Stable</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                   <div className="flex items-center gap-2">
                     <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                     <span>Audio Input</span>
                   </div>
                   <span className="text-slate-400">Detected</span>
                </div>
              </div>
           </div>
        </section>
      </div>
    </motion.div>
  );
}
