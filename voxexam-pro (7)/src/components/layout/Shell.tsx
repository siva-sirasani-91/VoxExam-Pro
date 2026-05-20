import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  BadgePlus, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  LogOut,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
  Menu,
  X,
  Bell,
  User as UserIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { auth } from '@/lib/firebase';
import { signOut } from 'firebase/auth';

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: BookOpen, label: 'Exam Center', path: '/exams' },
  { icon: BadgePlus, label: 'AI Generator', path: '/generator' },
  { icon: BarChart3, label: 'Analytics', path: '/analytics' },
  { icon: Bell, label: 'Notifications', path: '/notifications' },
  { icon: Settings, label: 'Accessibility', path: '/settings' },
  { icon: HelpCircle, label: 'Help Center', path: '/help' },
];

export function Shell({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { mode, highContrast } = useAccessibility();
  const location = useLocation();
  const navigate = useNavigate();
  const user = auth.currentUser;

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/login');
    } catch (e) {
      console.error("Logout failed", e);
    }
  };

  return (
    <div className={cn(
      "min-h-screen flex transition-colors duration-300",
      highContrast ? "bg-black text-white" : "bg-slate-50 text-slate-900"
    )}>
      {/* Sidebar */}
      <AnimatePresence mode="wait">
        {isSidebarOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            className={cn(
              "fixed inset-y-0 left-0 z-50 w-64 flex flex-col border-r",
              highContrast ? "bg-black border-white" : "bg-white border-slate-200"
            )}
          >
            <div className="p-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Volume2 className="text-white w-5 h-5" />
                </div>
                <span className="text-lg font-display font-bold tracking-tight">VoxExam<span className="text-blue-600">PRO</span></span>
              </div>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-2 hover:bg-slate-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group",
                      isActive 
                        ? (highContrast ? "bg-white text-black font-bold" : "bg-blue-50 text-blue-700") 
                        : (highContrast ? "hover:bg-white/10" : "hover:bg-slate-100 text-slate-600")
                    )}
                  >
                    <item.icon className={cn(
                      "w-5 h-5",
                      isActive ? (highContrast ? "text-black" : "text-blue-600") : "text-slate-400 group-hover:text-slate-900"
                    )} />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 mt-auto border-t border-slate-100">
               <button 
                onClick={handleLogout}
                className="flex items-center gap-3 w-full px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all"
               >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Logout</span>
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      <main className={cn(
        "flex-1 flex flex-col min-w-0 transition-all duration-300",
        isSidebarOpen ? "lg:ml-64" : "ml-0"
      )}>
        <header className={cn(
          "sticky top-0 z-40 h-16 border-b flex items-center justify-between px-6 lg:px-8",
          highContrast ? "bg-black border-white" : "bg-white/80 border-slate-200 backdrop-blur-md"
        )}>
          <div className="flex items-center gap-4">
            {!isSidebarOpen && (
              <button 
                onClick={() => setIsSidebarOpen(true)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Open sidebar"
              >
                <Menu className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200">
                <div className="animate-pulse w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-xs font-bold text-amber-700 uppercase tracking-wider">{mode === 'none' ? 'Standard' : mode} Mode</span>
             </div>
             <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-slate-900 leading-tight">{user?.displayName}</p>
                  <p className="text-[10px] text-slate-500">{user?.email}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
                  {user?.photoURL ? <img src={user.photoURL} alt="" /> : <UserIcon className="w-5 h-5 text-slate-500" />}
                </div>
             </div>
          </div>
        </header>

        <div className="flex-1 p-6 lg:p-10">
          {children}
        </div>
      </main>
    </div>
  );
}
