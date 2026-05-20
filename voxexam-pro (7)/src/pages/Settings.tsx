import React from 'react';
import { 
  Settings as SettingsIcon, 
  Eye, 
  MousePointer2, 
  Mic, 
  Type, 
  Contrast, 
  Volume2, 
  CheckCircle2
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';

export function Settings() {
  const { 
    mode, setMode, 
    highContrast, setHighContrast, 
    largeFont, setLargeFont,
    speechSpeed, setSpeechSpeed,
    speechPitch, setSpeechPitch,
    highContrast: isHC 
  } = useAccessibility();

  const MODES = [
    { id: 'none', label: 'Standard Mode', description: 'Standard interface for all users', icon: SettingsIcon },
    { id: 'visual', label: 'Visually Impaired', description: 'Optimized for screen readers and high contrast', icon: Eye },
    { id: 'physical', label: 'Physically Disabled', description: 'Large touch targets and voice navigation', icon: MousePointer2 },
    { id: 'speech', label: 'Speech Assistance', description: 'Advanced STT logic for speech difficulties', icon: Mic },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-slate-900 rounded-2xl flex items-center justify-center">
             <SettingsIcon className="text-white w-6 h-6" />
          </div>
          <h1 className="text-4xl">Accessibility & Settings</h1>
        </div>
        <p className="text-slate-500 text-lg">Customize your experience to match your needs. These settings apply across the entire platform.</p>
      </section>

      <section className="space-y-6">
        <h3 className="text-xl font-bold flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-blue-600" />
          Accessibility Modes
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODES.map((m) => {
            const isActive = mode === m.id;
            return (
              <button
                key={m.id}
                onClick={() => setMode(m.id as any)}
                className={cn(
                  "p-6 text-left rounded-[2rem] border-2 transition-all flex items-start gap-4 group",
                  isActive 
                    ? (isHC ? "bg-white text-black border-white" : "bg-blue-600 border-blue-600 text-white shadow-lg")
                    : (isHC ? "bg-black border-white/30 text-white hover:border-white" : "bg-white border-slate-200 hover:border-blue-200")
                )}
              >
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center transition-colors",
                  isActive 
                    ? (isHC ? "bg-black text-white" : "bg-white/20 text-white")
                    : (isHC ? "bg-white/10 text-white" : "bg-slate-50 text-slate-400 group-hover:text-blue-600")
                )}>
                  <m.icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-lg">{m.label}</span>
                    {isActive && <CheckCircle2 className="w-5 h-5" />}
                  </div>
                  <p className={cn(
                    "text-xs leading-relaxed mt-1 opacity-80",
                    isActive ? "text-white" : "text-slate-500"
                  )}>{m.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Visual Settings */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Eye className="w-5 h-5 text-violet-600" />
            Visual Customization
          </h3>
          <div className={cn(
            "p-8 rounded-[2rem] border divide-y",
            isHC ? "bg-black border-white divide-white/20" : "bg-white border-slate-200 divide-slate-100"
          )}>
            <div className="py-4 flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <Contrast className="w-5 h-5 text-slate-400" />
                  <span className="font-bold">High Contrast Mode</span>
               </div>
               <button 
                 onClick={() => setHighContrast(!highContrast)}
                 className={cn(
                   "w-14 h-8 rounded-full relative transition-all",
                   highContrast ? "bg-blue-600" : "bg-slate-200"
                 )}
               >
                 <div className={cn(
                   "absolute top-1 w-6 h-6 rounded-full bg-white shadow-sm transition-all",
                   highContrast ? "left-7" : "left-1"
                 )} />
               </button>
            </div>

            <div className="py-4 flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <Type className="w-5 h-5 text-slate-400" />
                  <span className="font-bold">Large Font Size</span>
               </div>
               <button 
                 onClick={() => setLargeFont(!largeFont)}
                 className={cn(
                   "w-14 h-8 rounded-full relative transition-all",
                   largeFont ? "bg-blue-600" : "bg-slate-200"
                 )}
               >
                 <div className={cn(
                   "absolute top-1 w-6 h-6 rounded-full bg-white shadow-sm transition-all",
                   largeFont ? "left-7" : "left-1"
                 )} />
               </button>
            </div>
          </div>
        </div>

        {/* Voice Settings */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-amber-600" />
            Voice Assistance
          </h3>
          <div className={cn(
            "p-8 rounded-[2rem] border space-y-8",
            isHC ? "bg-black border-white" : "bg-white border-slate-200"
          )}>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold">Speech Speed (Rate)</span>
                <span className="text-blue-600 font-bold">{speechSpeed}x</span>
              </div>
              <input 
                type="range" min="0.5" max="2" step="0.1" 
                value={speechSpeed} 
                onChange={(e) => setSpeechSpeed(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold">Speech Pitch</span>
                <span className="text-blue-600 font-bold">{speechPitch}x</span>
              </div>
              <input 
                type="range" min="0.5" max="2" step="0.1" 
                value={speechPitch} 
                onChange={(e) => setSpeechPitch(parseFloat(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
            </div>
            
            <button className="w-full py-4 bg-slate-100 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-200 transition-all flex items-center justify-center gap-2">
               <Volume2 className="w-4 h-4" />
               Test Voice Settings
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
