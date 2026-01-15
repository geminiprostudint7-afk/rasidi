
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { SummaryStats } from '../types';

const weeklyData = [
  { name: 'السبت', sales: 4200, collection: 3100 },
  { name: 'الأحد', sales: 3800, collection: 4200 },
  { name: 'الاثنين', sales: 5500, collection: 3900 },
  { name: 'الثلاثاء', sales: 3000, collection: 5100 },
  { name: 'الأربعاء', sales: 2500, collection: 2800 },
  { name: 'الخميس', sales: 4800, collection: 4600 },
  { name: 'الجمعة', sales: 6200, collection: 5800 },
];

interface DashboardProps {
  stats: SummaryStats;
}

const Dashboard: React.FC<DashboardProps> = ({ stats }) => {
  return (
    <div className="space-y-10 animate-reveal">
      {/* Dynamic Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-end gap-4">
        <div>
          <h2 className="text-4xl font-[900] tracking-tight text-slate-900 dark:text-white">نظرة عامة على الأعمال</h2>
          <p className="text-slate-500 dark:text-slate-400 font-bold mt-2">تحليل فوري للأداء المالي ومؤشرات السيولة.</p>
        </div>
        <div className="flex gap-2 p-1.5 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border dark:border-white/5">
            <button className="px-5 py-2 text-xs font-black bg-slate-100 dark:bg-white/10 rounded-xl">اليوم</button>
            <button className="px-5 py-2 text-xs font-black text-slate-400">هذا الأسبوع</button>
        </div>
      </div>

      {/* Bento Grid Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Critical Debt Card */}
        <div className="premium-card pro-gradient rounded-[2.5rem] p-8 text-white shadow-2xl shadow-indigo-500/20 group">
            <div className="flex justify-between items-start mb-10">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="text-[10px] font-black bg-white/20 px-3 py-1 rounded-full uppercase tracking-widest">إجمالي الديون</span>
            </div>
            <p className="text-5xl font-black mb-2 leading-none">{stats.totalDebts.toLocaleString()}</p>
            <p className="text-sm font-bold opacity-70 mb-6">ريال سعودي معلق</p>
            <div className="flex items-center gap-2 text-xs bg-emerald-400/20 text-emerald-200 w-fit px-3 py-1.5 rounded-xl border border-emerald-400/20">
                <span className="font-black">↑ 8.2%</span>
                <span className="opacity-70">عن الأسبوع الماضي</span>
            </div>
        </div>

        {/* Collection Efficiency */}
        <div className="premium-card bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 shadow-sm border dark:border-white/5 group">
             <div className="flex justify-between items-start mb-10">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-500/10 rounded-2xl text-emerald-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">كفاءة التحصيل</span>
            </div>
             <p className="text-5xl font-black text-emerald-600 dark:text-emerald-400 mb-2 leading-none">{( (stats.totalCollected / (stats.totalDebts + stats.totalCollected || 1)) * 100 ).toFixed(1)}%</p>
             <p className="text-sm font-bold text-slate-400 mb-6">نسبة تحصيل السيولة</p>
             <div className="w-full bg-slate-100 dark:bg-white/5 h-2.5 rounded-full overflow-hidden mb-2">
                <div className="pro-gradient h-full transition-all duration-1000" style={{ width: `${( (stats.totalCollected / (stats.totalDebts + stats.totalCollected || 1)) * 100 )}%` }} />
             </div>
        </div>

        {/* Active Partners */}
        <div className="premium-card bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 shadow-sm border dark:border-white/5">
             <div className="flex justify-between items-start mb-10">
              <div className="p-3 bg-indigo-50 dark:bg-indigo-500/10 rounded-2xl text-indigo-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">الشركاء النشطون</span>
            </div>
             <p className="text-5xl font-black text-slate-900 dark:text-white mb-2 leading-none">{stats.activeCustomers}</p>
             <p className="text-sm font-bold text-slate-400 mb-6">عميل لديهم أرصدة مفتوحة</p>
             <div className="flex -space-x-4">
                {[1,2,3,4,5].map(i => (
                    <div key={i} className="w-10 h-10 rounded-2xl ring-4 ring-white dark:ring-slate-800 bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-[10px] font-black text-slate-500 border border-white/20">
                        {String.fromCharCode(64 + i)}
                    </div>
                ))}
                <div className="w-10 h-10 rounded-2xl ring-4 ring-white dark:ring-slate-800 bg-indigo-600 flex items-center justify-center text-[10px] font-black text-white">+3</div>
             </div>
        </div>

        {/* Overdue Alert Card */}
        <div className="premium-card bg-white dark:bg-slate-800 rounded-[2.5rem] p-8 shadow-sm border border-rose-100 dark:border-rose-500/20 group">
             <div className="flex justify-between items-start mb-10">
              <div className="p-3 bg-rose-50 dark:bg-rose-500/10 rounded-2xl text-rose-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">ديون حرجة</span>
            </div>
             <p className="text-5xl font-black text-rose-500 mb-2 leading-none">{stats.overdueAmount.toLocaleString()}</p>
             <p className="text-sm font-bold text-slate-400 mb-6">متأخرات تجاوزت 30 يوماً</p>
             <button className="w-full py-3 bg-rose-500 text-white rounded-[1.25rem] font-black text-xs hover:bg-rose-600 transition-colors shadow-lg shadow-rose-500/20">تحرك فوري للتحصيل</button>
        </div>
      </div>

      {/* Analytics Visualization Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Deep Analysis Chart */}
        <div className="lg:col-span-2 premium-card bg-white dark:bg-slate-800 rounded-[3rem] p-10 shadow-sm border dark:border-white/5">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
            <div>
                <h3 className="font-black text-2xl">السيولة المتدفقة</h3>
                <p className="text-sm text-slate-400 font-bold mt-1">مقارنة أداء المبيعات الآجلة مقابل التحصيل الفعلي</p>
            </div>
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-indigo-600" />
                    <span className="text-xs font-black text-slate-500">المبيعات الآجلة</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    <span className="text-xs font-black text-slate-500">التحصيلات</span>
                </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCollection" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" opacity={0.2} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94A3B8', fontWeight: 700}} dy={15} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94A3B8'}} hide />
                <Tooltip 
                    contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.15)', background: '#fff', padding: '16px' }}
                    itemStyle={{ fontWeight: 'black', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="sales" stroke="#6366f1" strokeWidth={5} fillOpacity={1} fill="url(#colorSales)" />
                <Area type="monotone" dataKey="collection" stroke="#10b981" strokeWidth={5} fillOpacity={1} fill="url(#colorCollection)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Predictor & Smart Actions */}
        <div className="space-y-8">
            <div className="premium-card pro-gradient rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl -mr-20 -mt-20" />
                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-md">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" /></svg>
                        </div>
                        <h3 className="font-black text-xl">توقعات الذكاء المالي</h3>
                    </div>
                    <p className="text-sm text-indigo-100 leading-relaxed font-bold mb-8">
                        بناءً على وتيرة التحصيل الحالية، نتوقع تحصيل مبلغ <span className="text-xl text-white">12,450 ر.س</span> خلال الـ 10 أيام القادمة. هناك مخاطرة بنسبة 5% في تأخر "شركة التوحيد".
                    </p>
                    <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black text-xs hover:scale-105 active:scale-95 transition-all">
                        بدء استشارة "رصيدي برو"
                    </button>
                </div>
            </div>

            <div className="premium-card bg-white dark:bg-slate-800 rounded-[3rem] p-10 shadow-sm border dark:border-white/5">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="font-black text-xl">التحركات الأخيرة</h3>
                    <button className="w-8 h-8 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center">
                        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" /></svg>
                    </button>
                </div>
                <div className="space-y-6">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="flex items-center gap-5">
                            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-inner ${i % 2 === 0 ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10' : 'bg-rose-50 text-rose-600 dark:bg-rose-500/10'}`}>
                                {i % 2 === 0 ? (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                                ) : (
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                                )}
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-black">شركة التوريد العالمية</p>
                                <p className="text-[10px] text-slate-400 font-bold">منذ {i * 15} دقيقة • تسجيل دفعة</p>
                            </div>
                            <p className={`text-sm font-[900] ${i % 2 === 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {i % 2 === 0 ? '+' : '-'}{i * 240} ر.س
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
