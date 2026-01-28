import React from 'react';
import { Bell, Menu } from 'lucide-react';
import { Tab } from '../types';

interface MobileLayoutProps {
  children: React.ReactNode;
}

export const MobileLayout: React.FC<MobileLayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white dark:bg-gray-900 relative overflow-hidden">
      {children}
    </div>
  );
};

interface HeaderProps {
  title?: string;
}

export const Header: React.FC<HeaderProps> = ({ title }) => {
  if (!title) return null;
  
  return (
    <header className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 px-6 py-4 pt-safe transition-colors">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">{title}</h1>
        <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-full transition-colors relative">
          <Bell className="w-5 h-5 text-gray-600 dark:text-gray-300" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
      </div>
    </header>
  );
};

interface BottomNavProps {
  currentTab: Tab;
  onTabChange: (tab: Tab) => void;
  language: 'vi' | 'en';
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onTabChange, language }) => {
  const tabs = [
    { 
      id: Tab.HOME, 
      icon: '🏠', 
      label: language === 'vi' ? 'Trang chủ' : 'Home' 
    },
    { 
      id: Tab.DEALS, 
      icon: '🎁', 
      label: language === 'vi' ? 'Ưu đãi' : 'Deals' 
    },
    { 
      id: Tab.WALLET, 
      icon: '💰', 
      label: language === 'vi' ? 'Ví' : 'Wallet' 
    },
    { 
      id: Tab.ACCOUNT, 
      icon: '👤', 
      label: language === 'vi' ? 'Tài khoản' : 'Account' 
    },
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 border-t border-gray-100 dark:border-gray-700 pb-safe transition-colors">
      <div className="grid grid-cols-4 gap-1 px-2 pt-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            data-testid={`bottom-nav-${tab.id}`}
            className={`flex flex-col items-center justify-center py-2 px-1 rounded-xl transition-all ${
              currentTab === tab.id
                ? 'bg-primary/10 text-primary dark:bg-primary/20'
                : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <span className="text-2xl mb-1">{tab.icon}</span>
            <span className="text-[10px] font-semibold">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};