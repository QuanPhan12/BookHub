/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { 
  User as UserIcon, 
  Mail, 
  Shield, 
  Key, 
  Bell, 
  Globe, 
  Camera,
  CheckCircle2,
  Lock,
  Smartphone,
  Edit2,
  Save,
  X,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { User } from '../types';

export default function AdminProfile() {
  const { user, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<Partial<User>>({
    name: user?.name || '',
    email: user?.email || '',
  });

  if (!user) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update admin profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handleAvatarClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        updateProfile({ avatar: base64String });
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Hồ sơ Quản trị</h1>
          <p className="text-gray-500 font-medium">Bảo mật tối cao và quản lý thông tin hệ thống</p>
        </div>
        <div className="bg-indigo-600 px-6 py-3 rounded-2xl shadow-xl shadow-indigo-100 flex items-center space-x-3 border border-indigo-500">
          <Shield className="h-5 w-5 text-white" />
          <span className="text-xs font-black text-white uppercase tracking-[0.2em]">Quyền tối cao</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left Sidebar Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm text-center relative overflow-hidden group">
            <div className="relative z-10">
              <div className="relative inline-block mb-8">
                <div className="w-32 h-32 rounded-[40px] bg-indigo-600 flex items-center justify-center text-white text-5xl font-black shadow-2xl shadow-indigo-200 overflow-hidden ring-8 ring-indigo-50">
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    user.name?.[0].toUpperCase()
                  )}
                </div>
                <button 
                  onClick={handleAvatarClick}
                  className="absolute -bottom-2 -right-2 bg-white p-3 rounded-2xl border border-gray-100 shadow-xl text-indigo-600 hover:scale-110 transition-transform active:scale-95"
                >
                  <Camera className="h-5 w-5" />
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  className="hidden" 
                  accept="image/*" 
                  onChange={handleFileChange}
                />
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-1">{user.name}</h2>
              <p className="text-indigo-600 font-black text-xs uppercase tracking-widest mb-8">Hệ thống Admin</p>
              
              <div className="pt-8 border-t border-gray-50 space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Trạng thái</span>
                  <span className="text-green-600 flex items-center font-black text-[10px] uppercase tracking-widest">
                    <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                    Trực tuyến
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Gia nhập</span>
                  <span className="text-gray-900 font-black text-[10px]">{new Date(user.joinedAt || '').toLocaleDateString('vi-VN')}</span>
                </div>
              </div>
            </div>
            {/* Design elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-full -mr-16 -mt-16 opacity-50" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-50 rounded-full -ml-12 -mb-12 opacity-50" />
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 p-8 rounded-[40px] text-white shadow-2xl shadow-indigo-200 relative overflow-hidden group">
             <div className="relative z-10">
               <div className="bg-white/20 backdrop-blur-xl w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border border-white/30">
                 <Shield className="h-6 w-6 text-white" />
               </div>
               <h3 className="text-2xl font-black mb-3 leading-tight tracking-tight">Bảo mật <br/>được kích hoạt</h3>
               <p className="text-indigo-100 text-sm font-medium leading-relaxed mb-8 opacity-80">Mọi thao tác quản trị đều được ghi lại và mã hóa theo tiêu chuẩn quốc tế.</p>
               <button className="w-full bg-white text-indigo-600 px-6 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all active:scale-95 shadow-lg">
                  Nhật ký truy cập
               </button>
             </div>
             <div className="absolute -right-16 -bottom-16 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
          </div>
        </div>

        {/* Right Main Content */}
        <div className="lg:col-span-2 space-y-8">
          <section className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden transition-all hover:shadow-md">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
               <h3 className="font-black text-gray-900 flex items-center text-lg">
                 <div className="bg-indigo-100 p-2 rounded-xl mr-4">
                   <UserIcon className="h-5 w-5 text-indigo-600" />
                 </div>
                 Thông tin định danh
               </h3>
               {!isEditing ? (
                 <button 
                  onClick={() => setIsEditing(true)}
                  className="bg-white border border-gray-200 px-6 py-2.5 rounded-xl text-xs font-black text-indigo-600 uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-sm flex items-center space-x-2"
                 >
                   <Edit2 className="h-4 w-4" />
                   <span>Sửa</span>
                 </button>
               ) : (
                 <div className="flex items-center space-x-3">
                   <button 
                    onClick={() => setIsEditing(false)}
                    className="p-2.5 text-red-500 hover:bg-red-50 rounded-xl transition-all"
                   >
                     <X className="h-5 w-5" />
                   </button>
                   <button 
                    onClick={handleSave}
                    disabled={isSaving}
                    className="bg-indigo-600 px-6 py-2.5 rounded-xl text-xs font-black text-white uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 flex items-center space-x-2 disabled:opacity-50"
                   >
                     {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                     <span>Lưu</span>
                   </button>
                 </div>
               )}
            </div>
            <div className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-10">
               <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">Họ và tên Quản trị</label>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-3.5 bg-gray-50 border border-transparent rounded-2xl text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                    />
                  ) : (
                    <p className="font-black text-gray-900 text-lg px-1">{user.name}</p>
                  )}
               </div>
               <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">Email Hệ thống</label>
                  <p className="font-black text-indigo-600 text-lg px-1 flex items-center">
                    <Mail className="h-4 w-4 mr-2 opacity-50" />
                    {user.email}
                  </p>
               </div>
               <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">Quyền hạn</label>
                  <div className="flex items-center space-x-3 bg-green-50/50 border border-green-100 px-4 py-2 rounded-2xl self-start">
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                    <span className="font-black text-green-700 text-xs italic tracking-tight">Full Control (Administrator)</span>
                  </div>
               </div>
               <div className="space-y-3">
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-1">Vị trí truy cập</label>
                  <div className="flex items-center space-x-3 px-1">
                    <Globe className="h-5 w-5 text-blue-500" />
                    <span className="font-bold text-gray-900">TP. Hồ Chí Minh, VN</span>
                  </div>
               </div>
            </div>
          </section>

          <section className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden transition-all hover:shadow-md">
            <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
               <h3 className="font-black text-gray-900 flex items-center text-lg">
                 <div className="bg-indigo-100 p-2 rounded-xl mr-4">
                   <Lock className="h-5 w-5 text-indigo-600" />
                 </div>
                 Trung tâm Bảo mật
               </h3>
            </div>
            <div className="p-8 space-y-6">
               {[
                 { 
                   icon: Key, 
                   title: 'Mật khẩu đăng nhập', 
                   desc: 'Cập nhật mật khẩu 90 ngày một lần để đảm bảo an toàn',
                   action: 'Đổi mật khẩu',
                   variant: 'indigo'
                 },
                 { 
                   icon: Smartphone, 
                   title: 'Xác thực 2 yếu tố (2FA)', 
                   desc: 'Bảo mật kép bằng mã OTP gửi về ứng dụng di động',
                   status: 'Đã kích hoạt',
                   action: 'Cấu hình',
                   variant: 'green'
                 },
                 { 
                   icon: Bell, 
                   title: 'Cảnh báo đăng nhập lạ', 
                   desc: 'Thông báo ngay lập tức qua Email khi có IP lạ truy cập',
                   toggle: true,
                   checked: true
                 }
               ].map((item, i) => (
                 <div key={i} className="flex items-center justify-between p-6 bg-gray-50/50 rounded-[32px] border border-transparent group hover:bg-white hover:border-gray-100 transition-all">
                    <div className="flex items-center space-x-6">
                      <div className="bg-white p-4 rounded-2xl shadow-sm text-gray-400 group-hover:text-indigo-600 transition-all group-hover:scale-110">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-base font-black text-gray-900">{item.title}</p>
                        <p className="text-xs text-gray-500 font-medium mt-0.5">{item.desc}</p>
                        {item.status && (
                          <div className="mt-2 inline-flex items-center px-2 py-0.5 bg-green-50 text-green-600 rounded-md text-[9px] font-black uppercase tracking-widest border border-green-100">
                             {item.status}
                          </div>
                        )}
                      </div>
                    </div>
                    {item.action && (
                      <button className={`bg-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest text-${item.variant === 'green' ? 'green' : 'indigo'}-600 border border-gray-100 shadow-sm hover:shadow-md transition-all active:scale-95 whitespace-nowrap`}>
                        {item.action}
                      </button>
                    )}
                    {item.toggle && (
                      <div className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                        <div className="w-12 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600 shadow-inner"></div>
                      </div>
                    )}
                 </div>
               ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

