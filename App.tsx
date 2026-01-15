
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CustomerList from './components/CustomerList';
import AIServiceView from './components/AIServiceView';
import Reports from './components/Reports';
import { AppState, SummaryStats, Customer, Transaction } from './types';

const INITIAL_CUSTOMERS: Customer[] = [
  { id: '1', name: 'أحمد محمود', phone: '0501234567', totalDebt: 1250, lastTransactionDate: '2023-10-25', status: 'active' },
  { id: '2', name: 'شركة التوحيد', phone: '0129988776', totalDebt: 8400, lastTransactionDate: '2023-09-15', status: 'overdue' },
  { id: '3', name: 'بقالة السعادة', phone: '0551122334', totalDebt: 0, lastTransactionDate: '2023-11-01', status: 'paid' },
];

const App: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('rasidi_customers');
    return saved ? JSON.parse(saved) : INITIAL_CUSTOMERS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('rasidi_transactions');
    return saved ? JSON.parse(saved) : [];
  });

  const [state, setState] = useState<AppState>({
    currentView: 'dashboard',
    isDarkMode: window.matchMedia('(prefers-color-scheme: dark)').matches,
    customers: [],
    transactions: [],
  });

  useEffect(() => {
    localStorage.setItem('rasidi_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('rasidi_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const stats: SummaryStats = {
    totalDebts: customers.reduce((acc, c) => acc + c.totalDebt, 0),
    totalCollected: transactions.filter(t => t.type === 'payment').reduce((acc, t) => acc + t.amount, 0),
    activeCustomers: customers.length,
    overdueAmount: customers.filter(c => c.status === 'overdue').reduce((acc, c) => acc + c.totalDebt, 0)
  };

  const addCustomer = (name: string, phone: string) => {
    if (!name || !phone) return;
    const newCustomer: Customer = {
      id: Date.now().toString(),
      name,
      phone,
      totalDebt: 0,
      lastTransactionDate: new Date().toISOString(),
      status: 'active'
    };
    setCustomers(prev => [...prev, newCustomer]);
  };

  const addTransaction = (customerId: string, amount: number, type: 'debt' | 'payment', note: string) => {
    if (!amount || amount <= 0) return;
    
    const newTrans: Transaction = {
      id: Date.now().toString(),
      customerId,
      amount,
      type,
      note,
      date: new Date().toISOString()
    };

    setTransactions(prev => [newTrans, ...prev]);

    setCustomers(prev => prev.map(c => {
      if (c.id === customerId) {
        const newDebt = type === 'debt' ? c.totalDebt + amount : c.totalDebt - amount;
        return {
          ...c,
          totalDebt: Math.max(0, newDebt),
          lastTransactionDate: newTrans.date,
          status: newDebt <= 0 ? 'paid' : (newDebt > 5000 ? 'overdue' : 'active')
        };
      }
      return c;
    }));
  };

  const toggleDarkMode = () => {
    setState(prev => ({ ...prev, isDarkMode: !prev.isDarkMode }));
  };

  const setView = (view: AppState['currentView']) => {
    setState(prev => ({ ...prev, currentView: view }));
  };

  const renderView = () => {
    switch (state.currentView) {
      case 'dashboard':
        return <Dashboard stats={stats} />;
      case 'customers':
        return <CustomerList 
                  customers={customers} 
                  onAddCustomer={addCustomer} 
                  onAddTransaction={addTransaction} 
               />;
      case 'reports':
        return <Reports customers={customers} transactions={transactions} stats={stats} />;
      case 'ai':
        return <AIServiceView />;
      case 'settings':
        return (
          <div className="space-y-8 animate-slide">
            <h2 className="text-3xl font-black">الإعدادات والاشتراك</h2>
            
            <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-8 border dark:border-gray-800 shadow-sm">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
                    <div className="text-center md:text-right">
                        <h3 className="font-black text-2xl">باقة "رصيدي برو"</h3>
                        <p className="text-gray-400 font-bold mt-1">تفعيل كامل لميزات الذكاء الاصطناعي والمزامنة السحابية</p>
                    </div>
                    <div className="flex gap-4">
                        <button className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black shadow-lg shadow-indigo-500/20">تجديد الاشتراك</button>
                        <button className="bg-gray-100 dark:bg-gray-700 px-8 py-3.5 rounded-2xl font-bold">التفاصيل</button>
                    </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl group">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center text-indigo-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
                            </div>
                            <span className="font-black">المظهر الليلي</span>
                        </div>
                        <button 
                            onClick={toggleDarkMode}
                            className={`w-14 h-8 rounded-full transition-all relative p-1 ${state.isDarkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}
                        >
                            <div className={`w-6 h-6 bg-white rounded-full transition-transform shadow-md ${state.isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
                        </button>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl group">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl flex items-center justify-center text-emerald-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
                            </div>
                            <span className="font-black">النسخ الاحتياطي</span>
                        </div>
                        <span className="bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">تلقائي</span>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl group">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center text-indigo-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                            </div>
                            <span className="font-black">تعدد المستخدمين</span>
                        </div>
                        <span className="text-gray-400 text-xs font-bold">مدير واحد فقط</span>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gray-50 dark:bg-gray-900/50 rounded-3xl group">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-orange-50 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center text-orange-600">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>
                            </div>
                            <span className="font-black">نقاط رصيدي</span>
                        </div>
                        <span className="font-black text-orange-600">٢,٤٥٠ نقطة</span>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-[2.5rem] p-10 border border-rose-100 dark:border-rose-900/30 text-center">
                <h4 className="text-xl font-black text-rose-500 mb-2">منطقة الخطر</h4>
                <p className="text-gray-400 font-bold mb-8">حذف كافة البيانات سيعيد التطبيق لحالته الأصلية ولن تتمكن من استعادتها.</p>
                <button 
                    onClick={() => { if(confirm('هل أنت متأكد من مسح كافة بياناتك؟')){ localStorage.clear(); window.location.reload(); } }}
                    className="px-10 py-4 bg-rose-50 dark:bg-rose-900/20 text-rose-600 rounded-2xl font-black hover:bg-rose-600 hover:text-white transition-all"
                >مسح كافة البيانات نهائياً</button>
            </div>
          </div>
        );
      default:
        return <Dashboard stats={stats} />;
    }
  };

  return (
    <Layout 
      activeView={state.currentView} 
      onViewChange={setView} 
      isDarkMode={state.isDarkMode}
    >
      {renderView()}
    </Layout>
  );
};

export default App;
