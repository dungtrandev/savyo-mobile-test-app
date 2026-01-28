import React, { useState } from 'react';
import { Button } from '../components/UI';
import { ArrowUpRight, ArrowDownLeft, Clock, CheckCircle, XCircle, TrendingUp } from 'lucide-react';
import { Transaction } from '../types';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell } from 'recharts';

export const Wallet: React.FC = () => {
  const [balance] = useState(1250000);
  const [pendingCashback] = useState(350000);

  const transactions: Transaction[] = [
    {
      id: '1',
      type: 'cashback',
      amount: 125000,
      date: '2025-01-27',
      status: 'success',
      description: 'Hoàn tiền từ Shopee',
      platform: 'Shopee',
    },
    {
      id: '2',
      type: 'withdraw',
      amount: -500000,
      date: '2025-01-26',
      status: 'success',
      description: 'Rút tiền về ngân hàng',
    },
    {
      id: '3',
      type: 'cashback',
      amount: 89000,
      date: '2025-01-25',
      status: 'pending',
      description: 'Hoàn tiền từ Lazada',
      platform: 'Lazada',
    },
    {
      id: '4',
      type: 'redeem',
      amount: -50000,
      date: '2025-01-24',
      status: 'success',
      description: 'Đổi voucher Grab',
    },
    {
      id: '5',
      type: 'cashback',
      amount: 156000,
      date: '2025-01-23',
      status: 'success',
      description: 'Hoàn tiền từ Tiki',
      platform: 'Tiki',
    },
  ];

  const chartData = [
    { name: 'T2', value: 180000 },
    { name: 'T3', value: 250000 },
    { name: 'T4', value: 320000 },
    { name: 'T5', value: 280000 },
    { name: 'T6', value: 420000 },
    { name: 'T7', value: 350000 },
    { name: 'CN', value: 290000 },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'pending':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'success':
        return 'Thành công';
      case 'pending':
        return 'Đang xử lý';
      case 'failed':
        return 'Thất bại';
      default:
        return status;
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar">
      {/* Balance Card */}
      <div className="bg-gradient-to-br from-primary via-blue-600 to-purple-600 p-6 m-6 rounded-3xl shadow-2xl">
        <div className="text-white/80 text-sm mb-1">Số dư khả dụng</div>
        <div className="text-white text-4xl font-bold mb-4">
          {balance.toLocaleString('vi-VN')}₫
        </div>
        
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-3 mb-4">
          <div className="flex justify-between items-center">
            <span className="text-white/80 text-sm">Hoàn tiền chờ</span>
            <span className="text-white font-semibold">{pendingCashback.toLocaleString('vi-VN')}₫</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button variant="outline" className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm" data-testid="withdraw-button">
            <ArrowUpRight className="w-4 h-4" />
            Rút tiền
          </Button>
          <Button variant="outline" className="bg-white/20 border-white/30 text-white hover:bg-white/30 backdrop-blur-sm" data-testid="topup-button">
            <ArrowDownLeft className="w-4 h-4" />
            Nạp tiền
          </Button>
        </div>
      </div>

      {/* Stats Chart */}
      <div className="px-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-lg">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="font-bold text-gray-900 dark:text-white">Hoàn tiền 7 ngày qua</h3>
          </div>
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={chartData}>
              <XAxis dataKey="name" tick={{ fill: '#9CA3AF', fontSize: 12 }} />
              <YAxis hide />
              <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === chartData.length - 1 ? '#1E88E5' : '#E5E7EB'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Transactions */}
      <div className="px-6 pb-6">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Lịch sử giao dịch</h3>
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-md hover:shadow-lg transition-all"
              data-testid={`transaction-${tx.id}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      tx.type === 'cashback'
                        ? 'bg-green-100 dark:bg-green-900/20'
                        : tx.type === 'withdraw'
                        ? 'bg-red-100 dark:bg-red-900/20'
                        : 'bg-orange-100 dark:bg-orange-900/20'
                    }`}
                  >
                    {tx.type === 'cashback' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-600" />
                    ) : tx.type === 'withdraw' ? (
                      <ArrowUpRight className="w-5 h-5 text-red-600" />
                    ) : (
                      <span className="text-xl">🎁</span>
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white text-sm">
                      {tx.description}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      {getStatusIcon(tx.status)}
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {getStatusText(tx.status)} • {tx.date}
                      </span>
                    </div>
                  </div>
                </div>
                <div
                  className={`font-bold text-lg ${
                    tx.amount > 0 ? 'text-green-600' : 'text-gray-900 dark:text-white'
                  }`}
                >
                  {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString('vi-VN')}₫
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};