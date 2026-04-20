import React from 'react';
import { LayoutDashboard, Users, BookOpen, Wallet, LogOut } from 'lucide-react';
import NotificationCenter from '../components/NotificationCenter';

interface LayoutProps {
  children: React.ReactNode;
  onLogout: () => void;
  userRole: string;
}

const MainLayout: React.FC<LayoutProps> = ({ children, onLogout, userRole }) => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Top Navigation */}
      <nav className="bg-complex-teal text-white shadow-lg sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-white p-1 rounded-lg">
                <div className="w-8 h-8 bg-complex-gradient rounded"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tighter leading-none text-white">COMPLEX</span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-complex-coral font-bold leading-none mt-1">Systems</span>
              </div>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <NavLink icon={<LayoutDashboard size={18} />} label="Dashboard" active />
              {userRole === 'admin' && <NavLink icon={<Users size={18} />} label="Staff" />}
              {userRole !== 'admin' && <NavLink icon={<BookOpen size={18} />} label="My Progress" />}
              <NavLink icon={<Wallet size={18} />} label="Finance" />
            </div>

            <div className="flex items-center space-x-4">
              <NotificationCenter />
              
              <div className="flex items-center space-x-3 pl-4 border-l border-white/20">
                <button 
                    onClick={onLogout}
                    className="p-2 bg-white/10 hover:bg-complex-coral/20 hover:text-complex-coral rounded-xl transition-all group flex items-center space-x-2"
                    title="Sign Out"
                >
                    <LogOut size={18} className="group-hover:translate-x-0.5 transition-transform" />
                    <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">Sign Out</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      <footer className="bg-complex-dark text-gray-400 py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm font-medium">© {new Date().getFullYear()} Complex School Management System. Professional Multi-Role Portal.</p>
        </div>
      </footer>
    </div>
  );
};

const NavLink = ({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) => (
  <a 
    href="#" 
    className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all
      ${active ? 'bg-white/15 text-white shadow-inner border-b-2 border-complex-coral' : 'text-gray-300 hover:text-white hover:bg-white/5'}`}
  >
    {icon}
    <span>{label}</span>
  </a>
);

export default MainLayout;
