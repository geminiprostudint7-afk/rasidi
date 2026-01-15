
import React from 'react';
import { Customer, Transaction, SummaryStats } from '../types';

interface ReportsProps {
  customers: Customer[];
  transactions: Transaction[];
  stats: SummaryStats;
}

const Reports: React.FC<ReportsProps> = ({ customers, transactions, stats }) => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">التقارير المالية</h2>
        <div className="flex gap-2">
            <button className="bg-white dark:bg-gray-800 p-2 rounded-xl border dark:border-gray-700 shadow-sm flex items-center gap-2 text-sm font-bold">
                <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" /></svg>
                تصدير PDF
            </button>
            <button className="bg-white dark:bg-gray-800 p-2 rounded-xl border dark:border-gray-700 shadow-sm flex items-center gap-2 text-sm font-bold">
                <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm2 10a1 1 0 10-2 0v3a1 1 0 102 0v-3zm2-3a1 1 0 011 1v5a1 1 0 11-2 0v-5a1 1 0 011-1zm4-1a1 1 0 10-2 0v7a1 1 0 102 0V8z" clipRule="evenodd" /></svg>
                تصدير Excel
            </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border dark:border-gray-700">
            <h3 className="font-bold mb-4">ملخص الأرصدة</h3>
            <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-red-50 dark:bg-red-900/10 rounded-2xl">
                    <span className="text-gray-600 dark:text-gray-400">إجمالي ديون السوق</span>
                    <span className="text-xl font-black text-red-600">{stats.totalDebts.toLocaleString()} ر.س</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-green-50 dark:bg-green-900/10 rounded-2xl">
                    <span className="text-gray-600 dark:text-gray-400">إجمالي المحصل</span>
                    <span className="text-xl font-black text-green-600">{stats.totalCollected.toLocaleString()} ر.س</span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-2xl">
                    <span className="text-gray-600 dark:text-gray-400">نسبة التحصيل</span>
                    <span className="font-bold text-indigo-600">{((stats.totalCollected / (stats.totalDebts + stats.totalCollected)) * 100 || 0).toFixed(1)}%</span>
                </div>
            </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border dark:border-gray-700">
            <h3 className="font-bold mb-4">آخر العمليات المالية</h3>
            <div className="overflow-auto max-h-[300px]">
                <table className="w-full text-right">
                    <thead className="text-xs text-gray-500 border-b dark:border-gray-700">
                        <tr>
                            <th className="pb-2">العميل</th>
                            <th className="pb-2">المبلغ</th>
                            <th className="pb-2">النوع</th>
                            <th className="pb-2 text-left">التاريخ</th>
                        </tr>
                    </thead>
                    <tbody className="text-sm">
                        {transactions.slice(0, 10).map(t => {
                            const customer = customers.find(c => c.id === t.customerId);
                            return (
                                <tr key={t.id} className="border-b dark:border-gray-700 last:border-0">
                                    <td className="py-3 font-semibold">{customer?.name || 'مجهول'}</td>
                                    <td className="py-3">{t.amount.toLocaleString()}</td>
                                    <td className="py-3">
                                        <span className={t.type === 'debt' ? 'text-red-500' : 'text-green-500'}>
                                            {t.type === 'debt' ? 'دين' : 'سداد'}
                                        </span>
                                    </td>
                                    <td className="py-3 text-left text-gray-400 text-xs">
                                        {new Date(t.date).toLocaleDateString('ar-SA')}
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
