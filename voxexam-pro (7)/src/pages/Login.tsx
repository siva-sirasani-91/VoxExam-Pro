import React, { useState } from 'react';
import { 
  Volume2, 
  LogIn, 
  ShieldCheck, 
  Mic, 
  Sparkles,
  ArrowRight,
  Loader2,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { signInWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';

export function Login() {
  const { highContrast } = useAccessibility();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError(null);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    
    try {
      await signInWithPopup(auth, provider);
      navigate('/');
    } catch (err: any) {
      if (err.code === 'auth/popup-closed-by-user') {
        setError('Login window was closed before completion. Please try again and keep the login window open.');
      } else if (err.code === 'auth/popup-blocked') {
        setError('Sign-in popup was blocked by your browser. Please allow popups for this site or try opening the app in a new tab.');
      } else if (err.code === 'auth/cancelled-by-user') {
        setError('Sign in process was cancelled.');
      } else if (err.code === 'auth/network-request-failed') {
        setError('Network error. Please check your internet connection.');
      } else {
        console.error("Authentication Error:", err);
        setError(`Sign in failed: ${err.message || 'Unknown error'}. Please try again.`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={cn(
      "min-h-screen flex items-center justify-center p-6 relative overflow-hidden",
      highContrast ? "bg-black" : "bg-slate-50"
    )}>
      {/* Decorative Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-400/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-violet-400/20 blur-[120px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 rounded-[2.5rem] overflow-hidden shadow-2xl border",
          highContrast ? "bg-black border-white" : "bg-white border-slate-200"
        )}
      >
        {/* Left Side: Branding & Features */}
        <div className={cn(
          "p-12 md:p-20 flex flex-col justify-between gap-12",
          highContrast ? "bg-white text-black" : "bg-blue-600 text-white"
        )}>
           <div className="flex items-center gap-3">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                highContrast ? "bg-black text-white" : "bg-white text-blue-600"
              )}>
                <Volume2 className="w-7 h-7" />
              </div>
              <span className="text-2xl font-display font-bold tracking-tight uppercase">VoxExam PRO</span>
           </div>

           <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-display font-bold leading-[0.9] tracking-tighter">
                Exams for <br/>Everyone.
              </h1>
              <p className="text-lg opacity-80 max-w-md font-medium leading-relaxed">
                Experience the world's most inclusive AI-powered examination platform. Built for accessibility, powered by voice.
              </p>
           </div>

           <div className="space-y-6">
             {[
               { icon: Mic, label: "Advanced Voice Interaction" },
               { icon: Sparkles, label: "AI Exam Automation" },
               { icon: ShieldCheck, label: "Secure Assessment Environment" },
             ].map((feat, idx) => (
               <div key={idx} className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-xl flex items-center justify-center",
                    highContrast ? "bg-black/10" : "bg-white/10"
                  )}>
                    <feat.icon className="w-5 h-5" />
                  </div>
                  <span className="font-bold">{feat.label}</span>
               </div>
             ))}
           </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="p-12 md:p-20 flex flex-col justify-center gap-10 bg-white">
           <div className="space-y-2">
             <h2 className="text-3xl font-display font-bold text-slate-900">Get Started</h2>
             <p className="text-slate-500 font-medium">Log in to your professional exam workspace.</p>
           </div>

           <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@organization.com"
                  className="w-full p-4 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-blue-600 outline-none transition-all font-medium"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Password</label>
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full p-4 rounded-2xl border-2 border-slate-100 bg-slate-50 focus:bg-white focus:border-blue-600 outline-none transition-all font-medium"
                />
              </div>
              <div className="flex justify-end">
                <button className="text-sm font-bold text-blue-600 hover:underline">Forgot password?</button>
              </div>
           </div>

           <div className="space-y-4">
             {error && (
               <div className="p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-medium flex items-center gap-3 animate-in fade-in slide-in-from-top-1">
                 <AlertCircle className="w-5 h-5 shrink-0" />
                 {error}
               </div>
             )}
             <button 
               onClick={handleGoogleLogin}
               disabled={isLoading}
               className="w-full py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-blue-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
             >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    <LogIn className="w-5 h-5" />
                    Sign In
                  </>
                )}
             </button>
             <div className="relative py-4">
               <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100" /></div>
               <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-4 text-slate-400 font-bold tracking-widest">Or continue with</span></div>
             </div>
             <button 
               onClick={handleGoogleLogin}
               disabled={isLoading}
               className="w-full py-5 bg-white border-2 border-slate-100 text-slate-700 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
             >
                {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                  <>
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/smartlock/google.svg" className="w-5 h-5" />
                    Google Workspace
                  </>
                )}
             </button>
           </div>

           <p className="text-center text-sm text-slate-500 font-medium">
             Don't have an account? <button className="text-blue-600 font-bold hover:underline">Register your school</button>
           </p>
        </div>
      </motion.div>
    </div>
  );
}
