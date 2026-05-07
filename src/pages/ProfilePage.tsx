/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User as UserIcon, 
  Mail, 
  Shield, 
  Settings, 
  Package, 
  Bell, 
  CreditCard,
  ChevronRight,
  Camera,
  Edit2,
  Save,
  X,
  Phone,
  MapPin,
  FileText,
  Loader2,
  Smartphone
} from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { User } from '../types';

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'info' | 'orders' | 'settings'>('info');
  const [orderFilter, setOrderFilter] = useState<'all' | 'processing' | 'delivered'>('all');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState<Partial<User>>({
    name: user?.name || '',
    phone: user?.phone || '',
    address: user?.address || '',
    bio: user?.bio || '',
  });

  const [passData, setPassData] = useState({
    current: '',
    new: '',
    confirm: ''
  });

  if (!user) return null;

  const handleSave = async () => {
    setIsSaving(true);
    try {
      await updateProfile(formData);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passData.new !== passData.confirm) {
      alert('Mật khẩu xác nhận không khớp');
      return;
    }
    setIsSaving(true);
    // Simulate API
    await new Promise(resolve => setTimeout(resolve, 1000));
    await updateProfile({ password: passData.new });
    setIsSaving(false);
    setShowPasswordChange(false);
    setPassData({ current: '', new: '', confirm: '' });
    alert('Đổi mật khẩu thành công!');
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

  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    const fetchOrders = () => {
      const allOrders = JSON.parse(localStorage.getItem('bookhub_orders') || '[]');
      const userOrders = allOrders.filter((o: any) => o.userEmail === user?.email);
      setOrders(userOrders);
    };
    fetchOrders();

    // Listen for changes
    window.addEventListener('storage', fetchOrders);
    return () => window.removeEventListener('storage', fetchOrders);
  }, [user?.email]);

  const filteredOrders = orders.filter(o => {
    if (orderFilter === 'all') return true;
    if (orderFilter === 'processing') return o.status === 'Đang xử lý';
    if (orderFilter === 'delivered') return o.status === 'Đã giao';
    return true;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* Sidebar */}
        <aside className="w-full lg:w-80 space-y-8">
          <div className="bg-white rounded-[40px] border border-gray-100 p-8 text-center shadow-sm">
            <div className="relative inline-block mb-6">
              <div className="h-32 w-32 bg-indigo-50 text-indigo-600 rounded-[32px] flex items-center justify-center text-4xl font-black shadow-inner overflow-hidden border-4 border-white ring-8 ring-indigo-50/50">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                ) : (
                  user.name.charAt(0)
                )}
              </div>
              <button 
                onClick={handleAvatarClick}
                className="absolute -bottom-2 -right-2 bg-indigo-600 p-3 rounded-2xl border-4 border-white shadow-xl text-white hover:scale-110 transition-transform active:scale-95"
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
            <h2 className="text-2xl font-black text-gray-900 leading-tight mb-2">{user.name}</h2>
            <p className="text-sm font-bold text-gray-400 mb-6">{user.email}</p>
            <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border border-indigo-100">
              <Shield className="h-3 w-3" />
              <span>{user.role}</span>
            </div>
          </div>

          <nav className="bg-white rounded-[40px] border border-gray-100 p-3 shadow-sm space-y-1">
            {[
              { id: 'info' as const, label: 'Thông tin cá nhân', icon: UserIcon },
              { id: 'orders' as const, label: 'Đơn hàng của tôi', icon: Package },
              { id: 'settings' as const, label: 'Cài đặt tài khoản', icon: Settings },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-6 py-4 rounded-3xl text-sm font-black transition-all ${
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 translate-x-2' 
                    : 'text-gray-500 hover:bg-gray-50 hover:text-indigo-600'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <item.icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </div>
                <ChevronRight className={`h-4 w-4 transition-all ${activeTab === item.id ? 'opacity-100 translate-x-1' : 'opacity-30'}`} />
              </button>
            ))}
          </nav>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="bg-white rounded-[48px] border border-gray-100 p-8 lg:p-12 shadow-sm min-h-[600px]"
            >
              {activeTab === 'info' && (
                <div className="space-y-10">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-3xl font-black text-gray-900 tracking-tight">Thông tin cá nhân</h3>
                      <p className="text-gray-400 font-medium text-sm mt-1">Cập nhật thông tin để chúng tôi phục vụ bạn tốt hơn</p>
                    </div>
                    {!isEditing ? (
                      <button 
                        onClick={() => setIsEditing(true)}
                        className="flex items-center space-x-2 bg-indigo-50 text-indigo-600 px-6 py-3 rounded-2xl font-black text-sm hover:bg-indigo-100 transition-all active:scale-95 border border-indigo-100"
                      >
                        <Edit2 className="h-4 w-4" />
                        <span>Chỉnh sửa</span>
                      </button>
                    ) : (
                      <div className="flex items-center space-x-3">
                        <button 
                          onClick={() => setIsEditing(false)}
                          className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                        >
                          <X className="h-6 w-6" />
                        </button>
                        <button 
                          onClick={handleSave}
                          disabled={isSaving}
                          className="flex items-center space-x-2 bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
                        >
                          {isSaving ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                          ) : (
                            <Save className="h-5 w-5" />
                          )}
                          <span>Lưu thay đổi</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 flex items-center">
                        <UserIcon className="h-3 w-3 mr-2 text-indigo-400" />
                        Họ và tên
                      </label>
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={formData.name}
                          onChange={(e) => setFormData({...formData, name: e.target.value})}
                          className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                        />
                      ) : (
                        <p className="px-2 text-gray-900 font-bold text-lg">{user.name}</p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 flex items-center">
                        <Mail className="h-3 w-3 mr-2 text-indigo-400" />
                        Email
                      </label>
                      <p className="px-2 text-gray-900 font-bold text-lg flex items-center space-x-2">
                        <span>{user.email}</span>
                      </p>
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 flex items-center">
                        <Phone className="h-3 w-3 mr-2 text-indigo-400" />
                        Số điện thoại
                      </label>
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="Ví dụ: 0123 456 789"
                          className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                        />
                      ) : (
                        <p className={`px-2 font-bold text-lg ${user.phone ? 'text-gray-900' : 'text-gray-400 italic font-medium opacity-50'}`}>
                          {user.phone || 'Chưa cập nhật'}
                        </p>
                      )}
                    </div>

                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 flex items-center">
                        <MapPin className="h-3 w-3 mr-2 text-indigo-400" />
                        Địa chỉ
                      </label>
                      {isEditing ? (
                        <input 
                          type="text" 
                          value={formData.address}
                          onChange={(e) => setFormData({...formData, address: e.target.value})}
                          placeholder="Số nhà, đường, phường/xã..."
                          className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                        />
                      ) : (
                        <p className={`px-2 font-bold text-lg ${user.address ? 'text-gray-900' : 'text-gray-400 italic font-medium opacity-50'}`}>
                          {user.address || 'Chưa cập nhật'}
                        </p>
                      )}
                    </div>

                    <div className="col-span-1 md:col-span-2 space-y-4">
                      <label className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] px-2 flex items-center">
                        <FileText className="h-3 w-3 mr-2 text-indigo-400" />
                        Giới thiệu bản thân
                      </label>
                      {isEditing ? (
                        <textarea 
                          rows={4}
                          value={formData.bio}
                          onChange={(e) => setFormData({...formData, bio: e.target.value})}
                          placeholder="Viết vài dòng giới thiệu về đam mê đọc sách của bạn..."
                          className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[24px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all resize-none"
                        />
                      ) : (
                        <p className={`px-2 font-bold text-lg leading-relaxed ${user.bio ? 'text-gray-900' : 'text-gray-400 italic font-medium opacity-50'}`}>
                          {user.bio || 'Hãy viết gì đó về bản thân bạn...'}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="pt-8 mt-12 border-t border-gray-50">
                    <div className="bg-indigo-50/50 border border-indigo-100 p-8 rounded-[32px] flex items-center justify-between">
                      <div className="flex items-center space-x-6">
                        <div className="bg-indigo-600 p-4 rounded-2xl text-white shadow-lg shadow-indigo-100">
                          <Shield className="h-6 w-6" />
                        </div>
                        <div>
                          <h4 className="font-black text-gray-900 mb-1">Xác minh tài khoản</h4>
                          <p className="text-sm text-gray-500 font-medium">Tài khoản của bạn đã được bảo vệ tối đa bởi BookHub Security.</p>
                        </div>
                      </div>
                      <div className="flex items-center text-green-600 font-black text-xs uppercase tracking-widest bg-white px-5 py-2 rounded-xl border border-green-100 shadow-sm">
                        <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse" />
                        Đã xác minh
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'orders' && (
                <div className="space-y-10">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <h3 className="text-3xl font-black text-gray-900 tracking-tight">Lịch sử đơn hàng</h3>
                    <div className="flex bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
                      {[
                        { id: 'all' as const, label: 'Tất cả' },
                        { id: 'processing' as const, label: 'Đang giao' },
                        { id: 'delivered' as const, label: 'Đã giao' }
                      ].map((tab) => (
                        <button 
                          key={tab.id}
                          onClick={() => setOrderFilter(tab.id)}
                          className={`px-6 py-2 rounded-xl text-xs font-black transition-all ${
                            orderFilter === tab.id 
                              ? 'bg-white shadow-md text-indigo-600 scale-105' 
                              : 'text-gray-400 hover:text-gray-600'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4">
                    {filteredOrders.length > 0 ? (
                      filteredOrders.map((order) => (
                        <div key={order.id} className="group p-8 bg-gray-50/50 border border-transparent rounded-[32px] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 hover:bg-white hover:border-gray-100 hover:shadow-2xl hover:shadow-indigo-500/5 transition-all">
                          <div className="flex items-center space-x-6">
                            <div className="bg-white p-4 rounded-2xl shadow-sm text-indigo-600 border border-gray-50 transition-transform group-hover:scale-110">
                              <Package className="h-6 w-6" />
                            </div>
                            <div>
                              <p className="font-black text-gray-900 text-lg">{order.id}</p>
                              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Ngày đặt: {order.date}</p>
                            </div>
                          </div>
                          <div className="flex flex-col sm:items-end">
                            <p className="font-black text-gray-900 text-xl mb-2">{formatCurrency(order.total)}</p>
                            <span className={`inline-flex px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-[0.15em] border ${
                              order.status === 'Đã giao' 
                                ? 'bg-green-50 text-green-600 border-green-100' 
                                : 'bg-indigo-50 text-indigo-600 border-indigo-100'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="py-20 text-center space-y-4">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto text-gray-300">
                          <Package className="h-10 w-10" />
                        </div>
                        <p className="text-gray-400 font-bold">Không có đơn hàng nào trong mục này</p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="space-y-10">
                  <h3 className="text-3xl font-black text-gray-900 tracking-tight">Cài đặt tài khoản</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="col-span-1 md:col-span-2 bg-indigo-50/50 border border-indigo-100 p-8 rounded-[40px]">
                      <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center space-x-4">
                          <div className="bg-indigo-600 p-3 rounded-2xl text-white">
                            <Shield className="h-6 w-6" />
                          </div>
                          <h4 className="font-black text-xl text-gray-900 uppercase tracking-tight">Bảo mật tài khoản</h4>
                        </div>
                        {!showPasswordChange && (
                          <button 
                            onClick={() => setShowPasswordChange(true)}
                            className="bg-white px-6 py-3 rounded-2xl text-xs font-black text-indigo-600 uppercase tracking-widest border border-indigo-100 shadow-sm hover:scale-105 transition-transform"
                          >
                            Đổi mật khẩu
                          </button>
                        )}
                      </div>

                      <AnimatePresence>
                        {showPasswordChange && (
                          <motion.form 
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            onSubmit={handlePasswordChange}
                            className="space-y-6 overflow-hidden"
                          >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Mật khẩu mới</label>
                                <input 
                                  type="password"
                                  required
                                  value={passData.new}
                                  onChange={(e) => setPassData({...passData, new: e.target.value})}
                                  className="w-full px-6 py-4 bg-white border border-transparent rounded-[24px] text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                                  placeholder="••••••••"
                                />
                              </div>
                              <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest px-2">Xác nhận mật khẩu</label>
                                <input 
                                  type="password"
                                  required
                                  value={passData.confirm}
                                  onChange={(e) => setPassData({...passData, confirm: e.target.value})}
                                  className="w-full px-6 py-4 bg-white border border-transparent rounded-[24px] text-sm font-bold focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                                  placeholder="••••••••"
                                />
                              </div>
                            </div>
                            <div className="flex justify-end space-x-4">
                              <button 
                                type="button"
                                onClick={() => setShowPasswordChange(false)}
                                className="px-8 py-4 rounded-[24px] text-sm font-black text-gray-400 hover:bg-white transition-all"
                              >
                                Hủy bỏ
                              </button>
                              <button 
                                type="submit"
                                disabled={isSaving}
                                className="bg-indigo-600 text-white px-10 py-4 rounded-[24px] text-sm font-black uppercase tracking-widest shadow-xl shadow-indigo-200 hover:bg-indigo-700 active:scale-95 transition-all flex items-center"
                              >
                                {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                Cập nhật mật khẩu
                              </button>
                            </div>
                          </motion.form>
                        )}
                      </AnimatePresence>
                    </div>

                    {[
                      { icon: Bell, title: 'Thông báo Email', desc: 'Nhận cập nhật về đơn hàng và khuyến mãi qua email', checked: true },
                      { icon: Smartphone, title: 'Thông báo Mobile', desc: 'Nhận tin nhắn khi trạng thái đơn hàng thay đổi', checked: false },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-8 bg-gray-50 border border-transparent rounded-[40px] hover:bg-white hover:border-gray-100 transition-all group">
                        <div className="flex items-center space-x-6">
                          <div className="bg-white p-4 rounded-2xl shadow-sm text-gray-400 group-hover:text-indigo-600 border border-gray-50 transition-all group-hover:scale-110">
                            <item.icon className="h-6 w-6" />
                          </div>
                          <div className="text-left">
                            <p className="font-black text-lg text-gray-900 uppercase tracking-tight">{item.title}</p>
                            <p className="text-xs text-gray-500 font-medium">{item.desc}</p>
                          </div>
                        </div>
                        <div className="relative inline-flex items-center cursor-pointer">
                          <input type="checkbox" className="sr-only peer" defaultChecked={item.checked} />
                          <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-indigo-600 shadow-inner"></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

