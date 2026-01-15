
import React, { useState } from 'react';
import { Customer, Transaction } from '../types';
import { geminiService } from '../services/geminiService';

interface CustomerListProps {
  customers: Customer[];
  onAddCustomer: (name: string, phone: string) => void;
  onAddTransaction: (customerId: string, amount: number, type: 'debt' | 'payment', note: string) => void;
}

const CustomerList: React.FC<CustomerListProps> = ({ customers, onAddCustomer, onAddTransaction }) => {
  const [search, setSearch] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showTransModal, setShowTransModal] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  
  const [transAmount, setTransAmount] = useState('');
  const [transNote, setTransNote] = useState('');
  const [transType, setTransType] = useState<'debt' | 'payment'>('debt');

  const filtered = customers.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search));

  const handleWhatsApp = async (customer: Customer) => {
    const message = await geminiService.generateDebtReminder(customer.name, customer.totalDebt);
    const url = `https://wa.me/${customer.phone}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-10 animate-reveal">
      <div className="flex flex-col lg:flex-row gap-8 items-end justify-between">
        <div>
            <h2 className="text-4xl font-[900] tracking-tight text-slate-900 dark:text-white">إدارة الشركاء والعملاء</h2>
            <p className="text-slate-500 font-bold mt-2">تتبع المديونيات، العلاقات التجارية، وسجل الائتمان.</p>
        </div>
        <div className="flex gap-4 w-full lg:w-auto">
          <div className="relative flex-1 lg:w-[500px]">
            <input
              type="text"
              placeholder="البحث بالاسم، رقم الهاتف، أو المديونية..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 border-none rounded-[1.75rem] px-16 py-5 shadow-sm focus:ring-4 focus:ring-indigo-500/10 transition-all text-[15px] font-bold"
            />
            <svg className="absolute right-6 top-5.5 w-6 h-6 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <button 
            onClick={() => setShowAddModal(true)}
            className="pro-gradient text-white px-10 py-5 rounded-[1.75rem] font-black shadow-2xl shadow-indigo-500/30 hover:scale-[1.03] active:scale-95 transition-all flex items-center gap-3 whitespace-nowrap"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
            إضافة شريك
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filtered.length > 0 ? filtered.map(customer => (
          <div key={customer.id} className="premium-card bg-white dark:bg-slate-800 rounded-[3rem] p-10 shadow-sm border border-transparent dark:border-white/5 hover:border-indigo-500/30 transition-all group overflow-hidden">
            <div className="flex justify-between items-start mb-8">
              <div className="flex items-center gap-5">
                <div className="w-16 h-16 bg-slate-50 dark:bg-slate-700 rounded-[1.5rem] flex items-center justify-center font-[900] text-3xl text-indigo-600 shadow-inner group-hover:pro-gradient group-hover:text-white transition-all duration-500">
                  {customer.name[0]}
                </div>
                <div>
                  <h4 className="font-[900] text-2xl text-slate-900 dark:text-white">{customer.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <p className="text-xs text-slate-400 font-bold tracking-wide uppercase">{customer.phone}</p>
                  </div>
                </div>
              </div>
              <div className={`px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest ${
                customer.status === 'overdue' ? 'bg-rose-50 text-rose-600 dark:bg-rose-500/10' : 
                customer.status === 'paid' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10' : 'bg-blue-50 text-blue-600 dark:bg-blue-500/10'
              }`}>
                {customer.status === 'overdue' ? 'متعثر' : customer.status === 'paid' ? 'مكتمل' : 'نشط تجارياً'}
              </div>
            </div>
            
            <div className="space-y-8">
                <div className="p-6 bg-slate-50 dark:bg-white/5 rounded-[2rem] border border-slate-100 dark:border-white/5 group-hover:border-indigo-100 dark:group-hover:border-indigo-500/20 transition-colors">
                    <p className="text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">إجمالي الرصيد القائم</p>
                    <p className={`text-4xl font-[900] ${customer.totalDebt > 0 ? 'text-rose-500' : 'text-emerald-500'}`}>
                        {customer.totalDebt.toLocaleString()} <span className="text-sm font-bold opacity-40">ريال</span>
                    </p>
                </div>
                
                <div className="flex gap-4">
                    <button 
                        onClick={() => handleWhatsApp(customer)}
                        className="flex-1 flex items-center justify-center gap-3 py-4.5 bg-white dark:bg-slate-700 rounded-2xl text-slate-500 font-black text-xs hover:bg-indigo-50 hover:text-indigo-600 transition-all border border-slate-200 dark:border-white/5 shadow-sm"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                        مطالبة
                    </button>
                    <button 
                        onClick={() => setShowTransModal(customer.id)}
                        className="flex-1 flex items-center justify-center gap-3 py-4.5 pro-gradient text-white rounded-2xl font-black text-xs shadow-xl shadow-indigo-600/20 hover:scale-[1.03] active:scale-95 transition-all"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
                        إجراء مالي
                    </button>
                </div>
            </div>
          </div>
        )) : (
            <div className="col-span-full py-32 text-center animate-reveal">
                <div className="w-32 h-32 pro-gradient rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-indigo-500/20 opacity-30 transform rotate-12">
                    <svg className="w-14 h-14 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                </div>
                <h3 className="text-3xl font-[900] text-slate-300">لم يتم العثور على سجلات مطابقة</h3>
                <p className="text-slate-400 font-bold mt-2">تأكد من كتابة الاسم أو الرقم بشكل صحيح أو أضف شريكاً جديداً.</p>
            </div>
        )}
      </div>

      {/* Modern High-End Modals */}
      {showAddModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-xl animate-in fade-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] w-full max-w-xl p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 pro-gradient opacity-10 rounded-full blur-[100px] -mr-32 -mt-32" />
            <h3 className="text-4xl font-[900] mb-4">تعريف شريك جديد</h3>
            <p className="text-slate-500 font-bold mb-10">إضافة عميل أو مورد جديد إلى قاعدة البيانات السحابية.</p>
            <div className="space-y-8">
              <div className="group">
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">الاسم التجاري / الكامل</label>
                <input type="text" value={newName} onChange={e => setNewName(e.target.value)} className="w-full p-6 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-bold text-lg" placeholder="مثلاً: شركة التوريد الحديثة..." />
              </div>
              <div className="group">
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">رقم الهاتف الفعال</label>
                <input type="tel" value={newPhone} onChange={e => setNewPhone(e.target.value)} className="w-full p-6 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-bold text-lg text-left" placeholder="05xxxxxxxx" />
              </div>
            </div>
            <div className="flex gap-6 mt-16">
              <button 
                onClick={() => {
                  onAddCustomer(newName, newPhone);
                  setNewName(''); setNewPhone(''); setShowAddModal(false);
                }}
                disabled={!newName || !newPhone}
                className="flex-[2] pro-gradient text-white py-6 rounded-[1.75rem] font-[900] shadow-2xl shadow-indigo-600/30 hover:scale-[1.03] disabled:opacity-50 transition-all text-lg"
              >حفظ البيانات السحابية</button>
              <button onClick={() => setShowAddModal(false)} className="flex-1 bg-slate-100 dark:bg-slate-800 py-6 rounded-[1.75rem] font-black text-slate-500 hover:bg-slate-200 transition-all">إلغاء</button>
            </div>
          </div>
        </div>
      )}

      {/* Transaction Modal (Professional) */}
      {showTransModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-xl animate-in fade-in zoom-in duration-300">
          <div className="bg-white dark:bg-slate-900 rounded-[3.5rem] w-full max-w-xl p-12 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
            <h3 className="text-4xl font-[900] mb-4 text-center">توثيق معاملة</h3>
            <p className="text-slate-500 font-bold mb-10 text-center">يرجى اختيار نوع العملية وإدخال المبلغ بدقة.</p>
            <div className="space-y-10">
              <div className="flex p-2 bg-slate-100 dark:bg-slate-800 rounded-[2rem]">
                <button 
                  onClick={() => setTransType('debt')}
                  className={`flex-1 py-5 rounded-[1.5rem] text-sm font-black transition-all duration-500 ${transType === 'debt' ? 'bg-rose-500 text-white shadow-xl shadow-rose-500/30' : 'text-slate-400'}`}
                >تقييد دين (+)</button>
                <button 
                  onClick={() => setTransType('payment')}
                  className={`flex-1 py-5 rounded-[1.5rem] text-sm font-black transition-all duration-500 ${transType === 'payment' ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/30' : 'text-slate-400'}`}
                >سداد دفعة (-)</button>
              </div>
              <div className="relative py-10 border-y border-slate-100 dark:border-white/5">
                <input type="number" value={transAmount} onChange={e => setTransAmount(e.target.value)} className="w-full bg-transparent text-7xl font-[1000] text-center outline-none tracking-tighter" placeholder="0.00" autoFocus />
                <p className="text-center mt-4 text-slate-400 font-black uppercase tracking-[0.3em]">ريال سعودي</p>
              </div>
              <div>
                <label className="block text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 text-center">بيان العملية (اختياري)</label>
                <input type="text" value={transNote} onChange={e => setTransNote(e.target.value)} className="w-full p-6 rounded-[1.5rem] bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-bold text-center" placeholder="مثلاً: فاتورة رقم #442" />
              </div>
            </div>
            <div className="flex gap-6 mt-16">
              <button 
                onClick={() => {
                  if (showTransModal) onAddTransaction(showTransModal, parseFloat(transAmount), transType, transNote);
                  setTransAmount(''); setTransNote(''); setShowTransModal(null);
                }}
                disabled={!transAmount || parseFloat(transAmount) <= 0}
                className={`flex-[2] py-6 rounded-[1.75rem] font-[900] text-white shadow-2xl transition-all disabled:opacity-50 text-lg ${transType === 'debt' ? 'bg-rose-600 shadow-rose-600/30' : 'bg-emerald-600 shadow-emerald-600/30'}`}
              >تأكيد التوثيق المالي</button>
              <button onClick={() => setShowTransModal(null)} className="flex-1 bg-slate-100 dark:bg-slate-800 py-6 rounded-[1.75rem] font-black text-slate-500 hover:bg-slate-200 transition-all">إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerList;
