/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TrendingUp, ShoppingBag, Users, DollarSign, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { motion } from 'motion/react';
import { formatCurrency } from '../lib/utils';
import { Order, User } from '../types';

interface AdminDashboardProps {
  orders: Order[];
  users: User[];
}

export default function AdminDashboard({ orders, users }: AdminDashboardProps) {
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  
  const stats = [
    { name: 'Doanh thu', value: totalRevenue, icon: DollarSign, trend: '+12.5%', isUp: true },
    { name: 'Đơn hàng', value: orders.length, icon: ShoppingBag, trend: '+5.2%', isUp: true },
    { name: 'Người dùng', value: users.length, icon: Users, trend: '+18.1%', isUp: true },
    { name: 'Tỷ lệ chuyển đổi', value: '3.2%', icon: TrendingUp, trend: '-0.4%', isUp: false },
  ];

  const recentOrders = orders.slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="bg-indigo-50 p-3 rounded-2xl">
                <stat.icon className="h-6 w-6 text-indigo-600" />
              </div>
              <div className={`flex items-center space-x-1 text-xs font-bold px-2 py-1 rounded-full ${
                stat.isUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
              }`}>
                <span>{stat.trend}</span>
                {stat.isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
              </div>
            </div>
            <p className="text-sm font-medium text-gray-500 mb-1">{stat.name}</p>
            <h3 className="text-2xl font-black text-gray-900">
              {typeof stat.value === 'number' ? formatCurrency(stat.value) : stat.value}
            </h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="font-bold text-gray-900">Đơn hàng gần đây</h3>
            <button className="text-xs font-bold text-indigo-600 uppercase tracking-widest hover:text-indigo-700 transition-colors">
              Xem tất cả
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="text-xs font-bold text-gray-400 uppercase tracking-widest bg-white">
                  <th className="px-6 py-4">ID Đơn</th>
                  <th className="px-6 py-4">Khách hàng</th>
                  <th className="px-6 py-4">Tổng tiền</th>
                  <th className="px-6 py-4">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.length > 0 ? recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">#{order.id.split('-')[1]}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 font-medium">{order.customerName}</td>
                    <td className="px-6 py-4 text-sm font-bold text-gray-900">{formatCurrency(order.total)}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        order.status === 'delivered' ? 'bg-green-50 text-green-600' :
                        order.status === 'pending' ? 'bg-amber-50 text-amber-600' :
                        'bg-indigo-50 text-indigo-600'
                      }`}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-gray-400 italic">Chưa có đơn hàng nào</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Popular Categories */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-6">Danh mục phổ biến</h3>
          <div className="space-y-6">
            {[
              { name: 'Sách Kỹ năng', progress: 85, color: 'indigo' },
              { name: 'Tài liệu Lập trình', progress: 72, color: 'blue' },
              { name: 'Sách Kinh tế', progress: 45, color: 'amber' },
              { name: 'Văn học nước ngoài', progress: 30, color: 'green' },
              { name: 'Tài liệu Ngoại ngữ', progress: 20, color: 'red' },
            ].map((cat) => (
              <div key={cat.name}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-gray-700">{cat.name}</span>
                  <span className="text-xs font-bold text-gray-400">{cat.progress}%</span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${cat.progress}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`h-full bg-${cat.color}-500 rounded-full`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
