import React, { useState, useEffect } from 'react';
import { Bell, X, Check, Info, AlertTriangle, Clock } from 'lucide-react';
import api from '../services/api';

const NotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 60000); // Poll every minute
    return () => clearInterval(interval);
  }, []);

  const fetchNotifications = async () => {
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.data);
      setUnreadCount(res.data.data.filter((n: any) => !n.read).length);
    } catch (err) {
      console.error('Failed to fetch notifications');
    }
  };

  const markAsRead = async (id: string) => {
    try {
      await api.patch(`/notifications/${id}/read`);
      setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
      setUnreadCount(prev => Math.max(0, prev - 1));
    } catch (err) {
      console.error('Failed to mark as read');
    }
  };

  return (
    <div className="relative">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 text-gray-400 hover:text-complex-teal transition-colors bg-white rounded-xl shadow-sm border border-gray-100"
      >
        <Bell size={20} />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full bg-complex-coral text-[10px] font-black text-white ring-2 ring-white">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)}></div>
          <div className="absolute right-0 mt-4 w-80 bg-white rounded-3xl shadow-2xl border border-gray-100 z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
              <h3 className="font-black text-gray-800 tracking-tight flex items-center">
                Notifications
                <span className="ml-2 px-2 py-0.5 bg-complex-teal/10 text-complex-teal text-[8px] rounded-full uppercase tracking-widest">Live</span>
              </h3>
              <button onClick={() => setIsOpen(false)}><X size={16} className="text-gray-400" /></button>
            </div>
            
            <div className="max-h-96 overflow-y-auto">
              {notifications.length === 0 ? (
                <div className="p-10 text-center">
                  <Clock className="mx-auto text-gray-200 mb-4" size={32} />
                  <p className="text-xs text-gray-400 font-medium">No alerts at the moment</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div 
                    key={n.id} 
                    className={`p-5 border-b border-gray-50 flex items-start space-x-4 hover:bg-gray-50 transition-colors relative ${!n.read ? 'bg-teal-50/30' : ''}`}
                  >
                    <div className={`mt-1 p-2 rounded-xl ${n.type === 'alert' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                      {n.type === 'alert' ? <AlertTriangle size={14} /> : <Info size={14} />}
                    </div>
                    <div className="flex-grow space-y-1">
                      <p className={`text-xs leading-relaxed ${!n.read ? 'font-bold text-gray-900' : 'text-gray-500 font-medium'}`}>
                        {n.message}
                      </p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter">
                        {new Date(n.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    {!n.read && (
                      <button 
                        onClick={() => markAsRead(n.id)}
                        className="p-1 text-complex-teal hover:bg-teal-100 rounded-lg transition-colors"
                      >
                        <Check size={14} />
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
            
            <div className="p-4 bg-gray-50 text-center">
                <button className="text-[10px] font-black uppercase tracking-widest text-complex-teal hover:text-complex-coral transition-colors">
                    View All Activity
                </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationCenter;
