/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ShieldCheck, 
  CreditCard, 
  Truck, 
  ArrowLeft, 
  CheckCircle2, 
  Lock,
  Smartphone,
  Wallet
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem, Order, SystemSettings } from '../types';
import { formatCurrency } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';

interface CheckoutProps {
  cart: CartItem[];
  onClearCart: () => void;
  onAddOrder: (order: Order) => void;
  settings: SystemSettings;
}

export default function Checkout({ cart, onClearCart, onAddOrder, settings }: CheckoutProps) {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);
  
  // Default to first enabled payment method
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'momo' | 'cod'>(
    settings.paymentMethods.stripe ? 'card' : settings.paymentMethods.momo ? 'momo' : 'cod'
  );

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      const newOrder: Order = {
        id: `ord-${Math.random().toString(36).substr(2, 9)}`,
        userId: user?.id || 'guest',
        items: [...cart],
        total,
        status: 'pending',
        createdAt: new Date().toISOString(),
        customerName: user?.name || 'Guest',
        customerEmail: user?.email || 'guest@example.com'
      };

      onAddOrder(newOrder);
      setIsProcessing(false);
      setIsDone(true);
      onClearCart();
    }, 2000);
  };

  if (isDone) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center p-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white p-12 rounded-[32px] text-center shadow-2xl shadow-green-500/10 border border-green-50"
        >
          <div className="bg-green-100 p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-8">
            <CheckCircle2 className="h-10 w-10 text-green-600" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Thanh toán thành công!</h2>
          <p className="text-gray-500 mb-10 leading-relaxed">
            Cảm ơn bạn đã mua sắm tại BookHub. Đơn hàng của bạn đang được xử lý. 
            Bạn có thể đọc sách số ngay trong thư viện.
          </p>
          <div className="space-y-4">
            <button
              onClick={() => navigate('/library')}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all"
            >
              Vào thư viện đọc sách
            </button>
            <button
              onClick={() => navigate('/')}
              className="w-full bg-white text-gray-500 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all"
            >
              Về trang chủ
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button
        onClick={() => navigate('/cart')}
        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4 mr-2" />
        Quay lại giỏ hàng
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Checkout Form */}
        <div className="space-y-10">
          <section>
            <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center">
              <span className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center text-sm mr-4">1</span>
              Thông tin nhận hàng
            </h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Họ và tên</label>
                <input
                  type="text"
                  required
                  defaultValue={user?.name}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Số điện thoại</label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Email</label>
                <input
                  type="email"
                  defaultValue={user?.email}
                  disabled
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm opacity-50 cursor-not-allowed"
                />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Địa chỉ giao hàng</label>
                <textarea
                  required
                  rows={3}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm"
                />
              </div>
            </form>
          </section>

          <section>
            <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center">
              <span className="w-8 h-8 bg-indigo-600 text-white rounded-lg flex items-center justify-center text-sm mr-4">2</span>
              Phương thức thanh toán
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { id: 'card', name: 'Thẻ tín dụng', icon: CreditCard, enabled: settings.paymentMethods.stripe },
                { id: 'momo', name: 'Ví MoMo', icon: Smartphone, enabled: settings.paymentMethods.momo },
                { id: 'cod', name: 'Khi nhận hàng', icon: Wallet, enabled: settings.paymentMethods.cod },
              ].filter(m => m.enabled).map((method) => (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id as any)}
                  className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${
                    paymentMethod === method.id 
                      ? 'border-indigo-600 bg-indigo-50/50 text-indigo-600' 
                      : 'border-gray-100 hover:border-indigo-200 text-gray-400'
                  }`}
                >
                  <method.icon className="h-6 w-6 mb-3" />
                  <span className="text-xs font-bold uppercase tracking-wider">{method.name}</span>
                </button>
              ))}
            </div>
            
            {paymentMethod === 'card' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-6 p-6 bg-gray-50 rounded-2xl border border-gray-100"
              >
                <div className="flex items-center space-x-2 text-indigo-600 mb-6">
                   <Lock className="h-4 w-4" />
                   <span className="text-xs font-bold uppercase tracking-widest">Giao dịch được bảo mật</span>
                </div>
                <div className="space-y-4">
                  <input placeholder="Số thẻ" className="w-full px-4 py-3 bg-white border border-gray-100 rounded-xl text-sm" />
                  <div className="grid grid-cols-2 gap-4">
                    <input placeholder="MM/YY" className="px-4 py-3 bg-white border border-gray-100 rounded-xl text-sm" />
                    <input placeholder="CVC" className="px-4 py-3 bg-white border border-gray-100 rounded-xl text-sm" />
                  </div>
                </div>
              </motion.div>
            )}
          </section>
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-2xl shadow-indigo-500/10 sticky top-24">
            <h3 className="text-xl font-black text-gray-900 mb-8">Chi tiết đơn hàng</h3>
            <div className="space-y-6 mb-8 max-h-60 overflow-y-auto pr-4 scrollbar-hide">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center space-x-4">
                  <img src={item.image} className="h-16 w-12 object-cover rounded-lg shadow-sm" />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-gray-900 line-clamp-1">{item.title}</p>
                    <p className="text-xs text-gray-500 whitespace-nowrap">Số lượng: {item.quantity}</p>
                  </div>
                  <span className="text-sm font-bold">{formatCurrency(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="space-y-4 mb-8 pt-8 border-t border-gray-100">
               <div className="flex justify-between items-center text-gray-500 text-sm">
                <span>Tạm tính</span>
                <span className="font-bold text-gray-900">{formatCurrency(total)}</span>
              </div>
              <div className="flex justify-between items-center text-gray-500 text-sm">
                <span>Vận chuyển</span>
                <span className="text-green-600 font-bold">Miễn phí</span>
              </div>
              <div className="flex justify-between items-center pt-4">
                <span className="text-gray-900 font-bold">Tổng thanh toán</span>
                <span className="text-3xl font-black text-indigo-600">{formatCurrency(total)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              disabled={isProcessing}
              className={`w-full py-5 rounded-3xl font-black text-lg transition-all flex items-center justify-center space-x-3 shadow-xl ${
                isProcessing 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-200 active:scale-95'
              }`}
            >
              {isProcessing ? (
                <>
                  <div className="w-5 h-5 border-2 border-indigo-600 border-t-white rounded-full animate-spin" />
                  <span>Đang xử lý...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-6 w-6" />
                  <span>Xác nhận mua hàng</span>
                </>
              )}
            </button>
            <p className="text-[10px] text-gray-400 mt-6 text-center uppercase tracking-widest font-black opacity-50">
              Chính sách hoàn tiền trong 7 ngày đối với sách lỗi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
