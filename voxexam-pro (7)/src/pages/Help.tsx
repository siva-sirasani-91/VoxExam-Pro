import React from 'react';
import { 
  HelpCircle, 
  Book, 
  MessageSquare, 
  Mic, 
  Video,
  FileQuestion,
  ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';

export function Help() {
  const { highContrast } = useAccessibility();

  const FAQS = [
    { q: "How do I start a voice exam?", a: "Go to the Exam Center, select an exam, and click 'Start Examination'. Make sure your microphone is enabled." },
    { q: "Which voice commands are supported?", a: "Currently we support 'Next', 'Previous', 'Repeat Question', 'Option A/B/C/D', and 'Finish Test'." },
    { q: "Can I use external study materials?", a: "Yes, use the AI Exam Generator to upload any PDF or DOCX file to create a personalized exam." },
    { q: "How is my progress saved?", a: "The system uses Real-time Auto-save every time you answer a question or every 30 seconds." },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-200">
             <HelpCircle className="text-white w-6 h-6" />
          </div>
          <h1 className="text-4xl">Help Center</h1>
        </div>
        <p className="text-slate-500 text-lg">Find answers, tutorials, and support for your professional exam workspace.</p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'User Guide', icon: Book, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Video Tutorials', icon: Video, color: 'text-rose-600', bg: 'bg-rose-50' },
          { label: 'Live Support', icon: MessageSquare, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((box, idx) => (
          <button 
            key={idx}
            className={cn(
              "p-8 rounded-[2rem] border-2 transition-all flex flex-col items-center text-center gap-4 group",
              highContrast ? "bg-black border-white hover:bg-white/10" : "bg-white border-slate-100 hover:border-blue-200 hover:shadow-lg"
            )}
          >
            <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center", highContrast ? "bg-white" : box.bg)}>
              <box.icon className={cn("w-8 h-8", highContrast ? "text-black" : box.color)} />
            </div>
            <span className="font-bold text-lg">{box.label}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <section className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl flex items-center gap-2">
            <FileQuestion className="w-6 h-6 text-slate-400" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
             {FAQS.map((faq, idx) => (
               <div 
                 key={idx} 
                 className={cn(
                   "p-6 rounded-2xl border",
                   highContrast ? "bg-black border-white" : "bg-slate-50 border-slate-100"
                 )}
               >
                 <h4 className="font-bold text-lg mb-2">{faq.q}</h4>
                 <p className="text-slate-500 font-medium leading-relaxed">{faq.a}</p>
               </div>
             ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl flex items-center gap-2">
            <Mic className="w-6 h-6 text-blue-600" />
            Voice Reference
          </h2>
          <div className={cn(
            "p-8 rounded-[2rem] border space-y-6",
            highContrast ? "bg-white text-black border-white shadow-xl" : "bg-white border-slate-200 shadow-sm"
          )}>
             <div className="space-y-4">
               <div className="text-xs font-black uppercase tracking-widest text-slate-400">Navigation Commands</div>
               <div className="space-y-2">
                 {['"Next"', '"Previous"', '"Repeat question"'].map((cmd) => (
                   <div key={cmd} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <span className="font-mono font-bold text-blue-600">{cmd}</span>
                      <ExternalLink className="w-3 h-3 text-slate-300" />
                   </div>
                 ))}
               </div>
             </div>
             
             <div className="space-y-4">
               <div className="text-xs font-black uppercase tracking-widest text-slate-400">Answer Commands</div>
               <div className="space-y-2">
                 {['"Option A/B/C/D"', '"Finish test"', '"Mark for review"'].map((cmd) => (
                   <div key={cmd} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                      <span className="font-mono font-bold text-emerald-600">{cmd}</span>
                      <ExternalLink className="w-3 h-3 text-slate-300" />
                   </div>
                 ))}
               </div>
             </div>
          </div>
        </section>
      </div>
    </div>
  );
}
