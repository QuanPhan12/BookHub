/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { CartItem } from '../types';
import { formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Cart({ cart, onUpdateQuantity, onRemove }: CartProps) {
  const navigate = useNavigate();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="bg-gray-50 rounded-3xl p-12 lg:p-20 border-2 border-dashed border-gray-200">
          <div className="bg-white p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-8 shadow-sm">
            <ShoppingBag className="h-12 w-12 text-gray-300" />
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-4">Giỏ hàng trống</h2>
          <p className="text-gray-500 mb-8 max-w-sm mx-auto">Bạn chưa thêm sản phẩm nào vào giỏ hàng. Hãy khám phá kho sách của chúng tôi ngay!</p>
          <Link
            to="/shop"
            className="bg-indigo-600 text-white px-10 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
          >
            Đến cửa hàng
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-black text-gray-900 mb-12">Giỏ hàng của bạn</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-6">
          <AnimatePresence>
            {cart.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                className="flex items-center space-x-6 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
              >
                <div className="h-24 w-18 flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover rounded-xl shadow-sm"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 line-clamp-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{item.author}</p>
                  <div className="text-indigo-600 font-bold">{formatCurrency(item.price)}</div>
                </div>
                <div className="flex items-center bg-gray-50 p-1.5 rounded-xl border border-gray-100">
                  <button
                    onClick={() => onUpdateQuantity(item.id, -1)}
                    className="p-1 text-gray-400 hover:text-indigo-600 transition-colors"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center text-sm font-black text-gray-900">{item.quantity}</span>
                  <button
                    onClick={() => onUpdateQuantity(item.id, 1)}
                    className="p-1 text-gray-400 hover:text-indigo-600 transition-colors"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl sticky top-24">
            <h3 className="text-xl font-black text-gray-900 mb-8">Tổng đơn hàng</h3>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500">
                <span>Tạm tính</span>
                <span className="font-bold text-gray-900">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Phí vận chuyển</span>
                <span className="text-green-600 font-bold">Miễn phí</span>
              </div>
              <div className="h-px bg-gray-100 my-4" />
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900">Tổng cộng</span>
                <span className="text-2xl font-black text-indigo-600">{formatCurrency(subtotal)}</span>
              </div>
            </div>
            <button
              onClick={() => navigate('/checkout')}
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200"
            >
              <span>Thanh toán</span>
              <ArrowRight className="h-5 w-5" />
            </button>
            <p className="text-[10px] text-gray-400 mt-6 text-center uppercase tracking-widest font-bold">
              Thanh toán an toàn bảo mật 100%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
