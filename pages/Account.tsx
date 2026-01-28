import React from 'react';
import { Button } from '../components/UI';
import { LogOut, Moon, Sun, Globe, ChevronRight, User, Bell, Shield, HelpCircle, Heart } from 'lucide-react';

interface AccountProps {
  onLogout: () => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
  language: 'vi' | 'en';
  onToggleLanguage: (lang: 'vi' | 'en') => void;
}

export const Account: React.FC<AccountProps> = ({
  onLogout,
  isDarkMode,
  onToggleTheme,
  language,
  onToggleLanguage,
}) => {
  const user = {
    name: 'Nguyễn Văn A',
    phone: '0901234567',
    avatarUrl: 'https://ui-avatars.com/api/?name=Nguyen+Van+A&background=1E88E5&color=fff&size=200',
  };

  const settingsSections = [
    {
      title: language === 'vi' ? 'Cài đặt chung' : 'General Settings',
      items: [
        {
          icon: isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />,
          label: language === 'vi' ? 'Chế độ tối' : 'Dark Mode',
          action: 'toggle-theme',
          hasToggle: true,
          value: isDarkMode,
        },
        {
          icon: <Globe className="w-5 h-5" />,
          label: language === 'vi' ? 'Ngôn ngữ' : 'Language',
          action: 'language',
          value: language === 'vi' ? 'Tiếng Việt' : 'English',
        },
        {
          icon: <Bell className="w-5 h-5" />,
          label: language === 'vi' ? 'Thông báo' : 'Notifications',
          action: 'notifications',
        },
      ],
    },
    {
      title: language === 'vi' ? 'Tài khoản' : 'Account',
      items: [
        {
          icon: <User className="w-5 h-5" />,
          label: language === 'vi' ? 'Thông tin cá nhân' : 'Profile Information',
          action: 'profile',
        },
        {
          icon: <Shield className="w-5 h-5" />,
          label: language === 'vi' ? 'Bảo mật' : 'Security',
          action: 'security',
        },
      ],
    },
    {
      title: language === 'vi' ? 'Hỗ trợ' : 'Support',
      items: [
        {
          icon: <HelpCircle className="w-5 h-5" />,
          label: language === 'vi' ? 'Trợ giúp' : 'Help Center',
          action: 'help',
        },
        {
          icon: <Heart className="w-5 h-5" />,
          label: language === 'vi' ? 'Về Savyo' : 'About Savyo',
          action: 'about',
        },
      ],
    },
  ];

  const handleAction = (action: string) => {
    switch (action) {
      case 'toggle-theme':
        onToggleTheme();
        break;
      case 'language':
        onToggleLanguage(language === 'vi' ? 'en' : 'vi');
        break;
      default:
        console.log('Action:', action);
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar bg-gray-50 dark:bg-gray-900">
      {/* Profile Header */}
      <div className="bg-gradient-to-br from-primary via-blue-600 to-purple-600 p-6 pt-8">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white/30 shadow-xl">
            <img src={user.avatarUrl} alt={user.name} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h2 className="text-white text-xl font-bold mb-1">{user.name}</h2>
            <p className="text-white/80 text-sm">{user.phone}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 text-center">
            <div className="text-white text-lg font-bold mb-1">24</div>
            <div className="text-white/80 text-xs">{language === 'vi' ? 'Deals' : 'Deals'}</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 text-center">
            <div className="text-white text-lg font-bold mb-1">15</div>
            <div className="text-white/80 text-xs">{language === 'vi' ? 'Voucher' : 'Vouchers'}</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 text-center">
            <div className="text-white text-lg font-bold mb-1">⭐ 4.9</div>
            <div className="text-white/80 text-xs">{language === 'vi' ? 'Xếp hạng' : 'Rating'}</div>
          </div>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="p-4 space-y-4">
        {settingsSections.map((section, sectionIdx) => (
          <div key={sectionIdx} className="bg-white dark:bg-gray-800 rounded-3xl shadow-md overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
              <h3 className="font-bold text-gray-900 dark:text-white text-sm">{section.title}</h3>
            </div>
            <div className="divide-y divide-gray-100 dark:divide-gray-700">
              {section.items.map((item, itemIdx) => (
                <button
                  key={itemIdx}
                  onClick={() => handleAction(item.action)}
                  data-testid={`setting-${item.action}`}
                  className="w-full flex items-center justify-between px-4 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="text-primary dark:text-blue-400">{item.icon}</div>
                    <span className="text-gray-900 dark:text-white font-medium text-sm">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.hasToggle ? (
                      <div
                        className={`w-12 h-6 rounded-full transition-colors ${
                          item.value ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full shadow-md transform transition-transform mt-0.5 ${
                            item.value ? 'translate-x-6 ml-1' : 'translate-x-1'
                          }`}
                        ></div>
                      </div>
                    ) : item.value ? (
                      <span className="text-gray-500 dark:text-gray-400 text-sm">{item.value}</span>
                    ) : (
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Logout Button */}
      <div className="p-4 pb-6">
        <Button
          variant="outline"
          fullWidth
          onClick={onLogout}
          data-testid="logout-button"
          className="border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
        >
          <LogOut className="w-5 h-5" />
          {language === 'vi' ? 'Đăng xuất' : 'Logout'}
        </Button>
      </div>

      {/* Footer */}
      <div className="text-center pb-safe px-4 pb-6">
        <p className="text-gray-400 dark:text-gray-500 text-xs">
          Savyo v1.0.0
        </p>
        <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">
          {language === 'vi' ? 'Made with' : 'Made with'} ❤️ {language === 'vi' ? 'tại Việt Nam' : 'in Vietnam'}
        </p>
      </div>
    </div>
  );
};