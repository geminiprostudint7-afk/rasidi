
export interface Customer {
  id: string;
  name: string;
  phone: string;
  totalDebt: number;
  lastTransactionDate: string;
  status: 'active' | 'overdue' | 'paid';
}

export interface Transaction {
  id: string;
  customerId: string;
  amount: number;
  type: 'debt' | 'payment';
  date: string;
  note: string;
}

export interface AppState {
  currentView: 'dashboard' | 'customers' | 'reports' | 'settings' | 'ai';
  isDarkMode: boolean;
  selectedCustomerId?: string;
  customers: Customer[];
  transactions: Transaction[];
}

export interface SummaryStats {
  totalDebts: number;
  totalCollected: number;
  activeCustomers: number;
  overdueAmount: number;
}
