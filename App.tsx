import React, { useState, useEffect } from 'react';
import { MobileLayout, Header, BottomNav } from './components/Layout';
import { Button, Input, Toast, SavyoLogo } from './components/UI';
import { Tab } from './types';
import { Home } from './pages/Home';
import { Wallet } from './pages/Wallet';
import { Deals } from './pages/Deals';
import { Account } from './pages/Account';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentTab, setCurrentTab] = useState<Tab>(Tab.HOME);
  
  // Auth State
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState(false);
  const [socialLoading, setSocialLoading] = useState<'google' | 'facebook' | null>(null);

  // Settings State (Lifted Up)
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [language, setLanguage] = useState<'vi' | 'en'>('vi');

  // Apply Dark Mode Side Effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleAuth = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsLoggedIn(true);
    }, 1200);
  };

  const handleSocialLogin = (provider: 'google' | 'facebook') => {
      setSocialLoading(provider);
      setTimeout(() => {
          setSocialLoading(null);
          setIsLoggedIn(true);
      }, 1500);
  }

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex flex-col justify-center max-w-md mx-auto relative overflow-hidden transition-colors">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none opacity-50"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary/10 rounded-full blur-3xl -ml-20 -mb-20 pointer-events-none opacity-50"></div>

        <div className="w-full px-8 z-10">
          <div className="flex flex-col items-center mb-10">
             <div className="w-28 h-28 mb-6 shadow-2xl shadow-blue-500/20 rounded-[2rem] overflow-hidden relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 transform hover:scale-105 transition-transform duration-500 p-2">
                <SavyoLogo className="w-full h-full" />
             </div>
             <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2 tracking-tight">
                 {authMode === 'login' ? 'Xin chào!' : 'Tạo tài khoản'}
             </h1>
             <p className="text-gray-500 dark:text-gray-400 text-center max-w-[250px]">
                 {authMode === 'login' ? 'Đăng nhập để bắt đầu hoàn tiền' : 'Tham gia cộng đồng mua sắm thông minh'}
             </p>
          </div>

          <div className="space-y-4">
            {authMode === 'register' && (
                <Input placeholder="Họ và tên" className="bg-gray-50 dark:bg-gray-800 dark:text-white border-transparent focus:bg-white dark:focus:bg-gray-700 h-12" />
            )}
            <Input placeholder="Số điện thoại" type="tel" className="bg-gray-50 dark:bg-gray-800 dark:text-white border-transparent focus:bg-white dark:focus:bg-gray-700 h-12" />
            <Input placeholder="Mật khẩu" type="password" className="bg-gray-50 dark:bg-gray-800 dark:text-white border-transparent focus:bg-white dark:focus:bg-gray-700 h-12" />
            
            {authMode === 'login' && (
                <div className="flex justify-end">
                    <button className="text-xs font-semibold text-primary hover:text-primary-dark transition-colors">Quên mật khẩu?</button>
                </div>
            )}

            <Button fullWidth onClick={handleAuth} isLoading={isLoading} className="mt-2 h-14 text-base font-bold rounded-2xl shadow-blue-500/25">
              {authMode === 'login' ? 'Đăng nhập' : 'Đăng ký'}
            </Button>
            
            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-100 dark:border-gray-800"></div>
                </div>
                <div className="relative flex justify-center text-[10px] font-bold uppercase text-gray-400 tracking-wider">
                    <span className="px-3 bg-white dark:bg-gray-900">Hoặc tiếp tục với</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Button 
                    variant="google" 
                    className="h-12 flex items-center justify-center gap-2 dark:bg-gray-800 dark:text-white dark:border-gray-700 rounded-xl"
                    onClick={() => handleSocialLogin('google')}
                    isLoading={socialLoading === 'google'}
                >
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="Google" />
                    <span className="text-sm font-semibold">Google</span>
                </Button>
                <Button 
                    variant="facebook" 
                    className="h-12 flex items-center justify-center gap-2 rounded-xl"
                    onClick={() => handleSocialLogin('facebook')}
                    isLoading={socialLoading === 'facebook'}
                >
                    <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9.99998 11.9999V22H14V11.9999H17.0001L18.0001 7.9999H14V5.9999C14 4.9089 14.3996 4.3999 15.4996 4.3999H18.0001V0.399902H14.9996C11.3996 0.399902 9.99998 1.9999 9.99998 4.9999V7.9999H7.00002V11.9999H9.99998Z"></path></svg>
                    <span className="text-sm font-semibold">Facebook</span>
                </Button>
            </div>
          </div>

          <div className="mt-8 text-center pb-6">
             <p className="text-gray-500 dark:text-gray-400 text-sm">
                 {authMode === 'login' ? 'Chưa có tài khoản?' : 'Đã có tài khoản?'}
                 <button 
                    onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                    className="font-bold text-primary ml-1 hover:underline transition-all"
                 >
                     {authMode === 'login' ? 'Đăng ký ngay' : 'Đăng nhập'}
                 </button>
             </p>
          </div>
        </div>
      </div>
    );
  }

  // --- Main App Content ---
  const renderContent = () => {
    switch (currentTab) {
      case Tab.HOME:
        return <Home onNavigateToDeals={() => setCurrentTab(Tab.DEALS)} />;
      case Tab.DEALS:
        return <Deals />;
      case Tab.WALLET:
        return <Wallet />;
      case Tab.ACCOUNT:
        return (
          <Account 
            onLogout={() => setIsLoggedIn(false)} 
            isDarkMode={isDarkMode}
            onToggleTheme={() => setIsDarkMode(!isDarkMode)}
            language={language}
            onToggleLanguage={(lang) => setLanguage(lang)}
          />
        );
      default:
        return <Home onNavigateToDeals={() => setCurrentTab(Tab.DEALS)} />;
    }
  };

  const getHeaderTitle = () => {
      if (currentTab === Tab.ACCOUNT) return language === 'vi' ? 'Tài khoản' : 'Account';
      if (currentTab === Tab.WALLET) return language === 'vi' ? 'Ví Savyo' : 'Savyo Wallet';
      return undefined;
  }

  return (
    <MobileLayout>
      {/* Dynamic Header based on Tab */}
      <Header 
        title={getHeaderTitle()} 
      />
      
      <main className="flex-1 overflow-y-auto no-scrollbar bg-gray-50 dark:bg-gray-900 transition-colors">
        {renderContent()}
      </main>

      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} language={language} />
    </MobileLayout>
  );
};

export default App;