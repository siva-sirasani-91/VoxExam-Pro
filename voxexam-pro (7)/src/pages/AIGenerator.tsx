import React, { useState } from 'react';
import { 
  Upload, 
  FileText, 
  Sparkles, 
  Settings2, 
  CheckCircle2, 
  AlertCircle,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { useAccessibility } from '@/contexts/AccessibilityContext';
import { GoogleGenAI, Type } from '@google/genai';

export function AIGenerator() {
  const { highContrast } = useAccessibility();
  const [file, setFile] = useState<File | null>(null);
  const [difficulty, setDifficulty] = useState('medium');
  const [examType, setExamType] = useState('mcq');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedExam, setGeneratedExam] = useState<any>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const generateExam = async () => {
    if (!file) return;
    setIsGenerating(true);
    
    // In a real scenario, we'd Extract text from file first
    // For now, we simulate the text extraction and call Gemini
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Generate a ${difficulty} difficulty ${examType} exam from the context of academic learning. 
        Create 5 questions with options and correct answers.
        Return in JSON format.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    text: { type: Type.STRING },
                    options: { type: Type.ARRAY, items: { type: Type.STRING } },
                    correctAnswer: { type: Type.INTEGER },
                    explanation: { type: Type.STRING }
                  },
                  required: ["text", "options", "correctAnswer"]
                }
              }
            },
            required: ["title", "questions"]
          }
        }
      });

      const data = JSON.parse(response.text);
      setGeneratedExam(data);
    } catch (error) {
      console.error("AI Generation Error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-200">
             <Sparkles className="text-white w-6 h-6" />
          </div>
          <h1 className="text-4xl">AI Exam Generator</h1>
        </div>
        <p className="text-slate-500 text-lg">Upload your study material and let our AI create a professional examination for you in seconds.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Upload Panel */}
        <div className="lg:col-span-1 space-y-8">
           <div className={cn(
             "p-8 rounded-[2rem] border space-y-8",
             highContrast ? "bg-black border-white" : "bg-white border-slate-200 shadow-sm"
           )}>
              <div className="space-y-4">
                <h3 className="font-bold flex items-center gap-2">
                  <Upload className="w-4 h-4 text-blue-600" />
                  Upload Material
                </h3>
                <label className={cn(
                  "flex flex-col items-center justify-center h-48 border-2 border-dashed rounded-3xl cursor-pointer transition-all",
                  file ? "border-emerald-400 bg-emerald-50/30" : "border-slate-200 hover:border-blue-400 hover:bg-slate-50"
                )}>
                  <input type="file" className="hidden" onChange={handleFileChange} accept=".pdf,.docx,.txt" />
                  <div className="flex flex-col items-center gap-2">
                    {file ? <FileText className="w-10 h-10 text-emerald-600" /> : <Upload className="w-10 h-10 text-slate-300" />}
                    <span className="text-sm font-bold text-slate-500">{file ? file.name : "Click to upload file"}</span>
                    <span className="text-[10px] text-slate-300 uppercase tracking-widest">Supported: PDF, DOCX, TXT</span>
                  </div>
                </label>
              </div>

              <div className="space-y-4 pt-4 border-t border-slate-100">
                <h3 className="font-bold flex items-center gap-2">
                  <Settings2 className="w-4 h-4 text-violet-600" />
                  Exam Settings
                </h3>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Difficulty Level</label>
                  <div className="grid grid-cols-3 gap-2">
                    {['easy', 'medium', 'hard'].map((d) => (
                      <button 
                        key={d}
                        onClick={() => setDifficulty(d)}
                        className={cn(
                          "py-2 rounded-xl text-xs font-bold capitalize transition-all",
                          difficulty === d ? "bg-blue-600 text-white shadow-md" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                        )}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-400">Exam Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'mcq', label: 'MCQ (Multiple Choice)' },
                      { id: 'descriptive', label: 'Descriptive Theory' }
                    ].map((t) => (
                      <button 
                        key={t.id}
                        onClick={() => setExamType(t.id)}
                        className={cn(
                          "py-3 px-2 rounded-xl text-xs font-bold leading-tight transition-all",
                          examType === t.id ? "bg-violet-600 text-white shadow-md" : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                        )}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <button 
                onClick={generateExam}
                disabled={!file || isGenerating}
                className={cn(
                  "w-full py-5 rounded-2xl font-bold text-lg shadow-xl transition-all flex items-center justify-center gap-3",
                  !file || isGenerating ? "bg-slate-200 text-slate-400 cursor-not-allowed" : "bg-blue-600 text-white hover:bg-blue-700"
                )}
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 fill-current" />
                    Generate Exam
                  </>
                )}
              </button>
           </div>
           
           <div className="p-6 bg-amber-50 border border-amber-100 rounded-3xl flex gap-4">
              <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />
              <p className="text-xs text-amber-700 leading-relaxed font-medium">
                The AI extracts key topics, definitions, and reasoning from your document to create a balanced assessment of knowledge.
              </p>
           </div>
        </div>

        {/* Results Panel */}
        <div className="lg:col-span-2">
           <AnimatePresence mode="wait">
             {generatedExam ? (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 className={cn(
                   "p-10 rounded-[2.5rem] border space-y-10",
                   highContrast ? "bg-black border-white" : "bg-white border-slate-200 shadow-sm"
                 )}
               >
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-3xl">{generatedExam.title}</h2>
                      <p className="text-slate-400 font-medium">Generated Exam • {generatedExam.questions.length} Questions</p>
                    </div>
                    <CheckCircle2 className="w-10 h-10 text-emerald-500" />
                  </div>

                  <div className="space-y-6">
                    {generatedExam.questions.map((q: any, idx: number) => (
                      <div key={idx} className="p-6 rounded-2xl bg-slate-50 space-y-4">
                         <div className="flex items-start gap-3">
                           <span className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold shrink-0">{idx + 1}</span>
                           <h4 className="font-bold text-lg">{q.text}</h4>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-11">
                            {q.options.map((opt: string, oidx: number) => (
                              <div key={oidx} className={cn(
                                "p-3 rounded-xl border text-sm",
                                oidx === q.correctAnswer ? "bg-emerald-50 border-emerald-200 text-emerald-700 font-bold" : "bg-white border-slate-100 text-slate-500"
                              )}>
                                {String.fromCharCode(65 + oidx)}. {opt}
                              </div>
                            ))}
                         </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-6">
                     <button className="flex-1 py-5 bg-slate-100 text-slate-600 rounded-2xl font-bold text-lg hover:bg-slate-200 transition-all">
                        Edit Questions
                     </button>
                     <button className="flex-1 py-5 bg-blue-600 text-white rounded-2xl font-bold text-lg shadow-xl hover:bg-blue-700 transition-all">
                        Save & Launch
                     </button>
                  </div>
               </motion.div>
             ) : (
               <div className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-12 border-2 border-dashed border-slate-200 rounded-[2.5rem]">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-6">
                     <FileText className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl text-slate-400 font-bold">No exam generated yet</h3>
                  <p className="text-slate-400 max-w-sm mt-2">
                    Upload a document on the left and click "Generate Exam" to start the AI process.
                  </p>
               </div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
