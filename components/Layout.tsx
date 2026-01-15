
import React from 'react';
import { ICONS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeView: string;
  onViewChange: (view: any) => void;
  isDarkMode: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, onViewChange, isDarkMode }) => {
  const navItems = [
    { id: 'dashboard', label: 'لوحة القيادة', icon: ICONS.Dashboard },
    { id: 'customers', label: 'الشركاء والعملاء', icon: ICONS.Customers },
    { id: 'reports', label: 'التقارير التحليلية', icon: ICONS.Reports },
    { id: 'ai', label: 'الذكاء المالي', icon: ICONS.AI },
    { id: 'settings', label: 'الإعدادات المتقدمة', icon: ICONS.Settings },
  ];

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? 'dark' : ''}`}>
      {/* Premium Header */}
      <header className="sticky top-0 z-[100] pro-glass border-b dark:border-white/5 px-8 py-4 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <div className="pro-gradient p-3 rounded-2xl text-white shadow-2xl shadow-indigo-500/40 transform -rotate-3 hover:rotate-0 transition-transform duration-500 cursor-pointer">
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" />
            </svg>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-[900] tracking-tight text-indigo-600 dark:text-indigo-400">رصيدي</h1>
              <span className="text-[10px] font-black bg-indigo-600 text-white px-2 py-0.5 rounded-md uppercase tracking-tighter">PRO</span>
            </div>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none mt-0.5">منصة المحاسبة الذكية</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
            <div className="hidden lg:flex items-center gap-4 px-4 py-2 rounded-2xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold text-slate-400 uppercase">حالة المزامنة</span>
                <span className="text-xs font-black text-emerald-500">سحابي نشط</span>
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.5)] animate-pulse" />
            </div>
            
            <button className="relative group">
              <div className="w-11 h-11 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-500 dark:text-slate-400 group-hover:scale-110 transition-all shadow-sm">
                 <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              </div>
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-black border-2 border-white dark:border-slate-900 rounded-lg flex items-center justify-center">2</span>
            </button>
        </div>
      </header>

      {/* Main Structural Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sleek Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-80 pro-glass border-l dark:border-white/5 p-8 space-y-3 overflow-y-auto custom-scrollbar">
          <p className="text-[10px] font-black text-slate-400 px-4 py-2 uppercase tracking-[0.2em] mb-4">نظام الملاحة الرئيسي</p>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`group flex items-center justify-between px-5 py-4 rounded-[1.25rem] transition-all duration-500 ${
                activeView === item.id
                  ? 'text-white pro-gradient shadow-2xl shadow-indigo-500/30 scale-[1.03] font-bold'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <span className={`transition-transform duration-500 group-hover:scale-125 ${activeView === item.id ? 'text-white' : 'text-slate-400 group-hover:text-indigo-500'}`}><item.icon /></span>
                <span className="text-[15px] font-bold">{item.label}</span>
              </div>
              {activeView === item.id && (
                <div className="w-1.5 h-1.5 rounded-full bg-white shadow-lg" />
              )}
            </button>
          ))}

          <div className="mt-12 p-6 rounded-[2rem] bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-500/20 relative overflow-hidden group">
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-indigo-600/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-1000" />
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                 <div className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                 <h4 className="font-black text-indigo-900 dark:text-indigo-100 text-xs">ترقية الاشتراك</h4>
              </div>
              <p className="text-[11px] text-indigo-600/80 dark:text-indigo-300/80 font-bold mb-4 leading-relaxed">باقي 12 يوماً على تجربة "رصيدي برو" المجانية.</p>
              <button className="w-full py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/20">تفعيل الاشتراك الكامل</button>
            </div>
          </div>
        </aside>

        {/* Dynamic Canvas */}
        <main className="flex-1 overflow-y-auto custom-scrollbar bg-[#F8FAFC] dark:bg-[#020617] relative">
          <div className="max-w-7xl mx-auto p-6 md:p-12 pb-32 md:pb-12">
            {children}
          </div>
        </main>
      </div>

      {/* Futuristic Mobile Bottom Dock */}
      <nav className="fixed bottom-6 left-6 right-6 md:hidden glass-morphism dark:bg-slate-900/90 border border-white/20 dark:border-white/5 z-[150] rounded-[2rem] shadow-2xl p-2">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`flex flex-col items-center justify-center gap-1 w-full h-full transition-all relative ${
                activeView === item.id ? 'text-indigo-600' : 'text-slate-400'
              }`}
            >
              {activeView === item.id && (
                <div className="absolute -top-1 w-8 h-1 bg-indigo-600 rounded-full" />
              )}
              <div className={`p-2.5 rounded-2xl transition-all duration-500 ${activeView === item.id ? 'bg-indigo-100 dark:bg-indigo-900/30 scale-110' : 'hover:bg-slate-100 dark:hover:bg-white/5'}`}>
                <item.icon />
              </div>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
};

export default Layout;
