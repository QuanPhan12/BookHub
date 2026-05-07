/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  ExternalLink, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  MoreVertical,
  Truck,
  Package
} from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { Order } from '../types';
import { motion } from 'motion/react';

interface AdminOrdersProps {
  orders: Order[];
  onUpdateOrder: (order: Order) => void;
}

export default function AdminOrders({ orders, onUpdateOrder }: AdminOrdersProps) {
  const handleStatusChange = (order: Order, newStatus: Order['status']) => {
    onUpdateOrder({ ...order, status: newStatus });
  };
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered': return 'text-green-600 bg-green-50 border-green-100';
      case 'processing': return 'text-blue-600 bg-blue-50 border-blue-100';
      case 'shipped': return 'text-indigo-600 bg-indigo-50 border-indigo-100';
      case 'cancelled': return 'text-red-600 bg-red-50 border-red-100';
      default: return 'text-amber-600 bg-amber-50 border-amber-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return CheckCircle2;
      case 'processing': return Clock;
      case 'shipped': return Truck;
      case 'cancelled': return XCircle;
      default: return Package;
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 mb-2">Quản lý Đơn hàng</h1>
          <p className="text-gray-500">Xem và xử lý tất cả đơn hàng từ khách hàng</p>
        </div>
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <input
              type="text"
              placeholder="Tìm mã đơn, tên khách..."
              className="w-full pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 shadow-sm"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <button className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-indigo-600 transition-all shadow-sm">
            <Filter className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-50">
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Đơn hàng</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Khách hàng</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Ngày đặt</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Tổng tiền</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Trạng thái</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {orders.length > 0 ? orders.map((order) => {
                const StatusIcon = getStatusIcon(order.status);
                return (
                  <motion.tr 
                    key={order.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-8 py-6">
                      <div className="flex items-center space-x-3">
                        <div className="bg-indigo-50 p-2.5 rounded-xl">
                          <ShoppingBag className="h-5 w-5 text-indigo-600" />
                        </div>
                        <div>
                          <span className="text-sm font-black text-gray-900 block uppercase tracking-tight">#{order.id.split('-')[1]}</span>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{order.items.length} sản phẩm</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-gray-900">{order.customerName}</span>
                        <span className="text-xs text-gray-500">{order.customerEmail}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-sm text-gray-500 font-medium">
                      {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                    </td>
                    <td className="px-8 py-6 text-sm font-black text-gray-900">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="px-8 py-6">
                      <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${getStatusColor(order.status)}`}>
                        <StatusIcon className="h-3 w-3 mr-1.5" />
                        {order.status}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex justify-end space-x-2">
                        {order.status === 'pending' && (
                          <button 
                            onClick={() => handleStatusChange(order, 'processing')}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-xl transition-all border border-transparent"
                            title="Xác nhận"
                          >
                            <Clock className="h-4 w-4" />
                          </button>
                        )}
                        {order.status === 'processing' && (
                          <button 
                            onClick={() => handleStatusChange(order, 'delivered')}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-xl transition-all border border-transparent"
                            title="Hoàn thành"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        )}
                        <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-100">
                          <ExternalLink className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                );
              }) : (
                <tr>
                  <td colSpan={6} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center">
                      <Package className="h-12 w-12 text-gray-200 mb-4" />
                      <p className="text-gray-400 font-bold italic">Chưa có đơn hàng nào được đặt</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
