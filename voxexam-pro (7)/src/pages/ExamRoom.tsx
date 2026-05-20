import React, { useState, useEffect, useCallback } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Mic, 
  MicOff, 
  Timer, 
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  RotateCcw,
  Volume2,
  Play,
  Speaker,
  Sparkles,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { useVoiceCommands } from '@/hooks/useVoiceCommands';
import { VoiceController } from '@/components/VoiceController';
import { ExamType, Difficulty, Question } from '@/types';

// Mock Exam Data for structure
const DEFAULT_MOCK_EXAM = {
  id: 'ex1',
  title: 'Cloud Computing & AI Architecture',
  type: ExamType.DESCRIPTIVE, 
  difficulty: Difficulty.MEDIUM,
  durationMinutes: 45,
  questions: [
    {
      id: 'q1',
      text: 'Explain the difference between Public, Private, and Hybrid cloud models. Provide specific use cases for each.',
      points: 20
    },
    {
      id: 'q2',
      text: 'How does Artificial Intelligence enhance the scalability of modern cloud infrastructures?',
      points: 20
    }
  ] as Question[]
};

export function ExamRoom() {
  const { highContrast, speechSpeed, speechPitch } = useAccessibility();
  const location = useLocation();
  const navigate = useNavigate();
  
  // Try to get examId from state, but for now we'll just still use mock mapping if we had one.
  // To keep it simple, we'll just use a fallback or specific mock based on type if passed.
  const examId = location.state?.examId;
  
  // Find exam in EXAMS_LIBRARY or use default
  // Actually, I'll just adjust the MOCK_EXAM based on what might have been intended
  // For demo purposes, if examId contains 'mcq', we'll switch the mock to MCQ
  const isMcq = examId?.includes('mcq');
  
  const MOCK_EXAM = isMcq ? {
    ...DEFAULT_MOCK_EXAM,
    title: 'Computer Science Quiz',
    type: ExamType.MCQ,
    durationMinutes: 10,
    questions: [
      { id: 'q1', text: 'Which of the following is a primary memory?', options: ['RAM', 'Hard Disk', 'SSD', 'Optical Drive'], points: 5 },
      { id: 'q2', text: 'What does CPU stand for?', options: ['Central Process Unit', 'Central Processing Unit', 'Computer Processing Unit', 'Central Power Unit'], points: 5 }
    ] as Question[]
  } : DEFAULT_MOCK_EXAM;

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(MOCK_EXAM.durationMinutes * 60);
  const [examStarted, setExamStarted] = useState(false);
  const [isFinishing, setIsFinishing] = useState(false);

  const currentQuestion = MOCK_EXAM.questions[currentQuestionIndex];

  const handleVoiceResult = useCallback((text: string) => {
    // Continuous live transcription for descriptive exams
    if (examStarted && !isFinishing && MOCK_EXAM.type === ExamType.DESCRIPTIVE) {
      setAnswers(prev => {
        const currentAnswer = prev[currentQuestion.id] || '';
        let formattedText = text.trim();
        if (formattedText.length > 0) {
          formattedText = formattedText.charAt(0).toUpperCase() + formattedText.slice(1);
          if (!['.', '?', '!'].includes(formattedText.slice(-1))) {
            formattedText += '.';
          }
        }
        return {
          ...prev,
          [currentQuestion.id]: currentAnswer + (currentAnswer ? ' ' : '') + formattedText
        };
      });
    }
  }, [currentQuestion.id, MOCK_EXAM.type, examStarted, isFinishing]);

  const { 
  status: voiceStatus,
  transcript,
  start: startListening,
  stop: stopListening,
  speak,
  cancelSpeak,
  resetTranscript
} = useVoiceCommands({

  onResult: handleVoiceResult,

  autoStart: true,
  onCommandMatch: (command) => {

  console.log(
    'Voice Command:',
    command
  );

  const text =
    command
      .toLowerCase()
      .trim();

  // NEXT
  if (
    text.includes('next')
  ) {

    if (
      currentQuestionIndex <
      MOCK_EXAM.questions.length - 1
    ) {

      handleNext();
    }

    return;
  }

  // PREVIOUS
  if (
    text.includes('previous')
  ) {

    handlePrev();

    return;
  }

  // REPEAT
 // REPEAT OPTIONS
if (
  text.includes('repeat options')
) {

  if (
    MOCK_EXAM.type ===
    ExamType.MCQ
  ) {

    readOptions();
  }

  return;
}

// REPEAT QUESTION
if (
  text.includes('repeat')
) {

  readQuestion();

  return;
}

  // SUBMIT
 // FINISH TEST
if (
  text.includes('finish')
) {

  setIsFinishing(true);

  speak(
    'Do you want to submit exam? Say yes or no.'
  );

  return;
}
  // CONFIRM
 // CONFIRM
// CONFIRM
// CONFIRM SUBMISSION
if (isFinishing) {

  // YES
  if (

  text.includes('yes') ||
  text.includes('submit') ||
  text.includes('submit exam')

) {

    setIsFinishing(false);

    stopListening();

    cancelSpeak();

    navigate('/analytics');

    return;
  }

  // NO
  if (
    text.includes('no')
  ) {

    setIsFinishing(false);

    startListening();

    return;
  }
}



  // OPTION A
  if (
    
  text.includes('option a') ||
  text === 'a' ||
  text.includes('a option') ||
  text.includes('select a') ||
  text.includes('choose a')
  ) {

    if (
      MOCK_EXAM.type ===
      ExamType.MCQ
    ) {

      handleOptionSelect(0);

      speak(
        'Option A selected'
      );
    }

    return;
  }

  // OPTION B
  if (
    text.includes('option b') ||
    text === 'b'
  ) {

    if (
      MOCK_EXAM.type ===
      ExamType.MCQ
    ) {

      handleOptionSelect(1);

      speak(
        'Option B selected'
      );
    }

    return;
  }

  // OPTION C
  if (
    text.includes('option c') ||
    text === 'c'
  ) {

    if (
      MOCK_EXAM.type ===
      ExamType.MCQ
    ) {

      handleOptionSelect(2);

      speak(
        'Option C selected'
      );
    }

    return;
  }

  // OPTION D
  if (
    text.includes('option d') ||
    text === 'd'
  ) {

    if (
      MOCK_EXAM.type ===
      ExamType.MCQ
    ) {

      handleOptionSelect(3);

      speak(
        'Option D selected'
      );
    }

    return;
  }
}
  });

const isListening =
  voiceStatus === 'listening';

const readQuestion = useCallback(() => {
    stopListening();
    speak(`Question ${currentQuestionIndex + 1}. ${currentQuestion.text}`, {
      onEnd: () => {
        if (MOCK_EXAM.type === ExamType.MCQ) {
          readOptions();
        } else {
          // In descriptive, we start listening for the answer immediately after question
          startListening();
        }
      }
    });
  }, [currentQuestionIndex, currentQuestion.text, speak, MOCK_EXAM.type, startListening, stopListening]);

  const readOptions = useCallback(() => {
    if (!currentQuestion.options) return;
    const optionsText = currentQuestion.options.map((opt, i) => `Option ${String.fromCharCode(65 + i)}. ${opt}`).join('. ');
    speak(`The options are: ${optionsText}`, {
      onEnd: () => {
        // Start listening for MCQ command after options read
        startListening();
      }
    });
  }, [currentQuestion.options, speak, startListening]);

  const handleOptionSelect = useCallback((idx: number) => {
    setAnswers(prev => ({ ...prev, [currentQuestion.id]: idx.toString() }));
    speak(`Option ${String.fromCharCode(65 + idx)} selected.`);
  }, [currentQuestion.id, speak]);

  const handleNext = useCallback(() => {
    if (currentQuestionIndex < MOCK_EXAM.questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  }, [currentQuestionIndex]);

  const handlePrev = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  }, [currentQuestionIndex]);

  // Clear transcripts on question change
  useEffect(() => {
    resetTranscript();
  }, [currentQuestionIndex, resetTranscript]);

  // Timer logic for active exam
  useEffect(() => {
    if (!examStarted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [examStarted, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Briefing on landing
  useEffect(() => {
    if (!examStarted) {
      const briefing = MOCK_EXAM.type === ExamType.MCQ

    ? `Welcome to the MCQ examination.
       The exam duration is ${MOCK_EXAM.durationMinutes} minutes.
       Say Option A, Option B, Option C, or Option D to answer.
       Say Next or Previous to navigate.
       Say Finish Test when completed.`

    : `Welcome to the descriptive examination.
       The exam duration is ${MOCK_EXAM.durationMinutes} minutes.
       Speak your answers clearly.
       Your voice will automatically convert into text.
       Say Next or Previous to navigate.
       Say Finish Test when completed.`;
      speak(briefing, {
       onEnd: () => {

  stopListening();

}
      });
    }
  }, [examStarted, speak, MOCK_EXAM.durationMinutes]); 

  // Auto-read question on exam start and question change
  useEffect(() => {
    if (examStarted) {
      readQuestion();
    }
  }, [currentQuestionIndex, examStarted, readQuestion]);

  if (!examStarted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-12 max-w-2xl mx-auto">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-5xl">{MOCK_EXAM.title}</h1>
          <p className="text-lg text-slate-500">
            {MOCK_EXAM.type.toUpperCase()} • {MOCK_EXAM.durationMinutes} minutes • {MOCK_EXAM.questions.length} questions
          </p>
          <div className="pt-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full border border-blue-100 text-sm font-bold animate-pulse">
              <Speaker className="w-4 h-4" />
              Reading Rules & Regulations...
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
           <div className={cn(
             "p-8 rounded-2xl border",
             highContrast ? "bg-black border-white" : "bg-white border-slate-200"
           )}>
              <h4 className="font-bold flex items-center gap-3 mb-4">
                 <Mic className="w-5 h-5 text-blue-600" />
                 Navigation
              </h4>
              <ul className="text-sm space-y-3 text-slate-500 font-medium">
                <li className="flex gap-2"><span>•</span> Say "Next Question"</li>
                <li className="flex gap-2"><span>•</span> Say "Previous Question"</li>
                <li className="flex gap-2"><span>•</span> Say "Read Question"</li>
              </ul>
           </div>
           <div className={cn(
             "p-8 rounded-2xl border",
             highContrast ? "bg-black border-white" : "bg-white border-slate-200"
           )}>
              <h4 className="font-bold flex items-center gap-3 mb-4">
                 <CheckCircle className="w-5 h-5 text-emerald-600" />
                 Answering
              </h4>
              <ul className="text-sm space-y-3 text-slate-500 font-medium">
                {MOCK_EXAM.type === ExamType.MCQ ? (
                  <li className="flex gap-2"><span>•</span> Say "Option A/B/C/D"</li>
                ) : (
                  <>
                    <li className="flex gap-2"><span>•</span> Speak to dictate answers</li>
                    <li className="flex gap-2"><span>•</span> Say "Clear Answer"</li>
                  </>
                )}
                <li className="flex gap-2 font-bold text-slate-700"><span>•</span> Say "Finish Test"</li>
              </ul>
           </div>
        </div>

        <button 
         onClick={() => {

  setExamStarted(true);

  startListening();
}}
          className="w-full sm:w-auto px-12 py-5 bg-blue-600 text-white rounded-xl font-bold text-xl hover:bg-blue-700 transition-colors shadow-lg"
        >
          Start Evaluation
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header Info */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">Voice Control Enabled</p>
          <h2 className="text-xl font-bold">{MOCK_EXAM.title}</h2>
        </div>
        
        <div className={cn(
          "px-5 py-2.5 rounded-xl border flex items-center gap-3 font-mono font-bold text-xl",
          timeLeft < 300 ? "text-red-600 border-red-100 bg-red-50" : "text-slate-600 border-slate-200 bg-white"
        )}>
          <Timer className="w-5 h-5" />
          {formatTime(timeLeft)}
        </div>
      </div>

      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-blue-600"
          initial={{ width: 0 }}
          animate={{ width: `${((currentQuestionIndex + 1) / MOCK_EXAM.questions.length) * 100}%` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Main Exam Area */}
        <div className="lg:col-span-3 space-y-8">
          <AnimatePresence mode="wait">
            <motion.div 
              key={currentQuestion.id}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -20, opacity: 0 }}
              className={cn(
                "p-10 rounded-[2.5rem] border",
                highContrast ? "bg-black border-white" : "bg-white border-slate-200 shadow-sm"
              )}
            >
              <h3 className="text-2xl md:text-3xl leading-snug mb-10">
                {currentQuestion.text}
              </h3>

              <div className="space-y-4">
                {MOCK_EXAM.type === ExamType.MCQ ? (
                  currentQuestion.options?.map((option: string, idx: number) => {
                    const isSelected = answers[currentQuestion.id] === idx.toString();
                    const label = String.fromCharCode(65 + idx);
                    return (
                      <button
                        key={idx}
                        onClick={() => handleOptionSelect(idx)}
                        className={cn(
                          "w-full p-6 text-left rounded-2xl border-2 transition-all flex items-center gap-4 group",
                          isSelected 
                            ? (highContrast ? "bg-white text-black border-white" : "bg-blue-600 border-blue-600 text-white shadow-lg")
                            : (highContrast ? "bg-black border-white/30 text-white hover:border-white" : "bg-white border-slate-200 hover:border-blue-300 text-slate-700")
                        )}
                      >
                        <div className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center font-bold border-2 transition-colors",
                          isSelected 
                            ? (highContrast ? "bg-black text-white border-black" : "bg-white/20 border-white/40 text-white")
                            : (highContrast ? "bg-white/10 border-white/20 text-white" : "bg-slate-50 border-slate-200 text-slate-400 group-hover:border-blue-300 group-hover:text-blue-600")
                        )}>
                          {label}
                        </div>
                        <span className="text-lg font-medium">{option}</span>
                        {isSelected && <CheckCircle className="ml-auto w-6 h-6" />}
                      </button>
                    );
                  })
                ) : (
                  <div className="space-y-4">
                    <div className="relative">
                      <textarea
                        value={answers[currentQuestion.id] || ''}
                        onChange={(e) => setAnswers(prev => ({ ...prev, [currentQuestion.id]: e.target.value }))}
                        className={cn(
                          "w-full h-80 p-8 rounded-3xl border-2 transition-all text-lg font-medium outline-none focus:border-blue-600",
                          highContrast ? "bg-black border-white text-white" : "bg-slate-50 border-slate-100"
                        )}
                        placeholder="Speak or type your answer here..."
                      />
                      {isListening && (
                        <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-red-100 text-red-600 rounded-full animate-pulse">
                          <Mic className="w-3 h-3" />
                          <span className="text-[10px] font-black uppercase">Recording</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between pt-4">
            <button 
              onClick={handlePrev}
              disabled={currentQuestionIndex === 0}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl border font-bold disabled:opacity-30 hover:bg-slate-100 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
              Previous
            </button>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={readQuestion}
                className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center hover:bg-slate-200 transition-all font-bold"
                title="Repeat Question"
              >
                <Volume2 className="w-6 h-6 text-slate-600" />
              </button>
            </div>

            {currentQuestionIndex === MOCK_EXAM.questions.length - 1 ? (
              <button 
                onClick={() => setIsFinishing(true)}
                className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg"
              >
                Finish Test
              </button>
            ) : (
              <button 
                onClick={handleNext}
                className="flex items-center gap-2 px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg"
              >
                Next
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="hidden lg:block space-y-6">
          <VoiceController 
            status={voiceStatus}
            onStart={startListening}
            onStop={stopListening}
            transcript={transcript}
          />
           <div className="p-6 bg-white rounded-3xl border border-slate-200 space-y-4">
              <h4 className="font-bold flex items-center gap-2">
                 <AlertTriangle className="w-4 h-4 text-amber-500" />
                 Exam Integrity
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                Tab switching and minimizing are being monitored. Full-screen mode is recommended for the duration of the exam.
              </p>
           </div>

           <div className="p-6 bg-white rounded-3xl border border-slate-200 space-y-4">
              <h4 className="font-bold text-sm">Question Navigation</h4>
              <div className="grid grid-cols-4 gap-2">
                 {MOCK_EXAM.questions.map((_, idx) => (
                   <button
                    key={idx}
                    onClick={() => setCurrentQuestionIndex(idx)}
                    className={cn(
                      "w-full aspect-square rounded-xl flex items-center justify-center text-xs font-bold transition-all",
                      currentQuestionIndex === idx ? "bg-blue-600 text-white" : (answers[MOCK_EXAM.questions[idx].id] !== undefined ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400")
                    )}
                   >
                     {idx + 1}
                   </button>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* Finishing Confirmation Modal */}
      <AnimatePresence>
        {isFinishing && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 sm:p-0">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
               onClick={() => setIsFinishing(false)}
             />
             <motion.div 
               initial={{ scale: 0.9, opacity: 0, y: 20 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               exit={{ scale: 0.9, opacity: 0, y: 20 }}
               className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative z-10 w-full max-w-xl text-center space-y-10"
             >
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                   <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-4xl">Ready to submit?</h3>
                  <p className="text-lg text-slate-500">
                    You have answered {Object.keys(answers).length} out of {MOCK_EXAM.questions.length} questions. Once submitted, you cannot change your answers.
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button 
                    onClick={() => setIsFinishing(false)}
                    className="py-5 bg-slate-100 text-slate-600 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all"
                  >
                    Go Back
                  </button>
                  <button 
  onClick={() => {

    setIsFinishing(false);

    stopListening();

    cancelSpeak();

    navigate('/analytics');

  }}

  className="py-5 bg-emerald-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-emerald-700 transition-all shadow-emerald-200"
>
  Submit Exam
</button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
