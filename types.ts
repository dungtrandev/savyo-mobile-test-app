export interface User {
  id: string;
  name: string;
  phone: string;
  avatarUrl: string;
}

export interface Transaction {
  id: string;
  type: 'cashback' | 'withdraw' | 'redeem';
  amount: number;
  date: string;
  status: 'pending' | 'success' | 'failed';
  description: string;
  platform?: string; // e.g., Shopee, Lazada
}

export interface Voucher {
  id: string;
  brand: string;
  value: number;
  cost: number;
  logoUrl: string;
  code?: string; // Only available after redemption
}

export interface Deal {
  id: string;
  title: string;
  cashbackPercent: number;
  imageUrl: string;
  platform: 'Shopee' | 'Lazada' | 'Tiki' | 'TikTok';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export enum Tab {
  HOME = 'home',
  DEALS = 'deals',
  WALLET = 'wallet',
  ACCOUNT = 'account'
}