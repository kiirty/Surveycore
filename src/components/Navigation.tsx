import React, { useState } from 'react';
import { LayoutDashboard, Hammer, BookOpen, BarChartBig, Bell, Mail, Sparkles, CheckCircle } from 'lucide-react';
import { USER_PROFILE_PICS } from '../data';

interface NavigationProps {
  currentTab: 'dashboard' | 'builder' | 'templates' | 'analytics';
  onChangeTab: (tab: 'dashboard' | 'builder' | 'templates' | 'analytics') => void;
  titleContext?: string;
}

export default function Navigation({ currentTab, onChangeTab, titleContext }: NavigationProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'Sarah Jenkins sent a new CSAT 5-star review!', time: '2h ago', read: false },
    { id: 2, text: 'Survey wave "Post-Purchase" hit 4,000+ responses!', time: '1d ago', read: true },
    { id: 3, text: 'Onboarding campaign draft update saved successfully.', time: '2d ago', read: true }
  ]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <>
      {/* Top Application Bar */}
      <header className="w-full sticky top-0 z-40 bg-[#08090A] border-b border-white/5 flex items-center justify-between px-6 py-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => onChangeTab('dashboard')}>
            <div className="w-2.5 h-2.5 rounded-full bg-[#4F46E5] shadow-[0_0_10px_#4F46E5]"></div>
            <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-100 to-slate-300 bg-clip-text text-transparent flex items-center gap-1.5 font-sans tracking-tight">
              <Sparkles className="w-5 h-5 text-[#818CF8]" />
              SurveyCore
            </span>
          </div>
          {titleContext && (
            <div className="hidden sm:flex items-center gap-2">
              <div className="h-4 w-[1px] bg-white/10 mx-2"></div>
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#818CF8] py-1 px-2.5 bg-[#4F46E5]/10 border border-[#4F46E5]/20 rounded-full">
                {titleContext}
              </span>
            </div>
          )}
        </div>

        {/* Desktop Header Middle Navigation */}
        <nav className="hidden md:flex items-center space-x-1.5">
          <button
            onClick={() => onChangeTab('dashboard')}
            className={`px-4 py-2 rounded-xl font-medium text-xs tracking-wider uppercase transition-all flex items-center gap-2 ${
              currentTab === 'dashboard'
                ? 'bg-[#4F46E5] text-white shadow-[0_0_12px_rgba(79,70,229,0.3)]'
                : 'text-[#8E9196] hover:text-[#F0F0F0] hover:bg-white/5'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => onChangeTab('builder')}
            className={`px-4 py-2 rounded-xl font-medium text-xs tracking-wider uppercase transition-all flex items-center gap-2 ${
              currentTab === 'builder'
                ? 'bg-[#4F46E5] text-white shadow-[0_0_12px_rgba(79,70,229,0.3)]'
                : 'text-[#8E9196] hover:text-[#F0F0F0] hover:bg-white/5'
            }`}
          >
            <Hammer className="w-4 h-4" />
            Builder
          </button>
          <button
            onClick={() => onChangeTab('templates')}
            className={`px-4 py-2 rounded-xl font-medium text-xs tracking-wider uppercase transition-all flex items-center gap-2 ${
              currentTab === 'templates'
                ? 'bg-[#4F46E5] text-white shadow-[0_0_12px_rgba(79,70,229,0.3)]'
                : 'text-[#8E9196] hover:text-[#F0F0F0] hover:bg-white/5'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            Templates
          </button>
          <button
            onClick={() => onChangeTab('analytics')}
            className={`px-4 py-2 rounded-xl font-medium text-xs tracking-wider uppercase transition-all flex items-center gap-2 ${
              currentTab === 'analytics'
                ? 'bg-[#4F46E5] text-white shadow-[0_0_12px_rgba(79,70,229,0.3)]'
                : 'text-[#8E9196] hover:text-[#F0F0F0] hover:bg-white/5'
            }`}
          >
            <BarChartBig className="w-4 h-4" />
            Analytics
          </button>
        </nav>

        {/* Right side Actions */}
        <div className="flex items-center gap-3 relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-10 h-10 flex items-center justify-center rounded-xl bg-[#121417] border border-white/5 hover:bg-white/5 transition-colors active:scale-95 text-[#818CF8] cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#4F46E5] rounded-full shadow-[0_0_8px_#4F46E5] animate-pulse"></span>
            )}
          </button>

          {/* Profile pic button */}
          <div className="flex items-center gap-2 bg-[#121417] border border-white/5 pl-2 pr-3 py-1.5 rounded-2xl cursor-pointer hover:bg-white/5 transition-all">
            <img
              alt="Alex Morgan profile headshot"
              className="w-7 h-7 rounded-lg border border-[#4F46E5]/20 object-cover"
              src={USER_PROFILE_PICS.alex}
            />
            <span className="hidden lg:block text-left">
              <span className="block font-semibold text-[#F0F0F0] text-xs leading-none">Alex Morgan</span>
              <span className="text-[9px] text-[#8E9196] font-mono mt-0.5 block">CS Manager</span>
            </span>
          </div>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <div className="absolute right-0 top-14 w-80 bg-[#121417] rounded-2xl shadow-2xl border border-white/10 z-50 overflow-hidden py-1 animate-in fade-in slide-in-from-top-2 duration-120">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-[#1C1E24]/35">
                <span className="font-bold text-[#F0F0F0] text-xs uppercase tracking-wider">Notifications</span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[10px] text-[#818CF8] hover:underline font-mono uppercase cursor-pointer"
                  >
                    Mark read
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto divide-y divide-white/5">
                {notifications.map(n => (
                  <div
                    key={n.id}
                    className={`px-4 py-3 hover:bg-white/5 transition-colors ${
                      !n.read ? 'bg-[#4F46E5]/5' : ''
                    }`}
                  >
                    <p className={`text-xs text-slate-300 ${!n.read ? 'text-[#F0F0F0] font-medium' : ''}`}>
                      {n.text}
                    </p>
                    <span className="text-[9px] text-[#8E9196] font-mono mt-1.5 block">{n.time}</span>
                  </div>
                ))}
              </div>
              <div className="px-4 py-2 bg-[#1C1E24]/50 text-center border-t border-white/5">
                <button
                  onClick={() => setShowNotifications(false)}
                  className="text-[10px] text-[#8E9196] hover:text-[#F0F0F0] font-mono uppercase tracking-wider w-full cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Global Bottom Navigation for Mobile devices */}
      <footer className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#08090A] border-t border-white/5 shadow-2xl pb-safe-bottom flex justify-around items-center h-16 shrink-0">
        <button
          onClick={() => onChangeTab('dashboard')}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1.5 ${
            currentTab === 'dashboard' ? 'text-white font-medium' : 'text-[#8E9196] hover:text-white'
          }`}
        >
          <LayoutDashboard className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-wide">Dashboard</span>
        </button>
        <button
          onClick={() => onChangeTab('builder')}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1.5 ${
            currentTab === 'builder' ? 'text-white font-medium' : 'text-[#8E9196] hover:text-white'
          }`}
        >
          <Hammer className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-wide">Builder</span>
        </button>
        <button
          onClick={() => onChangeTab('templates')}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1.5 ${
            currentTab === 'templates' ? 'text-white font-medium' : 'text-[#8E9196] hover:text-white'
          }`}
        >
          <BookOpen className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-wide">Templates</span>
        </button>
        <button
          onClick={() => onChangeTab('analytics')}
          className={`flex flex-col items-center justify-center flex-1 h-full py-1.5 ${
            currentTab === 'analytics' ? 'text-white font-medium' : 'text-[#8E9196] hover:text-white'
          }`}
        >
          <BarChartBig className="w-5 h-5 mb-0.5" />
          <span className="text-[10px] tracking-wide">Analytics</span>
        </button>
      </footer>
    </>
  );
}
