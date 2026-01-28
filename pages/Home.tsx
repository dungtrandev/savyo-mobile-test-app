import React, { useState, useEffect, useRef } from 'react';
import { Button } from '../components/UI';
import { Send, Sparkles, TrendingUp, Wallet, Gift } from 'lucide-react';
import { ChatMessage } from '../types';
import { GoogleGenerativeAI } from '@google/generative-ai';

interface HomeProps {
  onNavigateToDeals: () => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigateToDeals }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      if (!apiKey) {
        throw new Error('API key not found');
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
      
      const prompt = `Bạn là trợ lý AI của ứng dụng Savyo - ứng dụng hoàn tiền thông minh. Hãy trả lời câu hỏi sau một cách thân thiện và hữu ích: ${input}`;
      
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      const aiMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: text,
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'Xin lỗi, tôi đang gặp sự cố. Vui lòng thử lại sau.',
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Stats Cards */}
      <div className="bg-gradient-to-br from-primary to-blue-600 p-6 pt-8 pb-8">
        <h2 className="text-white text-2xl font-bold mb-6">Xin chào! 👋</h2>
        
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-white/80 text-xs mb-1">Hoàn tiền</div>
            <div className="text-white text-lg font-bold">1.2M₫</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-white/80 text-xs mb-1">Tháng này</div>
            <div className="text-white text-lg font-bold">350K₫</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
            <div className="text-white/80 text-xs mb-1">Deals</div>
            <div className="text-white text-lg font-bold">24</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-4 bg-white dark:bg-gray-900">
        <div className="grid grid-cols-3 gap-3">
          <button 
            onClick={onNavigateToDeals}
            className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-primary/10 to-blue-100 dark:from-primary/20 dark:to-blue-900/20 rounded-2xl hover:scale-105 transition-transform"
          >
            <Gift className="w-6 h-6 text-primary mb-2" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Ưu đãi</span>
          </button>
          
          <button className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-2xl hover:scale-105 transition-transform">
            <Wallet className="w-6 h-6 text-green-600 mb-2" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Nạp tiền</span>
          </button>
          
          <button className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 rounded-2xl hover:scale-105 transition-transform">
            <TrendingUp className="w-6 h-6 text-orange-600 mb-2" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">Thống kê</span>
          </button>
        </div>
      </div>

      {/* AI Chat Section */}
      <div className="flex-1 flex flex-col px-6 pb-4 bg-white dark:bg-gray-900">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="font-bold text-gray-900 dark:text-white">Trợ lý AI Savyo</h3>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto space-y-4 mb-4 no-scrollbar">
          {messages.length === 0 && (
            <div className="text-center py-8">
              <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <p className="text-gray-500 dark:text-gray-400 text-sm">Hỏi tôi bất cứ điều gì về cashback!</p>
            </div>
          )}
          
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-primary text-white rounded-br-sm'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-sm'
                }`}
              >
                <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 dark:bg-gray-800 px-4 py-3 rounded-2xl rounded-bl-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></span>
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Hỏi về cashback..."
            className="flex-1 px-4 py-3 rounded-full border-2 border-gray-200 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:border-primary focus:outline-none transition-all"
            data-testid="chat-input"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isTyping}
            data-testid="chat-send-button"
            className="p-3 bg-primary text-white rounded-full hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-110 active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};