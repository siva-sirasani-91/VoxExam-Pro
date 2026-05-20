import React, { useState } from 'react';
import { 
  Play, 
  ChevronRight, 
  Clock, 
  BookOpen, 
  FileText, 
  ArrowLeft,
  Search,
  Filter,
  CheckCircle,
  Trophy
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { ExamType, Difficulty } from '@/types';

// Mock Exams Library
const EXAMS_LIBRARY = [
  {
    id: 'mcq-1',
    title: 'Computer Science Fundamentals',
    type: ExamType.MCQ,
    duration: 15,
    questions: 20,
    difficulty: Difficulty.EASY,
    description: 'Basic concepts of hardware, software, and networking.'
  },
  {
    id: 'mcq-2',
    title: 'Advanced React Architecture',
    type: ExamType.MCQ,
    duration: 30,
    questions: 40,
    difficulty: Difficulty.HARD,
    description: 'Design patterns, performance optimization, and deep dive into reconciliation.'
  },
  {
    id: 'desc-1',
    title: 'Cloud Systems Design',
    type: ExamType.DESCRIPTIVE,
    duration: 45,
    questions: 5,
    difficulty: Difficulty.MEDIUM,
    description: 'Design scalable systems and explain architectural choices.'
  },
  {
    id: 'desc-2',
    title: 'History of AI & Ethics',
    type: ExamType.DESCRIPTIVE,
    duration: 60,
    questions: 3,
    difficulty: Difficulty.HARD,
    description: 'Analytical essay and critical thinking on artificial intelligence evolution.'
  },
  {
     id: 'mcq-3',
     title: 'Web Security 101',
     type: ExamType.MCQ,
     duration: 10,
     questions: 15,
     difficulty: Difficulty.MEDIUM,
     description: 'Practical security concepts for web developers.'
  }
];

export function ExamCenter() {
  const { highContrast } = useAccessibility();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState<ExamType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredExams = EXAMS_LIBRARY.filter(exam => 
    (!selectedType || exam.type === selectedType) &&
    exam.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  const handleStartExam = (examId: string) => {
    // In a real app, we'd pass the examId via state or URL
    navigate('/exams/active', { state: { examId } });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      {/* Header Section */}
      <section className="space-y-2">
        <div className="flex items-center gap-4">
           {selectedType && (
             <button 
                onClick={() => setSelectedType(null)}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                aria-label="Back to selection"
             >
                <ArrowLeft className="w-5 h-5 text-slate-600" />
             </button>
           )}
           <h1 className="text-3xl md:text-4xl">
             {selectedType === ExamType.MCQ ? 'MCQ Exams' : 
              selectedType === ExamType.DESCRIPTIVE ? 'Descriptive Exams' : 
              'Exam Center'}
           </h1>
        </div>
        <p className={cn(
          "text-base",
          highContrast ? "text-white/80" : "text-slate-500"
        )}>
          {selectedType === null 
            ? 'Choose an evaluation mode to begin your assessment.' 
            : `Browse and start available ${selectedType.toUpperCase()} tests below.`}
        </p>
      </section>

      {!selectedType ? (
        /* MODE SELECTION */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <button 
            onClick={() => setSelectedType(ExamType.MCQ)}
            className={cn(
              "p-12 rounded-3xl border-2 text-left transition-all group relative overflow-hidden",
              highContrast 
                ? "bg-black border-white hover:bg-white/10" 
                : "bg-white border-slate-100 hover:border-blue-600 hover:shadow-xl"
            )}
          >
            <div className="space-y-6">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                highContrast ? "bg-white text-black" : "bg-blue-600 text-white"
              )}>
                <BookOpen className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">MCQ Examination</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Multiple choice questions designed for efficiency and fast results.</p>
              </div>
              <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
                <span>Browse MCQ tests</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </button>

          <button 
            onClick={() => setSelectedType(ExamType.DESCRIPTIVE)}
            className={cn(
              "p-12 rounded-3xl border-2 text-left transition-all group relative overflow-hidden",
              highContrast 
                ? "bg-black border-white hover:bg-white/10" 
                : "bg-white border-slate-100 hover:border-emerald-600 hover:shadow-xl"
            )}
          >
            <div className="space-y-6">
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-colors",
                highContrast ? "bg-white text-black" : "bg-emerald-600 text-white"
              )}>
                <FileText className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">Descriptive Examination</h3>
                <p className="text-slate-500 text-sm leading-relaxed">Long-form answers utilizing voice recognition for an accessible experience.</p>
              </div>
              <div className="flex items-center gap-2 text-emerald-600 font-bold text-sm">
                <span>Browse Descriptive tests</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </button>
        </div>
      ) : (
        /* EXAM LIST */
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row gap-4">
             <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text"
                  placeholder="Filter by title..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={cn(
                    "w-full pl-11 pr-6 py-3.5 rounded-xl border transition-all text-sm outline-none font-medium",
                    highContrast ? "bg-black border-white focus:ring-1 focus:ring-white" : "bg-white border-slate-200 focus:border-blue-600 focus:ring-1 focus:ring-blue-600"
                  )}
                />
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredExams.map((exam) => (
              <div
                key={exam.id}
                className={cn(
                  "p-8 rounded-2xl border transition-colors flex flex-col",
                  highContrast ? "bg-black border-white" : "bg-white border-slate-100 hover:border-slate-200"
                )}
              >
                <div className="flex-1 space-y-4">
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      "px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider",
                      exam.type === ExamType.MCQ ? "bg-blue-100 text-blue-800" : "bg-emerald-100 text-emerald-800"
                    )}>
                      {exam.type}
                    </span>
                    <span className="px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider bg-slate-100 text-slate-600">
                      {exam.difficulty}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold">{exam.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{exam.description}</p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{exam.duration}m</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{exam.questions} Questions</span>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => handleStartExam(exam.id)}
                  className="mt-8 w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  Start Exam
                </button>
              </div>
            ))}
          </div>

          {filteredExams.length === 0 && (
            <div className="py-20 text-center text-slate-400">
               <h3 className="text-lg font-bold">No assessments found</h3>
               <p className="text-sm">Try using different search keywords.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
