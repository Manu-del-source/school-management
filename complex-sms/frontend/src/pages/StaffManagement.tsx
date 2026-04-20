import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Users, UserPlus, Search, Mail, 
  Briefcase, CheckCircle, X, Edit3, Trash2, Loader2
} from 'lucide-react';

const StaffManagement: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [staffList, setStaffList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Using the phone's IP for API calls
  const API_URL = 'http://10.226.41.22:5000/api/users';

  useEffect(() => {
    fetchStaff();
  }, []);

  const fetchStaff = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_URL}/staff`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStaffList(res.data.data);
    } catch (err: any) {
      setError('Failed to load staff directory');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to remove this staff member?')) return;
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStaffList(staffList.filter(s => s.id !== id));
    } catch (err) {
      alert('Failed to delete staff member');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full text-gray-400">
                <X size={20} />
            </button>
            <div>
                <h1 className="text-3xl font-black text-gray-800 tracking-tight">Staff Management</h1>
                <p className="text-gray-500 font-medium italic">Manage faculty accounts and administrative designations.</p>
            </div>
        </div>
        <button 
            onClick={() => setShowAddForm(true)}
            className="flex items-center space-x-2 px-6 py-3 bg-complex-teal text-white rounded-2xl font-black hover:opacity-90 shadow-lg shadow-complex-teal/20 transition-all group"
        >
            <UserPlus size={18} className="group-hover:scale-110 transition-transform" />
            <span>Register New Staff</span>
        </button>
      </div>

      {/* Stats Quick Look */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center group">
              <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Staff</p>
                  <p className="text-2xl font-black text-gray-800">{staffList.length}</p>
              </div>
              <div className="p-3 bg-teal-50 text-complex-teal rounded-xl group-hover:bg-complex-teal group-hover:text-white transition-colors"><Users size={20} /></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center group">
              <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Departments</p>
                  <p className="text-2xl font-black text-gray-800">12</p>
              </div>
              <div className="p-3 bg-orange-50 text-complex-coral rounded-xl group-hover:bg-complex-coral group-hover:text-white transition-colors"><Briefcase size={20} /></div>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex justify-between items-center group">
              <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Status</p>
                  <p className="text-2xl font-black text-gray-800">100%</p>
              </div>
              <div className="p-3 bg-gray-50 text-complex-dark rounded-xl group-hover:bg-complex-dark group-hover:text-white transition-colors"><CheckCircle size={20} /></div>
          </div>
      </div>

      {/* Main Directory Table */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden min-h-[400px]">
          <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-xl font-bold text-gray-800 tracking-tight italic underline decoration-complex-teal/20">Faculty Directory</h2>
            <div className="relative max-w-sm w-full">
                <input 
                    type="text" 
                    placeholder="Search by name, ID, or email..." 
                    className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-complex-teal focus:border-transparent outline-none text-sm transition-all"
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>

          <div className="overflow-x-auto">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="animate-spin text-complex-teal" size={40} />
                <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">Loading Faculty Data...</p>
              </div>
            ) : error ? (
              <div className="text-center py-20 text-red-500 font-bold">{error}</div>
            ) : (
              <table className="w-full text-left">
                  <thead>
                      <tr className="bg-gray-50 text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] border-b border-gray-100">
                          <th className="px-8 py-5">Staff Member</th>
                          <th className="px-6 py-5">Department</th>
                          <th className="px-6 py-5">Role</th>
                          <th className="px-6 py-5 text-center">Status</th>
                          <th className="px-8 py-5 text-right">Actions</th>
                      </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                      {staffList.map((staff) => (
                          <tr key={staff.id} className="hover:bg-gray-50/50 transition-colors group">
                              <td className="px-8 py-6">
                                  <div className="flex items-center space-x-4">
                                      <div className="w-10 h-10 bg-complex-dark text-white rounded-full flex items-center justify-center font-black text-xs border-2 border-white shadow-sm">
                                          {staff.name.split(' ').map((n:any) => n[0]).join('')}
                                      </div>
                                      <div>
                                          <p className="text-sm font-black text-gray-800 tracking-tight">{staff.name}</p>
                                          <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{staff.staffId || 'NO-ID'}</p>
                                      </div>
                                  </div>
                              </td>
                              <td className="px-6 py-6">
                                  <span className="text-xs font-bold text-gray-600 bg-gray-100 px-3 py-1 rounded-lg italic">{staff.department || 'General'}</span>
                              </td>
                              <td className="px-6 py-6">
                                  <p className="text-sm font-medium text-gray-800 capitalize">{staff.role}</p>
                                  <p className="text-[10px] text-gray-400 font-medium tracking-tight">{staff.email}</p>
                              </td>
                              <td className="px-6 py-6 text-center">
                                  <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border bg-green-50 text-green-600 border-green-100">
                                      Active
                                  </span>
                              </td>
                              <td className="px-8 py-6 text-right">
                                  <div className="flex justify-end space-x-2">
                                      <button className="p-2 hover:bg-white hover:text-complex-teal hover:shadow-sm rounded-xl transition-all text-gray-400 border border-transparent hover:border-gray-100">
                                          <Edit3 size={16} />
                                      </button>
                                      <button 
                                        onClick={() => handleDelete(staff.id)}
                                        className="p-2 hover:bg-white hover:text-red-500 hover:shadow-sm rounded-xl transition-all text-gray-400 border border-transparent hover:border-gray-100"
                                      >
                                          <Trash2 size={16} />
                                      </button>
                                  </div>
                              </td>
                          </tr>
                      ))}
                      {staffList.length === 0 && (
                        <tr>
                          <td colSpan={5} className="text-center py-20 text-gray-400 font-bold italic">No staff members found in the directory.</td>
                        </tr>
                      )}
                  </tbody>
              </table>
            )}
          </div>
      </div>

      {/* Add Staff Modal (Simulation) */}
      {showAddForm && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-complex-dark/60 backdrop-blur-sm animate-in fade-in duration-300">
              <div className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full shadow-2xl space-y-8 animate-in zoom-in-95 duration-300">
                  <div className="flex justify-between items-center">
                      <h3 className="text-2xl font-black text-gray-800 tracking-tight">Staff Registration</h3>
                      <button onClick={() => setShowAddForm(false)} className="p-2 hover:bg-gray-100 rounded-full text-gray-400 transition-colors"><X size={24} /></button>
                  </div>

                  <p className="text-sm text-gray-500 font-medium italic">To register a new staff member, they should create an account using the portal registration page with a Staff Access Code.</p>

                  <button 
                    onClick={() => setShowAddForm(false)}
                    className="w-full py-4 bg-complex-teal text-white rounded-2xl font-black text-lg shadow-xl shadow-complex-teal/20 hover:opacity-90 active:scale-[0.98] transition-all"
                  >
                      Understood
                  </button>
              </div>
          </div>
      )}
    </div>
  );
};

export default StaffManagement;
