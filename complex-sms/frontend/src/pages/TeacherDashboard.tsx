import React, { useState } from 'react';
import { 
  UserCircle, Users, BookOpen, ChevronRight, 
  TrendingUp, Award, FileEdit, Filter, 
  Search, CheckCircle, BarChart3, Clock, PieChart,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'lucide-react';

const TeacherDashboard: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('Grade 10 - Physical Science');

  const syllabusData = [
    { name: 'Completed', value: 74, color: '#005F73' },
    { name: 'Remaining', value: 26, color: '#f3f4f6' }
  ];

  const behaviorData = [
    { day: 'Mon', score: 85 },
    { day: 'Tue', score: 72 },
    { day: 'Wed', score: 90 },
    { day: 'Thu', score: 65 },
    { day: 'Fri', score: 88 }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* 1. Teacher Header */}
      <header className="bg-complex-gradient rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden ring-1 ring-white/10">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <div className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1 rounded-full border border-white/20 mb-4">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-[10px] font-black uppercase tracking-widest text-teal-100">Live Classroom Session</span>
            </div>
            <h1 className="text-4xl font-black tracking-tight">Welcome, Instructor.</h1>
            <p className="opacity-90 mt-2 text-lg font-medium italic underline decoration-white/20">Chemistry & Physical Sciences • Senior Faculty</p>
          </div>
          
          <div className="flex items-center space-x-4">
             <div className="bg-white/10 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/10 text-center">
                <p className="text-[10px] font-black uppercase opacity-60">Active Students</p>
                <p className="text-2xl font-black">156</p>
             </div>
             <div className="bg-white/10 backdrop-blur-xl px-6 py-4 rounded-2xl border border-white/10 text-center border-l-complex-coral border-l-2">
                <p className="text-[10px] font-black uppercase opacity-60">Class Avg</p>
                <p className="text-2xl font-black text-complex-coral">78.4%</p>
             </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/4 bg-white/5 skew-x-12 transform translate-x-16"></div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Class Management */}
        <div className="lg:col-span-2 space-y-8">
            
            {/* Active Classes Card */}
            <section className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-black text-gray-800 flex items-center tracking-tight">
                        <Users className="mr-3 text-complex-teal" size={24} />
                        Assigned Classes
                    </h2>
                    <div className="relative">
                        <select 
                            value={selectedClass}
                            onChange={(e) => setSelectedClass(e.target.value)}
                            className="pl-4 pr-10 py-2 bg-gray-50 border border-gray-100 rounded-xl font-bold text-xs text-gray-600 appearance-none outline-none focus:ring-2 focus:ring-complex-teal"
                        >
                            <option>Grade 10 - Physical Science</option>
                            <option>Grade 11 - Computer Science</option>
                            <option>Grade 12 - Pure Mathematics</option>
                        </select>
                        <Filter className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={12} />
                    </div>
                </div>

                <div className="space-y-4">
                    <StudentUpdateRow name="Alex Munene" id="STU-1024" status="Graded" progress={94} />
                    <StudentUpdateRow name="Beatrice Wangari" id="STU-1156" status="Pending Review" progress={82} />
                    <StudentUpdateRow name="Chris Otieno" id="STU-1089" status="Graded" progress={71} />
                    <StudentUpdateRow name="Diana Musyoka" id="STU-1201" status="Missing Submission" progress={35} />
                </div>
            </section>

            {/* Teaching Tools */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-black text-gray-800 tracking-tight">Syllabus Coverage</h3>
                        <span className="text-2xl font-black text-complex-teal">74%</span>
                    </div>
                    <div className="w-full bg-gray-100 h-4 rounded-full overflow-hidden mb-4">
                        <div className="bg-complex-teal h-full rounded-full" style={{ width: '74%' }}></div>
                    </div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Physics Core Curriculum</p>
                </div>

                <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                    <h3 className="font-black text-gray-800 tracking-tight mb-6">Class Engagement</h3>
                    <div className="h-24">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={behaviorData}>
                                <Bar dataKey="score" fill="#EF6F6C" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-4">Weekly Interaction Heatmap</p>
                </div>
            </section>
        </div>

        {/* Right: Notifications & Reminders */}
        <div className="space-y-8">
            <div className="bg-complex-dark text-white rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden group">
                <h3 className="text-xl font-bold mb-6 flex items-center relative z-10">
                    <Clock className="mr-2 text-complex-coral" size={20} />
                    Faculty Timeline
                </h3>
                <div className="space-y-6 relative z-10">
                    <ReminderItem task="Submit End-Term Assessments" due="May 10, 5:00 PM" critical />
                    <ReminderItem task="Staff Professional Dev" due="May 12, 10:00 AM" />
                    <ReminderItem task="Parent-Teacher Virtual Meet" due="May 15, 2:00 PM" />
                </div>
                <div className="absolute -left-10 -bottom-10 w-32 h-32 bg-complex-coral opacity-5 rounded-full blur-3xl"></div>
            </div>

            <div className="bg-teal-50 rounded-[2.5rem] p-8 border border-complex-teal/10 flex flex-col items-center text-center group cursor-pointer hover:bg-teal-100 transition-all">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-complex-teal shadow-sm mb-4 group-hover:scale-110 transition-transform">
                    <Award size={28} />
                </div>
                <h4 className="font-black text-gray-800 tracking-tight">Excellence Hub</h4>
                <p className="text-xs text-complex-teal font-bold uppercase tracking-widest mt-2">Nominate Top Performers</p>
            </div>
        </div>

      </div>
    </div>
  );
};

const StudentUpdateRow = ({ name, id, status, progress }: any) => (
    <div className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-md transition-all border border-transparent hover:border-gray-100 group">
        <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-black text-[10px] text-complex-teal border border-gray-100">
                {name.split(' ').map((n:any) => n[0]).join('')}
            </div>
            <div>
                <p className="text-sm font-bold text-gray-800 tracking-tight">{name}</p>
                <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">{id}</p>
            </div>
        </div>
        <div className="flex items-center space-x-8">
            <div className="hidden sm:block w-32">
                <div className="flex justify-between mb-1">
                    <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">Progress</span>
                    <span className="text-[10px] font-black text-complex-teal">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 h-1 rounded-full overflow-hidden">
                    <div className="bg-complex-teal h-full transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                </div>
            </div>
            <button className="text-complex-teal hover:text-complex-coral transition-colors p-2 bg-white rounded-xl shadow-sm border border-gray-100">
                <FileEdit size={16} />
            </button>
        </div>
    </div>
);

const ReminderItem = ({ task, due, critical = false }: any) => (
    <div className="flex items-start space-x-4 group">
        <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${critical ? 'bg-complex-coral animate-pulse' : 'bg-complex-teal'}`}></div>
        <div className="space-y-1">
            <p className="text-sm font-bold text-gray-100 group-hover:text-complex-coral transition-colors">{task}</p>
            <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Due: {due}</p>
        </div>
    </div>
);

export default TeacherDashboard;
