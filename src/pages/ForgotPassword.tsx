/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Lock, ArrowLeft, Key, CheckCircle2, Loader2, KeyRound } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState<'email' | 'reset' | 'success'>('email');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { resetPassword } = useAuth();
  const navigate = useNavigate();

  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate verification
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if email exists in pool
    const usersPool = JSON.parse(localStorage.getItem('bookhub_users_pool') || '[]');
    const exists = usersPool.some((u: any) => u.email.toLowerCase() === email.toLowerCase());

    setIsLoading(false);
    if (exists) {
      setStep('reset');
    } else {
      setError('Email này không tồn tại trong hệ thống. Vui lòng kiểm tra lại.');
    }
  };

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      setError('Mật khẩu xác nhận không khớp.');
      return;
    }
    if (newPassword.length < 6) {
      setError('Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }

    setIsLoading(true);
    setError('');

    const success = await resetPassword(email, newPassword);
    setIsLoading(false);

    if (success) {
      setStep('success');
    } else {
      setError('Có lỗi xảy ra. Vui lòng thử lại sau.');
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-20">
      <div className="w-full max-w-[480px]">
        <Link to="/login" className="inline-flex items-center space-x-2 text-gray-400 hover:text-indigo-600 font-bold mb-10 transition-colors group">
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          <span className="text-sm uppercase tracking-widest">Quay lại đăng nhập</span>
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-10 md:p-12 rounded-[48px] border border-gray-100 shadow-2xl shadow-gray-200/50"
        >
          <AnimatePresence mode="wait">
            {step === 'email' && (
              <motion.div
                key="email-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <Key className="h-10 w-10" />
                  </div>
                  <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-3">Quên mật khẩu?</h1>
                  <p className="text-gray-500 font-medium leading-relaxed">Nhập email tài khoản của bạn để xác minh danh tính và đặt lại mật khẩu.</p>
                </div>

                <form onSubmit={handleVerifyEmail} className="space-y-6">
                  {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 flex items-center space-x-3">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Email tài khoản</label>
                    <div className="relative">
                      <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="email"
                        required
                        placeholder="example@gmail.com"
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all outline-none"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-indigo-600 text-white py-4 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-3"
                  >
                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
                    <span>{isLoading ? 'Đang kiểm tra...' : 'Tiếp tục'}</span>
                  </button>
                </form>
              </motion.div>
            )}

            {step === 'reset' && (
              <motion.div
                key="reset-step"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                <div className="text-center">
                  <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-[32px] flex items-center justify-center mx-auto mb-8 shadow-inner">
                    <KeyRound className="h-10 w-10" />
                  </div>
                  <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-3">Đặt lại mật khẩu</h1>
                  <p className="text-gray-500 font-medium leading-relaxed">Chọn một mật khẩu mới mạnh mẽ để bảo vệ tài khoản của bạn.</p>
                </div>

                <form onSubmit={handleReset} className="space-y-6">
                  {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-2xl text-xs font-bold border border-red-100 flex items-center space-x-3">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                      <span>{error}</span>
                    </div>
                  )}

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Mật khẩu mới</label>
                    <div className="relative">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all outline-none"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-1">Xác nhận mật khẩu</label>
                    <div className="relative">
                      <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        className="w-full pl-14 pr-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all outline-none"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-indigo-600 text-white py-4 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-3"
                  >
                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
                    <span>{isLoading ? 'Đang xử lý...' : 'Đổi mật khẩu'}</span>
                  </button>
                </form>
              </motion.div>
            )}

            {step === 'success' && (
              <motion.div
                key="success-step"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-4"
              >
                <div className="w-24 h-24 bg-green-50 text-green-600 rounded-[40px] flex items-center justify-center mx-auto mb-10 shadow-inner">
                  <CheckCircle2 className="h-12 w-12" />
                </div>
                <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-4">Thành công!</h1>
                <p className="text-gray-500 font-medium leading-relaxed mb-10">Mật khẩu của bạn đã được cập nhật. Bây giờ bạn có thể đăng nhập bằng mật khẩu mới.</p>
                
                <button
                  onClick={() => navigate('/login')}
                  className="w-full bg-indigo-600 text-white py-4 rounded-[24px] font-black text-sm uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
                >
                  Đăng nhập ngay
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <p className="text-center mt-12 text-sm font-bold text-gray-400">
          Gặp vấn đề? <a href="mailto:support@bookhub.com" className="text-indigo-600 hover:underline">Liên hệ hỗ trợ</a>
        </p>
      </div>
    </div>
  );
}
