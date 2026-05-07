/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion } from 'motion/react';
import { Mail, Lock, LogIn, Chrome, ShieldAlert, ArrowLeft } from 'lucide-react';
import { cn } from '../lib/utils';

export default function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Special case for demo convenience if someone types identifier Admin and password Admin123
    // We already have this in the seed data pool
    const loginEmail = (identifier === 'Admin' && password === 'Admin123') ? 'admin@bookhub.com' : identifier;

    const success = await login(loginEmail, password);
    if (success) {
      const savedUser = JSON.parse(localStorage.getItem('bookhub_user') || '{}');
      if (savedUser.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/');
      }
    } else {
      setError('Thông tin đăng nhập không chính xác. Vui lòng kiểm tra lại Email và Mật khẩu.');
    }
  };

  const handleGoogleLogin = async () => {
    // For demo, we just login with the first user in pool or a default
    // We pass the known password from seed data
    await login('user@example.com', 'password123');
    navigate('/');
  };

  const loginAsAdmin = async () => {
    // We pass the known password from seed data
    await login('admin@bookhub.com', 'Admin123');
    navigate('/admin');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-indigo-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-amber-50 rounded-full blur-3xl opacity-50" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-white p-8 rounded-3xl border border-gray-100 shadow-xl"
      >
        <Link to="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Quay lại trang chủ
        </Link>

        <div className="text-center mb-10">
          <h1 className="text-3xl font-black text-gray-900 mb-2">Chào mừng trở lại</h1>
          <p className="text-gray-500">Đăng nhập để truy cập tài khoản của bạn</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 animate-pulse">
              {error}
            </div>
          )}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Tên đăng nhập hoặc Email</label>
            <div className="relative">
              <input
                type="text"
                required
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                placeholder="Admin hoặc email của bạn"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
              />
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">Mật khẩu</label>
            <div className="relative">
              <input
                type="password"
                required
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input type="checkbox" className="rounded text-indigo-600 focus:ring-indigo-500" />
              <span className="text-gray-600 font-medium">Ghi nhớ mật khẩu</span>
            </label>
            <Link to="/forgot-password" className="text-indigo-600 font-bold hover:underline">Quên mật khẩu?</Link>
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
          >
            <LogIn className="h-5 w-5" />
            <span>Đăng nhập</span>
          </button>
        </form>

        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-100"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest font-bold">
            <span className="bg-white px-4 text-gray-400 text-[10px]">Hoặc tiếp tục với</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <button
            onClick={handleGoogleLogin}
            className="flex items-center justify-center space-x-3 bg-white border border-gray-200 py-3 rounded-2xl hover:bg-gray-50 transition-all text-sm font-bold text-gray-700"
          >
            <Chrome className="h-5 w-5 text-red-500" />
            <span>Google</span>
          </button>
          
          <button
            onClick={loginAsAdmin}
            className="flex items-center justify-center space-x-3 bg-amber-50 border border-amber-100 py-3 rounded-2xl hover:bg-amber-100 transition-all text-sm font-bold text-amber-700"
          >
            <ShieldAlert className="h-5 w-5" />
            <span>Đăng nhập Admin</span>
          </button>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm text-gray-500">
            Chưa có tài khoản?{' '}
            <Link to="/register" className="text-indigo-600 font-bold hover:underline">Đăng ký ngay</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
