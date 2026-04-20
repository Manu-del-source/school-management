import React, { useState, useEffect } from 'react';
import MainLayout from './layouts/MainLayout';
import Auth from './pages/Auth';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import AdminDashboard from './pages/AdminDashboard';
import StaffManagement from './pages/StaffManagement';
import PaymentGateway from './pages/PaymentGateway';
import { getCurrentUser, logout } from './services/authService';
import './index.css';

function App() {
  const [userRole, setUserRole] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState('dashboard');

  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setUserRole(user.role);
    }
  }, []);

  const handleLogin = (role: string) => {
    setUserRole(role);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    logout();
    setUserRole(null);
    setCurrentView('dashboard');
  };

  if (!userRole) {
    return <Auth onLogin={handleLogin} />;
  }

  const renderDashboard = () => {
    switch (userRole) {
      case 'admin':
        if (currentView === 'staff-mgmt') {
          return <StaffManagement onBack={() => setCurrentView('dashboard')} />;
        }
        return <AdminDashboard onManageStaff={() => setCurrentView('staff-mgmt')} />;
      case 'teacher':
        return <TeacherDashboard />;
      case 'student':
        return currentView === 'dashboard' ? (
          <StudentDashboard onPay={() => setCurrentView('payment')} />
        ) : (
          <PaymentGateway 
            amount={420} 
            onBack={() => setCurrentView('dashboard')} 
            onSuccess={() => setCurrentView('dashboard')}
          />
        );
      default:
        return <Auth onLogin={handleLogin} />;
    }
  };

  return (
    <MainLayout onLogout={handleLogout} userRole={userRole}>
      {renderDashboard()}
    </MainLayout>
  );
}

export default App;
