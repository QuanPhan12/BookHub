/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  MoreVertical,
  Shield,
  User as UserIcon,
  Mail,
  Calendar,
  Lock,
  Trash2,
  Edit2
} from 'lucide-react';
import { User } from '../types';
import { motion } from 'motion/react';

interface AdminUsersProps {
  users: User[];
}

export default function AdminUsers({ users }: AdminUsersProps) {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 mb-2">Quản lý Thành viên</h1>
          <p className="text-gray-500">Danh sách người dùng đã đăng ký tài khoản trên hệ thống</p>
        </div>
        <div className="flex items-center space-x-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <input
              type="text"
              placeholder="Tìm theo tên, email..."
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
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Thành viên</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Email</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Vai trò</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest">Trạng thái</th>
                <th className="px-8 py-5 text-xs font-black text-gray-400 uppercase tracking-widest text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {users.map((user) => (
                <motion.tr 
                  key={user.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-white font-black text-sm ${user.role === 'admin' ? 'bg-indigo-600' : 'bg-gray-200'}`}>
                        {user.name[0].toUpperCase()}
                      </div>
                      <div>
                        <span className="text-sm font-bold text-gray-900 block">{user.name}</span>
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">ID: {user.id}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center text-sm text-gray-600">
                      <Mail className="h-3 w-3 mr-2 text-gray-400" />
                      {user.email}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider border ${
                      user.role === 'admin' 
                      ? 'text-indigo-600 bg-indigo-50 border-indigo-100' 
                      : 'text-gray-600 bg-gray-50 border-gray-100'
                    }`}>
                      {user.role === 'admin' ? <Shield className="h-3 w-3 mr-1.5" /> : <UserIcon className="h-3 w-3 mr-1.5" />}
                      {user.role}
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2" />
                      <span className="text-xs font-bold text-gray-900 uppercase">Active</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end space-x-2">
                       <button className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-100">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-red-500 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-100">
                        <Trash2 className="h-4 w-4" />
                      </button>
                      <button className="p-2 text-gray-400 hover:text-gray-900 hover:bg-white rounded-xl transition-all border border-transparent hover:border-gray-100">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-6">
          <div className="bg-indigo-50 p-4 rounded-2xl">
            <Users className="h-6 w-6 text-indigo-600" />
          </div>
          <div>
            <p className="text-2xl font-black text-gray-900">{users.length}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tổng thành viên</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-6">
          <div className="bg-green-50 p-4 rounded-2xl">
            <Calendar className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <p className="text-2xl font-black text-gray-900">{users.filter(u => u.role === 'user').length}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Khách hàng mới</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center space-x-6">
          <div className="bg-amber-50 p-4 rounded-2xl">
            <Lock className="h-6 w-6 text-amber-600" />
          </div>
          <div>
            <p className="text-2xl font-black text-gray-900">{users.filter(u => u.role === 'admin').length}</p>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Quản trị viên</p>
          </div>
        </div>
      </div>
    </div>
  );
}
