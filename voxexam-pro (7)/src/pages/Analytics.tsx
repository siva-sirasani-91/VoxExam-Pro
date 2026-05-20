import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  Cell
} from 'recharts';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Brain, 
  Lightbulb,
  ArrowRight,
  Download,
  Sparkles,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';

const PERFORMANCE_DATA = [
  { name: 'Mon', score: 65 },
  { name: 'Tue', score: 72 },
  { name: 'Wed', score: 85 },
  { name: 'Thu', score: 78 },
  { name: 'Fri', score: 90 },
  { name: 'Sat', score: 88 },
  { name: 'Sun', score: 94 },
];

const SUBJECT_DATA = [
  { subject: 'Science', accuracy: 92, fill: '#3B82F6' },
  { subject: 'Math', accuracy: 78, fill: '#10B981' },
  { subject: 'History', accuracy: 85, fill: '#F59E0B' },
  { subject: 'English', accuracy: 88, fill: '#8B5CF6' },
];

export function Analytics() {
  const { highContrast } = useAccessibility();

  return (
    <div className="max-w-7xl mx-auto space-y-10">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-4xl md:text-5xl">Performance Analytics</h1>
          <p className="text-slate-500 text-lg">In-depth analysis of your examination progress and AI-driven insights.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-4 border-2 border-slate-200 rounded-2xl font-bold hover:bg-slate-100 transition-all">
          <Download className="w-5 h-5" />
          Export Report
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Weekly Trend */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            "lg:col-span-2 p-8 rounded-[2.5rem] border space-y-8",
            highContrast ? "bg-black border-white" : "bg-white border-slate-200 shadow-sm"
          )}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Weekly Performance Trend
            </h3>
            <select className="bg-slate-50 border-none rounded-lg text-xs font-bold px-3 py-2 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%" minHeight={350} debounce={50}>
              <LineChart data={PERFORMANCE_DATA}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={highContrast ? "#444" : "#f1f5f9"} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 12 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    borderRadius: '16px', 
                    border: 'none', 
                    boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                    padding: '12px 16px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#3B82F6" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: '#3B82F6', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8, strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Accuracy by Subject */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className={cn(
            "p-8 rounded-[2.5rem] border ml-0 space-y-8",
            highContrast ? "bg-black border-white" : "bg-white border-slate-200 shadow-sm"
          )}
        >
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-600" />
            Accuracy by Subject
          </h3>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%" minHeight={350} debounce={50}>
              <BarChart data={SUBJECT_DATA} layout="vertical" margin={{ left: -20 }}>
                <XAxis type="number" hide />
                <YAxis 
                  dataKey="subject" 
                  type="category" 
                  axisLine={false} 
                  tickLine={false}
                  tick={{ fill: '#475569', fontSize: 13, fontWeight: 600 }}
                />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar dataKey="accuracy" radius={[0, 10, 10, 0]} barSize={24}>
                   {SUBJECT_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* AI Suggestions */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className={cn(
            "p-10 rounded-[2.5rem] border flex flex-col gap-8 overflow-hidden relative",
            highContrast ? "bg-white text-black border-white" : "bg-indigo-600 text-white border-indigo-600"
          )}
        >
          <div className="absolute top-0 right-0 p-12 opacity-10">
             <Brain className="w-48 h-48" />
          </div>
          
          <div className="space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 rounded-full text-xs font-bold uppercase tracking-widest">
               <Sparkles className="w-4 h-4 fill-current" />
               AI Insights
            </div>
            <h2 className="text-3xl font-display leading-tight">Personalized <br/>Learning Strategy</h2>
          </div>

          <div className="space-y-6 relative z-10 flex-1">
             {[
               { icon: Lightbulb, text: "Your accuracy in 'Hybrid Cloud' deployment models is low. Focus on multi-cloud architectures." },
               { icon: Clock, text: "You spend an average of 45 seconds per question. Aim for 35 seconds to improve time management." },
               { icon: Target, text: "Excellent progress in Mathematics. You're ready for Advanced Calculus exams." },
             ].map((tip, idx) => (
               <div key={idx} className="flex gap-4 items-start p-5 bg-white/10 rounded-2xl border border-white/10 hover:bg-white/15 transition-all">
                  <tip.icon className="w-6 h-6 shrink-0 mt-1" />
                  <p className="text-sm font-medium leading-relaxed opacity-90">{tip.text}</p>
               </div>
             ))}
          </div>

          <button className={cn(
            "w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-2 relative z-10",
            highContrast ? "bg-black text-white hover:bg-black/90" : "bg-white text-indigo-600 hover:bg-indigo-50"
          )}>
            Download Detailed AI Path
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 gap-6">
           {[
             { label: 'Completion Rate', value: '98%', icon: CheckCircle2, color: 'text-emerald-600' },
             { label: 'Study Streak', value: '14 Days', icon: TrendingUp, color: 'text-orange-600' },
             { label: 'Time Management', value: 'Efficient', icon: Clock, color: 'text-blue-600' },
             { label: 'Weak Topics', value: '3 Identified', icon: AlertCircle, color: 'text-red-600' },
           ].map((stat, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 + idx * 0.05 }}
               className={cn(
                 "p-8 rounded-[2rem] border flex flex-col justify-between gap-6",
                 highContrast ? "bg-black border-white" : "bg-white border-slate-200"
               )}
             >
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center">
                   <stat.icon className={cn("w-6 h-6", stat.color)} />
                </div>
                <div>
                  <h4 className="text-3xl">{stat.value}</h4>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">{stat.label}</p>
                </div>
             </motion.div>
           ))}
        </div>
      </div>
    </div>
  );
}
