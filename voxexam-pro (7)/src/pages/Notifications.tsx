import React from 'react';
import { 
  Bell, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Star,
  ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';

export function Notifications() {
  const { highContrast } = useAccessibility();

  const NOTIFICATIONS = [
    { 
      id: 1, 
      title: 'New Exam Available', 
      desc: 'Your "Advanced Algorithms" practice exam is now ready in the exam center.', 
      time: '2 hours ago', 
      type: 'info',
      icon: Clock
    },
    { 
      id: 2, 
      title: 'AI Analysis Complete', 
      desc: 'The performance report for your Cloud Computing exam has been generated.', 
      time: '5 hours ago', 
      type: 'success',
      icon: CheckCircle2
    },
    { 
      id: 3, 
      title: 'System Update', 
      desc: 'We enhanced the voice navigation for visually impaired users.', 
      time: 'Yesterday', 
      type: 'system',
      icon: Star
    },
    { 
      id: 4, 
      title: 'Reminder', 
      desc: 'Don’t forget your weekly goal: 3 practice exams remaining.', 
      time: '2 days ago', 
      type: 'alert',
      icon: AlertCircle
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <section className="space-y-2">
        <h1 className="text-4xl">Notifications</h1>
        <p className="text-slate-500 text-lg">Stay updated with your exam schedule and AI performance insights.</p>
      </section>

      <div className="space-y-4">
        {NOTIFICATIONS.map((notif, idx) => (
          <motion.div 
            key={notif.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.05 }}
            className={cn(
              "p-6 rounded-[2rem] border flex gap-6 items-start transition-all",
              highContrast ? "bg-black border-white hover:bg-white/10" : "bg-white border-slate-100 hover:shadow-md hover:border-blue-200"
            )}
          >
            <div className={cn(
              "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-sm",
              highContrast ? "bg-white text-black" : (
                notif.type === 'success' ? 'bg-emerald-50 text-emerald-600' :
                notif.type === 'alert' ? 'bg-red-50 text-red-600' :
                notif.type === 'system' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
              )
            )}>
              <notif.icon className="w-6 h-6" />
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-lg">{notif.title}</h4>
                <span className="text-xs font-bold text-slate-400">{notif.time}</span>
              </div>
              <p className="text-slate-500 leading-relaxed font-medium">{notif.desc}</p>
              <button className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest text-blue-600 mt-4 hover:underline">
                View Details <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
