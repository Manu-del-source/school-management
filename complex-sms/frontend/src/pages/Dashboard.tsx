import React from 'react';
import { TrendingUp, Users, GraduationCap, CreditCard, ChevronRight } from 'lucide-react';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Welcome Header */}
      <header className="bg-complex-gradient rounded-3xl p-8 text-white shadow-2xl relative overflow-hidden ring-1 ring-white/10">
        <div className="relative z-10">
          <h1 className="text-3xl font-extrabold mb-2 tracking-tight">System Overview</h1>
          <p className="opacity-90 max-w-xl text-lg font-light leading-relaxed">
            Welcome, Administrator. You have <span className="font-bold underline">14 new enrollments</span> and <span className="font-bold underline">3 critical staff notifications</span> to review today.
          </p>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/3 bg-white/5 skew-x-12 transform translate-x-20"></div>
        <div className="absolute -left-10 -bottom-10 w-40 h-40 bg-complex-teal/20 rounded-full blur-3xl"></div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<Users className="text-complex-teal" />} label="Total Students" value="1,284" trend="+4%" />
        <StatCard icon={<TrendingUp className="text-complex-coral" />} label="Avg. Attendance" value="94.2%" trend="+0.5%" trendUp={true} />
        <StatCard icon={<GraduationCap className="text-complex-teal" />} label="Graduation Rate" value="98%" trend="Stable" />
        <StatCard icon={<CreditCard className="text-complex-coral" />} label="Revenue" value="KSh 42,500" trend="+12%" trendUp={true} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-800">Recent Activity Log</h2>
            <button className="text-complex-teal text-sm font-semibold hover:text-complex-coral transition-colors">View Detailed Log</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-xl transition-all border-b border-gray-50 last:border-0 group">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-complex-teal/5 rounded-full flex items-center justify-center text-complex-teal group-hover:bg-complex-teal/10 transition-colors">
                    <User size={18} />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">Sarah Jenkins</p>
                    <p className="text-xs text-gray-500">Submitted Chemistry Lab Report • Grade 10</p>
                  </div>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 bg-green-50 text-green-600 rounded-full">Success</span>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 space-y-6">
          <h2 className="text-lg font-bold text-gray-800">Administrative Tools</h2>
          <div className="space-y-3">
            <ActionButton label="Enroll New Student" color="bg-complex-teal" />
            <ActionButton label="Financial Reporting" color="bg-complex-coral" />
            <ActionButton label="Staff Management" color="bg-complex-dark" />
            <ActionButton label="Calendar Updates" color="bg-complex-teal/90" />
          </div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, trend, trendUp = false }: { icon: React.ReactNode, label: string, value: string, trend: string, trendUp?: boolean }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group overflow-hidden relative">
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-white group-hover:shadow-sm transition-all">{icon}</div>
      <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${trendUp ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'}`}>
        {trend}
      </span>
    </div>
    <div className="relative z-10">
      <p className="text-gray-500 text-sm font-medium">{label}</p>
      <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
    </div>
    <div className="absolute right-0 bottom-0 w-16 h-16 bg-gray-50/50 rounded-full -mr-8 -mb-8 group-hover:scale-110 transition-transform"></div>
  </div>
);

const ActionButton = ({ label, color }: { label: string, color: string }) => (
  <button className={`w-full flex items-center justify-between p-4 ${color} text-white rounded-xl font-bold hover:opacity-90 transition-all group shadow-sm active:scale-[0.98]`}>
    <span>{label}</span>
    <ChevronRight size={18} className="transform group-hover:translate-x-1 transition-transform opacity-70" />
  </button>
);

const User = ({ size }: { size: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
);

export default Dashboard;
