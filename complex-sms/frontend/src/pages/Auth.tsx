import React, { useState } from 'react';
import { Lock, Mail, User, ArrowRight, ShieldCheck, GraduationCap, Briefcase, UserCircle, Key, AlertCircle } from 'lucide-react';
import { login, register } from '../services/authService';

interface AuthProps {
  onLogin: (role: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState('student');
  const [accessCode, setAccessCode] = useState('');
  const [showStaffRoles, setShowStaffRoles] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    admissionNumber: '',
    staffId: '',
    department: ''
  });
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSecretClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= 3) {
      setShowStaffRoles(true);
      setClickCount(0);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        const res = await login({ email: formData.email, password: formData.password });
        onLogin(res.user.role);
      } else {
        // Simple access code logic for registration role
        let finalRole = 'student';
        if (accessCode === 'ADMIN-CMS') finalRole = 'admin';
        else if (accessCode === 'STAFF-CMS') finalRole = 'teacher';

        const res = await register({ 
          ...formData, 
          role: finalRole 
        });
        onLogin(res.user.role);
      }
    } catch (err: any) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[2.5rem] shadow-2xl border border-gray-100 relative overflow-hidden">
        
        {/* Branding */}
        <div className="text-center relative z-10">
          <div className="mx-auto h-16 w-16 bg-complex-gradient rounded-2xl flex items-center justify-center shadow-lg mb-6 transition-transform">
            <ShieldCheck className="text-white" size={32} />
          </div>
          <h2 className="text-3xl font-black text-gray-900 tracking-tight">
            {isLogin ? 'Complex Portal' : 'Create Account'}
          </h2>
          {error && (
            <div className="mt-4 p-3 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center space-x-2 text-xs font-bold animate-bounce">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}
          <p className="mt-2 text-sm font-medium text-gray-500 italic uppercase tracking-widest">
            {isLogin ? `${role} Login Mode` : 'Student Registration'}
          </p>
        </div>

        {/* Role Selector (Login Only) */}
        {isLogin && showStaffRoles && (
            <div className="flex p-1 bg-teal-50 rounded-2xl relative z-10 animate-in slide-in-from-top-4 duration-500 ring-1 ring-complex-teal/20">
                <RoleTab active={role === 'admin'} onClick={() => setRole('admin')} icon={<Briefcase size={14}/>} label="Admin" />
                <RoleTab active={role === 'teacher'} onClick={() => setRole('teacher')} icon={<UserCircle size={14}/>} label="Teacher" />
                <RoleTab active={role === 'student'} onClick={() => setRole('student')} icon={<GraduationCap size={14}/>} label="Student" />
            </div>
        )}

        <form className="mt-8 space-y-4 relative z-10" onSubmit={handleSubmit}>
          
          <div className="space-y-4">
            {!isLogin && (
              <>
                <div className="relative">
                    <input name="name" type="text" required className="auth-input pl-10" placeholder="Full Name" onChange={handleInputChange} />
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                </div>
                <div className="relative group">
                    <input 
                        type="text" 
                        className="auth-input pl-10 border-complex-teal/20 bg-teal-50/30 focus:bg-white" 
                        placeholder="Staff Access Code (Optional)" 
                        value={accessCode}
                        onChange={(e) => setAccessCode(e.target.value)}
                    />
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 text-complex-teal opacity-50" size={18} />
                </div>
              </>
            )}
            
            <div className="relative">
              <input name="email" type="email" required className="auth-input pl-10" placeholder="Email Address" onChange={handleInputChange} />
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>

            <div className="relative">
              <input name="password" type="password" required className="auth-input pl-10" placeholder="Password" onChange={handleInputChange} />
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            </div>

            {!isLogin && (
               <div className="relative">
                 <input name="admissionNumber" type="text" required className="auth-input pl-10" placeholder="Admission Number" onChange={handleInputChange} />
                 <ShieldCheck className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               </div>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full flex justify-center py-4 px-4 border border-transparent text-sm font-black rounded-2xl text-white bg-complex-dark hover:bg-complex-teal transition-all shadow-xl active:scale-[0.98] ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            {loading ? 'Processing...' : (isLogin ? `Sign In to Portal` : `Register My Account`)}
          </button>
        </form>

        <div className="text-center relative z-10 flex flex-col space-y-4">
          <button 
            onClick={() => {
                setIsLogin(!isLogin);
                setShowStaffRoles(false);
                setRole('student');
                setError('');
            }}
            className="text-sm font-bold text-complex-teal hover:text-complex-coral transition-colors flex items-center justify-center mx-auto space-x-1"
          >
            <span>{isLogin ? "Need a new account? Register" : "Already have an account? Sign In"}</span>
            <ArrowRight size={14} />
          </button>
          
          {isLogin && (
              <p 
                onClick={handleSecretClick}
                className="text-[9px] text-gray-200 font-black uppercase tracking-widest select-none pt-4 cursor-default"
              >
                  BUILD: 2026.04.CX-PRO
              </p>
          )}
        </div>
      </div>

      <style>{`
        .auth-input {
          appearance: none;
          border-radius: 1rem;
          position: relative;
          display: block;
          width: 100%;
          padding: 0.75rem 1rem;
          border: 1px solid #e5e7eb;
          color: #111827;
          background-color: #f9fafb;
          transition: all 0.2s;
        }
        .auth-input:focus {
          outline: none;
          ring: 2px solid #005F73;
          border-color: transparent;
          background-color: white;
        }
      `}</style>
    </div>
  );
};

const RoleTab = ({ active, onClick, icon, label }: any) => (
    <button 
        onClick={onClick}
        type="button"
        className={`flex-grow flex items-center justify-center space-x-2 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-tighter transition-all
        ${active ? 'bg-white text-complex-teal shadow-md scale-[1.02]' : 'text-gray-400 hover:text-gray-500'}`}
    >
        {icon}
        <span>{label}</span>
    </button>
);

export default Auth;
