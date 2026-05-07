/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Box, ShoppingBag, Users, Settings, LogOut, ChevronRight, User } from 'lucide-react';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user: currentUser } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/admin' },
    { name: 'Sản phẩm', icon: Box, path: '/admin/products' },
    { name: 'Đơn hàng', icon: ShoppingBag, path: '/admin/orders' },
    { name: 'Người dùng', icon: Users, path: '/admin/users' },
    { name: 'Hồ sơ', icon: User, path: '/admin/profile' },
    { name: 'Cài đặt', icon: Settings, path: '/admin/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden lg:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-indigo-600 p-1 rounded-lg">
              <Box className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">AdminPanel</span>
          </Link>
        </div>
        
        <nav className="flex-1 p-4 space-y-1">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={cn(
                  "flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-all group",
                  isActive 
                    ? "bg-indigo-50 text-indigo-600 shadow-sm" 
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                <div className="flex items-center">
                  <item.icon className={cn("h-5 w-5 mr-3", isActive ? "text-indigo-600" : "text-gray-400 group-hover:text-gray-600")} />
                  {item.name}
                </div>
                {isActive && <ChevronRight className="h-4 w-4" />}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <button 
            onClick={handleLogout}
            className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-all"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Admin Header */}
        <header className="h-16 bg-white border-b border-gray-200 px-8 flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-widest">
            {menuItems.find(i => i.path === location.pathname)?.name || 'Admin'}
          </h2>
          <Link to="/admin/profile" className="flex items-center space-x-4 hover:opacity-80 transition-opacity">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-900">{currentUser?.name || 'Quản trị viên'}</p>
              <p className="text-xs text-gray-500 font-medium whitespace-nowrap">{currentUser?.email || 'admin@bookhub.com'}</p>
            </div>
            <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-black text-sm ring-2 ring-indigo-50">
              {currentUser?.name?.[0].toUpperCase() || 'A'}
            </div>
          </Link>
        </header>

        {/* Dynamic Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
