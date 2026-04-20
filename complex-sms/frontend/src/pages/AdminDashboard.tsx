import React, { useState, useEffect } from 'react';
import { 
  ShieldAlert, Users, Landmark, FileText, Settings, 
  Plus, Search, Download, ChevronRight, TrendingUp, 
  Calendar, PieChart, Activity, Bell, Loader2
} from 'lucide-react';
import api from '../services/api';
import TrendChart from '../components/TrendChart';

interface AdminDashboardProps {
  onManageStaff?: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onManageStaff }) => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const res = await api.get('/analytics/admin');
      setAnalytics(res.data.data);
    } catch (err) {
      console.error('Failed to fetch analytics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <Loader2 className="animate-spin text-complex-teal" size={48} />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. Admin Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight flex items-center">
            <ShieldAlert className="mr-3 text-complex-teal" size={32} />
            Command Center
          </h1>
          <p className="text-gray-500 mt-1 font-medium italic underline decoration-complex-coral/30">System Administrator • Academic Year 2026</p>
        </div>
        <div className="flex space-x-3">
            <button className="flex items-center space-x-2 px-6 py-3 bg-white text-gray-700 border border-gray-200 rounded-2xl font-black hover:bg-gray-50 transition-all shadow-sm text-sm">
                <Bell size={18} />
                <span>Alerts</span>
            </button>
            <button 
                onClick={onManageStaff}
                className="flex items-center space-x-2 px-6 py-3 bg-complex-dark text-white rounded-2xl font-black hover:opacity-90 transition-all shadow-xl text-sm group"
            >
                <Plus size={18} className="group-hover:rotate-90 transition-transform" />
                <span>Add Staff</span>
            </button>
        </div>
      </header>

      {/* 2. Key Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AdminStat icon={<Users />} label="Current Enrollment" value={analytics?.totalStudents || '0'} sub="98.2% Capacity" />
        <AdminStat icon={<Landmark />} label="Total Revenue" value={`KSh ${analytics?.totalRevenue?.toLocaleString() || '0'}`} sub="84% collected" highlight />
        <AdminStat icon={<Activity />} label="Daily Attendance" value={`${analytics?.attendanceRate?.toFixed(1) || '0'}%`} sub="Avg across all grades" />
        <AdminStat icon={<ShieldAlert />} label="System Status" value="Online" sub="All modules active" />
      </div>

      {/* 3. Management Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Global Controls */}
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[2.5rem] p-10 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-2xl font-black text-gray-800 tracking-tight">Financial Trends</h2>
                    <div className="p-2 bg-gray-100 rounded-xl"><Landmark size={20} className="text-gray-400" /></div>
                </div>
                
                <TrendChart 
                  data={analytics?.revenueTrend || []} 
                  xKey="month" 
                  yKey="amount" 
                  type="area" 
                  color="#EF6F6C" 
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
                    <ControlCard 
                        title="Finance & Fees" 
                        desc="Monitor real-time fee collection, manage scholarship disbursements, and generate financial reports."
                        icon={<Landmark className="text-complex-coral" />}
                        action="Financial Portal"
                    />
                    <ControlCard 
                        title="Admissions Hub" 
                        desc="Track new student inquiries, process pending applications, and manage enrollment workflows."
                        icon={<Plus className="text-complex-teal" />}
                        action="Process Queue"
                    />
                    <ControlCard 
                        title="HR & Payroll" 
                        desc="Manage faculty assignments, staff leave requests, and departmental salary processing."
                        icon={<Users className="text-complex-dark" />}
                        action="Staff Management"
                        onClick={onManageStaff}
                    />
                    <ControlCard 
                        title="Academic Audits" 
                        desc="Analyze school-wide GPA trends, teacher-student ratios, and curriculum completion rates."
                        icon={<PieChart className="text-complex-teal" />}
                        action="View Analytics"
                    />
                </div>
            </div>
        </div>

        {/* Recent Admin Activity */}
        <div className="space-y-8">
            <div className="bg-complex-dark text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden">
                <h3 className="text-xl font-bold mb-6 flex items-center relative z-10">
                    <Activity className="mr-2 text-complex-coral" size={20} />
                    System Audit Log
                </h3>
                <div className="space-y-6 relative z-10">
                    <LogItem time="Just now" user="System" action="Monthly Payroll Generated" />
                    <LogItem time="15m ago" user="Admin" action="Batch Grade Approval done" />
                    <LogItem time="1h ago" user="Registrar" action="Enrolled 12 New Students" />
                    <LogItem time="4h ago" user="Principal" action="Updated School Calendar" />
                </div>
                <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-complex-teal opacity-10 rounded-full blur-3xl"></div>
            </div>

            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-teal-50 text-complex-teal rounded-2xl flex items-center justify-center mb-4">
                    <TrendingUp size={28} />
                </div>
                <h4 className="font-black text-gray-800 tracking-tight">Retention Rate</h4>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed">
                    Student retention is currently at <span className="text-complex-teal font-bold">96.4%</span>, exceeding the previous term's average.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

const AdminStat = ({ icon, label, value, sub, highlight = false }: any) => (
    <div className={`p-6 rounded-[2rem] border transition-all hover:shadow-lg group ${highlight ? 'bg-complex-teal text-white border-transparent' : 'bg-white border-gray-100 text-gray-800'}`}>
        <div className={`p-3 rounded-xl w-fit mb-4 transition-colors ${highlight ? 'bg-white/10' : 'bg-gray-50 text-complex-teal group-hover:bg-complex-teal group-hover:text-white'}`}>
            {React.cloneElement(icon, { size: 20 })}
        </div>
        <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${highlight ? 'text-white/60' : 'text-gray-400'}`}>{label}</p>
        <p className="text-2xl font-black tracking-tight mt-1">{value}</p>
        <p className={`text-[10px] mt-2 font-bold ${highlight ? 'text-teal-200' : 'text-complex-coral'}`}>{sub}</p>
    </div>
);

const ControlCard = ({ title, desc, icon, action, onClick }: any) => (
    <div className="group p-6 rounded-3xl border border-gray-100 hover:border-complex-teal/30 hover:bg-gray-50 transition-all">
        <div className="flex items-center space-x-4 mb-4">
            <div className="p-3 bg-white shadow-sm border border-gray-50 rounded-xl group-hover:scale-110 transition-transform">
                {icon}
            </div>
            <h3 className="font-black text-gray-800 tracking-tight">{title}</h3>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed font-medium mb-6">
            {desc}
        </p>
        <button 
            onClick={onClick}
            className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-complex-teal hover:text-complex-coral transition-colors"
        >
            <span>{action}</span>
            <ChevronRight size={14} />
        </button>
    </div>
);

const LogItem = ({ time, user, action }: any) => (
    <div className="flex items-start justify-between group">
        <div className="space-y-1">
            <p className="text-xs font-bold text-gray-100">{action}</p>
            <p className="text-[10px] text-gray-500 font-medium tracking-wide uppercase">{user} • {time}</p>
        </div>
        <div className="w-1.5 h-1.5 bg-complex-coral rounded-full mt-1.5 opacity-40 group-hover:opacity-100 transition-opacity"></div>
    </div>
);

export default AdminDashboard;
