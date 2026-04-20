import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, Wallet, BookOpen, Clock, ChevronRight, 
  TrendingUp, Award, CreditCard, 
  Calendar, FileText, Loader2, Star
} from 'lucide-react';
import api from '../services/api';
import TrendChart from '../components/TrendChart';

interface StudentDashboardProps {
  onPay?: () => void;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ onPay }) => {
  const [financeData, setFinanceData] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        fetchData(parsedUser.id);
    }
  }, []);

  const fetchData = async (userId: string) => {
    try {
      const [financeRes, analyticsRes] = await Promise.all([
        api.get('/transactions/my-balance'),
        api.get(`/analytics/student/${userId}`)
      ]);
      setFinanceData(financeRes.data.data);
      setAnalytics(analyticsRes.data.data);
    } catch (err) {
      console.error('Failed to fetch data');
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
      
      {/* 1. High-Impact Header */}
      <header className="relative bg-complex-dark rounded-[2.5rem] p-10 text-white shadow-2xl overflow-hidden group">
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 bg-complex-teal/20 px-4 py-1.5 rounded-full border border-complex-teal/30">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-complex-coral opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-complex-coral"></span>
                </span>
                <span className="text-[10px] font-black uppercase tracking-widest text-complex-teal">Active Session</span>
            </div>
            <h1 className="text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Achieving Excellence, <br/>
                <span className="text-transparent bg-clip-text bg-complex-gradient italic underline decoration-white/10">{user?.name || 'Student'}.</span>
            </h1>
            <div className="flex items-center space-x-4 mt-6">
                <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-2xl border border-white/5 backdrop-blur-md">
                    <Star className="text-yellow-400 fill-yellow-400" size={16} />
                    <span className="text-sm font-black tracking-tighter">{analytics?.points || 0} Points</span>
                </div>
                <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-2xl border border-white/5 backdrop-blur-md">
                    <Award className="text-complex-teal" size={16} />
                    <span className="text-sm font-black tracking-tighter">{analytics?.badges?.length || 0} Badges</span>
                </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
             <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 flex flex-col items-center justify-center text-center w-full sm:w-40 hover:bg-white/10 transition-colors">
                <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">GPA</p>
                <p className="text-3xl font-black text-complex-teal">3.72</p>
             </div>
             <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[2rem] border border-white/10 flex flex-col items-center justify-center text-center w-full sm:w-40 hover:bg-white/10 transition-colors border-l-complex-coral border-l-2">
                <p className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-2">Attendance</p>
                <p className="text-3xl font-black text-complex-coral">{analytics?.attendanceRate?.toFixed(0) || '0'}%</p>
             </div>
          </div>
        </div>
        
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 h-full w-1/3 bg-complex-gradient opacity-10 skew-x-12 transform translate-x-20"></div>
        <div className="absolute -left-20 -bottom-20 w-80 h-80 bg-complex-teal opacity-5 rounded-full blur-[100px]"></div>
      </header>

      {/* 2. Three-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Academic Progress */}
        <div className="lg:col-span-2 space-y-8">
            <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-black text-gray-800 flex items-center">
                        <TrendingUp className="mr-3 text-complex-teal" size={24} />
                        GPA Performance
                    </h2>
                    <div className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Across Semesters</div>
                </div>
                
                <TrendChart 
                    data={analytics?.gpaTrend || []} 
                    xKey="semester" 
                    yKey="gpa" 
                    color="#005F73" 
                />
            </section>

            <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-black text-gray-800 flex items-center tracking-tight">
                        <BookOpen className="mr-3 text-complex-teal" size={24} />
                        Active Assignments
                    </h2>
                    <button className="text-complex-teal font-bold text-sm hover:underline">View All</button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <AssignmentItem title="Quantum Mechanics Intro" due="May 01" status="pending" />
                    <AssignmentItem title="Organic Chemistry Lab" due="Tomorrow" status="overdue" />
                </div>
            </section>
        </div>

        {/* Right Column: Schedule & Finance */}
        <div className="space-y-8">
            
            {/* Financial Card (Real Data) */}
            <section className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 border-t-4 border-complex-coral">
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-gray-800 tracking-tight">Fee Summary</h2>
                    <div className="p-2 bg-orange-50 text-complex-coral rounded-lg">
                        <Wallet size={20} />
                    </div>
                </div>
                
                <div className="space-y-4">
                    <div className="bg-gray-50 rounded-2xl p-6">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Fee Balance</p>
                        <p className="text-4xl font-black text-gray-800">KSh {financeData?.balance?.toLocaleString() || '42,000'}</p>
                        <p className="text-[10px] text-complex-coral font-bold mt-2 flex items-center">
                            <Clock size={10} className="mr-1" /> Deadline: 15th May 2026
                        </p>
                    </div>
                    
                    <button 
                        onClick={onPay}
                        className="w-full py-4 bg-complex-teal text-white rounded-2xl font-black shadow-lg shadow-complex-teal/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
                    >
                        <CreditCard size={18} />
                        <span>Clear Balance</span>
                    </button>
                </div>
            </section>

            {/* Upcoming Exams (Mock) */}
            <section className="bg-complex-dark text-white rounded-[2rem] p-8 shadow-2xl relative overflow-hidden">
                <h2 className="text-xl font-bold mb-6 flex items-center relative z-10">
                    <Calendar className="mr-2 text-complex-coral" size={20} />
                    Upcoming Exams
                </h2>
                <div className="space-y-6 relative z-10">
                    <TimelineItem date="May 02" subject="Math Finals" time="09:00 AM" />
                    <TimelineItem date="May 05" subject="Physics Lab" time="02:00 PM" />
                </div>
                <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-complex-coral opacity-5 rounded-full blur-3xl"></div>
            </section>
        </div>
      </div>
    </div>
  );
};

const AssignmentItem = ({ title, due, status }: any) => (
    <div className="p-5 bg-gray-50 rounded-2xl border border-transparent hover:border-complex-teal/20 transition-all hover:bg-white hover:shadow-md group">
        <div className="flex justify-between items-start mb-3">
            <h4 className="font-black text-gray-800 text-sm tracking-tight leading-tight">{title}</h4>
            <div className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase tracking-widest ${status === 'pending' ? 'bg-teal-100 text-teal-600' : 'bg-red-100 text-red-600'}`}>
                {status}
            </div>
        </div>
        <p className="text-[10px] font-bold text-gray-400 flex items-center uppercase tracking-tighter">
            <Clock size={10} className="mr-1" /> Due: {due}
        </p>
    </div>
);

const TimelineItem = ({ date, subject, time }: any) => (
  <div className="flex items-center space-x-4 group">
      <div className="flex flex-col items-center justify-center w-12 h-12 bg-white/5 rounded-xl border border-white/10 group-hover:bg-complex-coral group-hover:text-white transition-all shadow-sm">
          <span className="text-[10px] font-black uppercase tracking-tighter">{date.split(' ')[0]}</span>
          <span className="text-sm font-black">{date.split(' ')[1]}</span>
      </div>
      <div className="space-y-1">
          <p className="text-sm font-bold group-hover:text-complex-teal transition-colors">{subject}</p>
          <p className="text-[10px] text-gray-400 font-medium uppercase tracking-widest">{time}</p>
      </div>
  </div>
);

export default StudentDashboard;
