import React, { useState } from 'react';
import { BookOpen, Search, Save, Download, Filter, TrendingUp, Award, AlertCircle, ChevronDown } from 'lucide-react';

const AcademicPerformance: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('Grade 10 - Science');
  const [selectedSubject, setSelectedSubject] = useState('Chemistry');

  // Mock data for the grading table
  const [students] = useState([
    { id: 'STU001', name: 'Sarah Jenkins', quiz1: 85, quiz2: 78, exam: 92, total: 88, grade: 'A' },
    { id: 'STU002', name: 'Michael Chen', quiz1: 92, quiz2: 88, exam: 95, total: 93, grade: 'A+' },
    { id: 'STU003', name: 'Emily Rodriguez', quiz1: 74, quiz2: 82, exam: 78, total: 77, grade: 'B' },
    { id: 'STU004', name: 'David Wilson', quiz1: 65, quiz2: 70, exam: 68, total: 67, grade: 'C' },
    { id: 'STU005', name: 'Jessica Lee', quiz1: 88, quiz2: 90, exam: 86, total: 88, grade: 'A' },
  ]);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Page Header & Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">Academic Performance</h1>
          <p className="text-gray-500 mt-1 font-medium">Managing grades for <span className="text-complex-teal font-bold">{selectedClass}</span> • <span className="text-complex-coral font-bold">{selectedSubject}</span></p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <select 
              value={selectedClass} 
              onChange={(e) => setSelectedClass(e.target.value)}
              className="pl-10 pr-10 py-2.5 bg-white border border-gray-200 rounded-xl shadow-sm appearance-none focus:ring-2 focus:ring-complex-teal outline-none font-bold text-gray-700 transition-all text-sm"
            >
              <option>Grade 10 - Science</option>
              <option>Grade 11 - Arts</option>
              <option>Grade 12 - Commerce</option>
            </select>
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          </div>

          <button className="flex items-center space-x-2 px-5 py-2.5 bg-complex-teal text-white rounded-xl font-bold hover:opacity-90 shadow-md transition-all text-sm">
            <Save size={18} />
            <span>Save All Grades</span>
          </button>
          
          <button className="flex items-center space-x-2 px-5 py-2.5 bg-white text-gray-700 border border-gray-200 rounded-xl font-bold hover:bg-gray-50 shadow-sm transition-all text-sm">
            <Download size={18} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Performance Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-6 border-l-4 border-complex-teal">
          <div className="w-14 h-14 bg-teal-50 text-complex-teal rounded-xl flex items-center justify-center">
            <TrendingUp size={28} />
          </div>
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Class Average</p>
            <p className="text-2xl font-black text-gray-800 tracking-tight">82.6%</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-6 border-l-4 border-complex-coral">
          <div className="w-14 h-14 bg-orange-50 text-complex-coral rounded-xl flex items-center justify-center">
            <Award size={28} />
          </div>
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Pass Rate</p>
            <p className="text-2xl font-black text-gray-800 tracking-tight">100%</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center space-x-6 border-l-4 border-complex-dark text-complex-dark">
          <div className="w-14 h-14 bg-gray-100 rounded-xl flex items-center justify-center">
            <AlertCircle size={28} />
          </div>
          <div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Pending Marks</p>
            <p className="text-2xl font-black tracking-tight">3 Students</p>
          </div>
        </div>
      </div>

      {/* Grade Entry Table */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-gray-800 tracking-tight">Grade Entry Sheet</h2>
          <div className="relative max-w-xs w-full">
            <input 
              type="text" 
              placeholder="Search student name or ID..." 
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-complex-teal outline-none text-sm transition-all"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-500 text-[10px] uppercase font-bold tracking-[0.15em] border-b border-gray-100">
                <th className="px-8 py-4">Student Information</th>
                <th className="px-6 py-4">Quiz 1 (20%)</th>
                <th className="px-6 py-4">Quiz 2 (20%)</th>
                <th className="px-6 py-4">Final Exam (60%)</th>
                <th className="px-6 py-4 text-center">Total Score</th>
                <th className="px-6 py-4 text-center">Grade</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-teal-50/30 transition-colors group">
                  <td className="px-8 py-5">
                    <div className="flex items-center space-x-4">
                      <div className="w-9 h-9 bg-complex-teal/5 text-complex-teal rounded-full flex items-center justify-center font-bold text-xs group-hover:bg-complex-teal/10 transition-colors">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-800">{student.name}</p>
                        <p className="text-[10px] text-gray-400 font-medium tracking-wide uppercase">{student.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <input type="number" defaultValue={student.quiz1} className="w-16 px-3 py-1.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-complex-teal outline-none text-sm font-bold text-gray-700 transition-all shadow-sm" />
                  </td>
                  <td className="px-6 py-5">
                    <input type="number" defaultValue={student.quiz2} className="w-16 px-3 py-1.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-complex-teal outline-none text-sm font-bold text-gray-700 transition-all shadow-sm" />
                  </td>
                  <td className="px-6 py-5">
                    <input type="number" defaultValue={student.exam} className="w-16 px-3 py-1.5 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-complex-teal outline-none text-sm font-bold text-gray-700 transition-all shadow-sm" />
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className="text-sm font-black text-complex-teal">{student.total}%</span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <span className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-black text-xs shadow-sm
                      ${student.grade.startsWith('A') ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                      {student.grade}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 bg-gray-50 border-t border-gray-100 text-center">
          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest italic">
            "Educational precision is the hallmark of the Complex Academic Framework."
          </p>
        </div>
      </div>
    </div>
  );
};

export default AcademicPerformance;
