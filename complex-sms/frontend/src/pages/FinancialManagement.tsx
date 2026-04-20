import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Wallet, Receipt, TrendingUp, AlertCircle, Search, 
  Download, Plus, Loader2 
} from 'lucide-react';

const FinancialManagement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [overview, setOverview] = useState<any>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://10.226.41.22:5000/api/finance';

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const [ovRes, txRes] = await Promise.all([
        axios.get(`${API_URL}/overview`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${API_URL}/transactions`, { headers: { Authorization: `Bearer ${token}` } })
      ]);
      setOverview(ovRes.data.data);
      setTransactions(txRes.data.data);
    } catch (err) {
      console.error('Failed to fetch finance data');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Financial Management</h1>
          <p className="text-gray-500 mt-1 font-medium">Tracking revenue and collections for <span className="text-complex-teal font-bold tracking-wide underline decoration-complex-coral">Complex Systems</span>.</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <button className="flex items-center space-x-2 px-6 py-2.5 bg-complex-teal text-white rounded-xl font-bold hover:opacity-90 shadow-lg shadow-complex-teal/20 transition-all text-sm">
            <Plus size={18} />
            <span>Create Invoice</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2.5 bg-white text-gray-700 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 shadow-sm transition-all text-sm">
            <Download size={18} />
            <span>Financial Report</span>
          </button>
        </div>
      </div>

      {/* Financial Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<TrendingUp size={24} />} 
          label="Total Revenue" 
          value={`KSh ${overview?.totalRevenue?.toLocaleString() || '0'}`} 
          color="teal" 
          loading={loading}
        />
        <StatCard 
          icon={<AlertCircle size={24} />} 
          label="Outstanding" 
          value={`KSh ${overview?.outstanding?.toLocaleString() || '0'}`} 
          color="orange" 
          loading={loading}
        />
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
          <div className="flex justify-between items-start mb-4 relative z-10">
            <div className="p-3 bg-gray-50 text-complex-dark rounded-xl">
                <Receipt size={24} />
            </div>
            <span className="text-[10px] font-black px-2 py-1 bg-blue-100 text-blue-700 rounded-full uppercase tracking-tighter">Collection</span>
          </div>
          <div className="relative z-10">
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Collection Rate</p>
            <div className="flex items-center space-x-3 mt-2">
                <div className="flex-grow bg-gray-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-complex-teal h-full transition-all duration-1000" style={{ width: `${overview?.collectionRate || 0}%` }}></div>
                </div>
                <span className="text-sm font-bold text-gray-800">{overview?.collectionRate || 0}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden border-t-4 border-complex-teal min-h-[400px]">
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">Recent Transactions</h2>
          <div className="relative max-w-sm w-full">
            <input 
              type="text" 
              placeholder="Search students, amounts..." 
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-complex-teal outline-none text-sm transition-all"
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 className="animate-spin text-complex-teal" size={40} />
              <p className="text-gray-400 font-black uppercase tracking-widest text-xs">Fetching Records...</p>
            </div>
          ) : (
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-[10px] uppercase font-bold tracking-[0.2em] border-b border-gray-100">
                  <th className="px-8 py-5">TXN ID</th>
                  <th className="px-6 py-5">Student Name</th>
                  <th className="px-6 py-5">Type</th>
                  <th className="px-6 py-5">Amount</th>
                  <th className="px-6 py-5">Date</th>
                  <th className="px-6 py-5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {transactions.map((tx: any) => (
                  <tr key={tx.id} className="hover:bg-gray-50/80 transition-all group">
                    <td className="px-8 py-6">
                      <span className="text-xs font-black text-gray-400 group-hover:text-complex-teal transition-colors tracking-widest">{tx.id.split('-').slice(-1)}</span>
                    </td>
                    <td className="px-6 py-6">
                      <p className="text-sm font-bold text-gray-800 tracking-tight">{tx.studentName || 'Student'}</p>
                    </td>
                    <td className="px-6 py-6 text-sm text-gray-600 font-medium">
                      {tx.type}
                    </td>
                    <td className="px-6 py-6 text-sm font-black text-gray-800">
                      KSh {tx.amount.toLocaleString()}
                    </td>
                    <td className="px-6 py-6 text-xs text-gray-500 font-bold uppercase tracking-wider">
                      {tx.date}
                    </td>
                    <td className="px-6 py-6 text-center">
                      <span className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border bg-green-50 text-green-600 border-green-100">Paid</span>
                    </td>
                  </tr>
                ))}
                {transactions.length === 0 && (
                  <tr>
                    <td colSpan={6} className="text-center py-20 text-gray-400 font-bold italic">No transactions found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, color, loading }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group">
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={`p-3 rounded-xl transition-colors duration-500 ${color === 'teal' ? 'bg-teal-50 text-complex-teal' : 'bg-orange-50 text-complex-coral'}`}>
          {icon}
      </div>
    </div>
    <div className="relative z-10">
      <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">{label}</p>
      {loading ? (
        <Loader2 className="animate-spin text-gray-200 mt-2" size={24} />
      ) : (
        <p className="text-3xl font-black text-gray-800 mt-1">{value}</p>
      )}
    </div>
  </div>
);

export default FinancialManagement;
