
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';

const AIServiceView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!query) return;
    setLoading(true);
    setResponse('');
    try {
      const result = await geminiService.analyzeBusiness({ 
        user_query: query, 
        current_context: "إجمالي الديون القائمة: 145,000 ر.س، نسبة التحصيل الأسبوعي: 72%، أكبر مديونية: 24,000 ر.س (شركة الأفق)، عدد العملاء المتعثرين: 4" 
      });
      setResponse(result || "عذراً، المحرك التحليلي يواجه ضغطاً حالياً. يرجى المحاولة بعد قليل.");
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "توقع مخاطر السيولة للشهر القادم",
    "تحليل سلوك السداد لعملاء الجملة",
    "كيف يمكنني تحسين دورة رأس المال؟",
    "صياغة خطاب رسمي لمطالبة قضائية"
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 animate-reveal">
      {/* AI Hero Banner */}
      <div className="premium-card pro-gradient rounded-[4rem] p-16 text-white shadow-2xl relative overflow-hidden group">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
          <div className="w-40 h-40 bg-white/20 rounded-[3rem] backdrop-blur-xl flex items-center justify-center shrink-0 shadow-2xl animate-pulse">
             <svg className="w-20 h-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
          </div>
          <div className="text-center md:text-right">
            <div className="inline-block px-4 py-1.5 bg-white/20 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-6">المحرك التحليلي Gemini 3.0</div>
            <h2 className="text-5xl font-[1000] mb-6 tracking-tighter">مساعد رصيدي برو الذكي</h2>
            <p className="text-indigo-100 text-xl opacity-90 leading-relaxed font-bold max-w-2xl">
              منصة تحليلية متكاملة تفهم أرقامك، تتنبأ بمخاطر الائتمان، وتساعدك في اتخاذ قرارات مالية مبنية على البيانات والذكاء الاصطناعي.
            </p>
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-white/10 rounded-full blur-[120px]" />
      </div>

      {/* Interaction Surface */}
      <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] shadow-xl border dark:border-white/5 p-12 overflow-hidden relative">
        <div className="mb-12">
            <p className="text-[11px] font-[900] text-slate-400 mb-6 uppercase tracking-[0.3em] text-center">محاور استشارية مقترحة</p>
            <div className="flex flex-wrap justify-center gap-4">
                {suggestions.map((s, idx) => (
                    <button 
                        key={idx}
                        onClick={() => setQuery(s)}
                        className="px-6 py-3 bg-slate-50 dark:bg-white/5 text-indigo-600 dark:text-indigo-400 rounded-2xl text-xs font-black border border-slate-200 dark:border-white/10 hover:bg-indigo-600 hover:text-white hover:scale-105 transition-all"
                    >
                        {s}
                    </button>
                ))}
            </div>
        </div>

        <div className="relative group">
            <textarea
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="اسأل رصيدي برو عن أي تحليل مالي لمتجرك..."
                className="w-full bg-slate-50 dark:bg-slate-800/50 border-3 border-transparent focus:border-indigo-600 rounded-[2.5rem] p-10 min-h-[220px] text-xl font-bold transition-all custom-scrollbar outline-none shadow-inner"
            />
            <button
                onClick={handleAsk}
                disabled={loading || !query}
                className={`absolute bottom-8 left-8 px-12 py-5 pro-gradient text-white rounded-[1.75rem] font-[1000] shadow-2xl shadow-indigo-600/30 transition-all ${
                    loading || !query ? 'opacity-50 cursor-not-allowed scale-95' : 'hover:scale-[1.05] active:scale-95'
                }`}
            >
                {loading ? (
                    <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>جاري المعالجة...</span>
                    </div>
                ) : (
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                    <span>طلب التحليل</span>
                  </div>
                )}
            </button>
        </div>

        {/* Dynamic Response Box */}
        {response && (
            <div className="mt-16 p-12 bg-slate-50 dark:bg-white/5 rounded-[3.5rem] border-r-[12px] border-indigo-600 animate-in fade-in slide-in-from-bottom-10 duration-700 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 pro-gradient opacity-5 rounded-full blur-3xl" />
                <div className="flex items-center gap-5 mb-10 relative z-10">
                    <div className="w-14 h-14 pro-gradient rounded-[1.25rem] flex items-center justify-center text-white shadow-xl shadow-indigo-600/20">
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                    </div>
                    <div>
                      <h3 className="font-[1000] text-3xl text-slate-900 dark:text-white">التقرير التحليلي المولد</h3>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">بواسطة مساعد رصيدي برو • اليوم {new Date().toLocaleDateString('ar-SA')}</p>
                    </div>
                </div>
                <div className="prose dark:prose-invert max-w-none text-slate-700 dark:text-slate-300 leading-[1.8] space-y-6 text-xl font-bold relative z-10">
                    {response.split('\n').map((line, i) => (
                        <p key={i} className="animate-reveal" style={{ animationDelay: `${i * 100}ms` }}>{line}</p>
                    ))}
                </div>
                <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/10 flex flex-wrap gap-8 relative z-10">
                    <button className="flex items-center gap-3 text-xs font-[900] text-slate-400 hover:text-indigo-600 transition-colors uppercase tracking-widest">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>
                        أرشفة التقرير
                    </button>
                    <button className="flex items-center gap-3 text-xs font-[900] text-slate-400 hover:text-emerald-500 transition-colors uppercase tracking-widest">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" /></svg>
                        مشاركة آمنة
                    </button>
                    <button className="flex items-center gap-3 text-xs font-[900] text-slate-400 hover:text-rose-500 transition-colors uppercase tracking-widest mr-auto">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                        حذف
                    </button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

export default AIServiceView;
