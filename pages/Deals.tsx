import React, { useState } from 'react';
import { Button } from '../components/UI';
import { Search, Filter, TrendingUp, Star, ExternalLink } from 'lucide-react';
import { Deal } from '../types';

export const Deals: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  const deals: Deal[] = [
    {
      id: '1',
      title: 'Sale 12.12 - Giảm đến 50%',
      cashbackPercent: 15,
      imageUrl: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400',
      platform: 'Shopee',
    },
    {
      id: '2',
      title: 'Đồ điện tử - Hoàn 20%',
      cashbackPercent: 20,
      imageUrl: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=400',
      platform: 'Lazada',
    },
    {
      id: '3',
      title: 'Thời trang nam nữ - Flash Sale',
      cashbackPercent: 12,
      imageUrl: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400',
      platform: 'Tiki',
    },
    {
      id: '4',
      title: 'Mỹ phẩm chính hãng - Ưu đãi hot',
      cashbackPercent: 18,
      imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400',
      platform: 'Shopee',
    },
    {
      id: '5',
      title: 'Đồ gia dụng - Giá sock',
      cashbackPercent: 10,
      imageUrl: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400',
      platform: 'TikTok',
    },
    {
      id: '6',
      title: 'Sách văn phòng phẩm',
      cashbackPercent: 8,
      imageUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400',
      platform: 'Tiki',
    },
  ];

  const platforms = [
    { id: 'all', name: 'Tất cả', color: 'bg-gray-500' },
    { id: 'Shopee', name: 'Shopee', color: 'bg-orange-500' },
    { id: 'Lazada', name: 'Lazada', color: 'bg-blue-600' },
    { id: 'Tiki', name: 'Tiki', color: 'bg-blue-400' },
    { id: 'TikTok', name: 'TikTok', color: 'bg-black' },
  ];

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch = deal.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = selectedPlatform === 'all' || deal.platform === selectedPlatform;
    return matchesSearch && matchesPlatform;
  });

  return (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar bg-gray-50 dark:bg-gray-900">
      {/* Search Bar */}
      <div className="sticky top-0 bg-white dark:bg-gray-800 p-4 border-b border-gray-100 dark:border-gray-700 z-10">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm kiếm deal..."
            className="w-full pl-10 pr-4 py-3 rounded-full border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:border-primary focus:outline-none transition-all"
            data-testid="search-deals"
          />
        </div>
      </div>

      {/* Platform Filters */}
      <div className="bg-white dark:bg-gray-800 px-4 py-3 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setSelectedPlatform(platform.id)}
              data-testid={`filter-${platform.id}`}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                selectedPlatform === platform.id
                  ? `${platform.color} text-white`
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              {platform.name}
            </button>
          ))}
        </div>
      </div>

      {/* Hot Deals Banner */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 m-4 rounded-3xl shadow-lg">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-5 h-5 text-white" />
          <span className="text-white font-bold">🔥 HOT DEALS HÔM NAY</span>
        </div>
        <p className="text-white/90 text-sm">Hoàn tiền lên đến 20% cho đơn hàng đầu tiên!</p>
      </div>

      {/* Deals Grid */}
      <div className="px-4 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 dark:text-white">
            {filteredDeals.length} ưu đãi
          </h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {filteredDeals.map((deal) => (
            <div
              key={deal.id}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-all overflow-hidden group"
              data-testid={`deal-card-${deal.id}`}
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={deal.imageUrl}
                  alt={deal.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                  <Star className="w-3 h-3 fill-current" />
                  {deal.cashbackPercent}%
                </div>
                <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-bold text-gray-700">
                  {deal.platform}
                </div>
              </div>
              
              <div className="p-3">
                <h4 className="font-semibold text-sm text-gray-900 dark:text-white mb-2 line-clamp-2">
                  {deal.title}
                </h4>
                <Button
                  variant="primary"
                  className="w-full text-xs py-2 h-auto"
                  data-testid={`deal-button-${deal.id}`}
                >
                  <ExternalLink className="w-3 h-3" />
                  Xem deal
                </Button>
              </div>
            </div>
          ))}
        </div>

        {filteredDeals.length === 0 && (
          <div className="text-center py-12">
            <div className="inline-block p-4 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
              <Search className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500 dark:text-gray-400">Không tìm thấy deal phù hợp</p>
          </div>
        )}
      </div>
    </div>
  );
};