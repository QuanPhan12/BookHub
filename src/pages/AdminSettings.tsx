/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Settings, 
  Globe, 
  Mail, 
  Bell, 
  Shield, 
  CreditCard, 
  Save, 
  RefreshCw,
  Layout,
  Database,
  Eye,
  AlertTriangle
} from 'lucide-react';
import { motion } from 'motion/react';

import { SystemSettings } from '../types';

interface AdminSettingsProps {
  settings: SystemSettings;
  onUpdateSettings: (settings: SystemSettings) => void;
}

export default function AdminSettings({ settings, onUpdateSettings }: AdminSettingsProps) {
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [localSettings, setLocalSettings] = useState<SystemSettings>(settings);

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API delay
    setTimeout(() => {
      onUpdateSettings(localSettings);
      setIsSaving(false);
    }, 800);
  };

  const handleTogglePayment = (method: keyof SystemSettings['paymentMethods']) => {
    if (typeof localSettings.paymentMethods[method] === 'boolean') {
      setLocalSettings(prev => ({
        ...prev,
        paymentMethods: {
          ...prev.paymentMethods,
          [method]: !prev.paymentMethods[method]
        }
      }));
    }
  };

  const handleToggleNotif = (notif: keyof SystemSettings['notifications']) => {
    setLocalSettings(prev => ({
      ...prev,
      notifications: {
        ...prev.notifications,
        [notif]: !prev.notifications[notif]
      }
    }));
  };

  const menuItems = [
    { id: 'general', name: 'Cài đặt chung', icon: Globe },
    { id: 'store', name: 'Thông tin cửa hàng', icon: Layout },
    { id: 'payment', name: 'Thanh toán', icon: CreditCard },
    { id: 'notif', name: 'Thông báo', icon: Bell },
    { id: 'security', name: 'Bảo mật', icon: Shield },
    { id: 'advanced', name: 'Nâng cao', icon: Database },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-gray-900 mb-2 font-sans tracking-tight">Cài đặt hệ thống</h1>
          <p className="text-gray-500 font-medium">Cấu hình các thông số vận hành của BookHub</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50"
        >
          {isSaving ? <RefreshCw className="h-5 w-5 animate-spin" /> : <Save className="h-5 w-5" />}
          <span>{isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Navigation Sidebar */}
        <div className="lg:col-span-1 space-y-4">
           {menuItems.map((item) => (
             <button
               key={item.id}
               onClick={() => setActiveTab(item.id)}
               className={`w-full flex items-center space-x-4 p-4 rounded-2xl font-bold transition-all ${
                 activeTab === item.id 
                 ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100' 
                 : 'bg-white text-gray-500 hover:bg-indigo-50 hover:text-indigo-600'
               }`}
             >
               <item.icon className="h-5 w-5" />
               <span>{item.name}</span>
             </button>
           ))}

           <div className="mt-8 p-6 bg-amber-50 rounded-[32px] border border-amber-100">
              <div className="flex items-center space-x-2 text-amber-600 mb-3">
                 <AlertTriangle className="h-5 w-5" />
                 <span className="text-xs font-black uppercase tracking-widest">Chế độ bảo trì</span>
              </div>
              <p className="text-xs text-amber-700 font-medium leading-relaxed mb-4">Khi kích hoạt, người dùng sẽ không thể truy cập cửa hàng.</p>
              <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                <input 
                  type="checkbox" 
                  name="toggle" 
                  id="toggle" 
                  className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer border-amber-200 checked:right-0 checked:border-amber-600 checked:bg-amber-600" 
                  checked={localSettings.maintenanceMode}
                  onChange={(e) => setLocalSettings({...localSettings, maintenanceMode: e.target.checked})}
                />
                <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-amber-200 cursor-pointer"></label>
              </div>
           </div>
        </div>

        {/* Settings Form Area */}
        <div className="lg:col-span-2">
           <motion.div
             key={activeTab}
             initial={{ opacity: 0, x: 10 }}
             animate={{ opacity: 1, x: 0 }}
             className="space-y-8"
           >
             {activeTab === 'general' && (
               <section className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
                  <div className="flex items-center space-x-3 pb-6 border-b border-gray-50">
                     <div className="bg-indigo-50 p-2.5 rounded-xl">
                        <Globe className="h-5 w-5 text-indigo-600" />
                     </div>
                     <h2 className="text-xl font-black text-gray-900">Cài đặt chung</h2>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">Tên trang web</label>
                      <input 
                        type="text" 
                        value={localSettings.siteName}
                        onChange={(e) => setLocalSettings({...localSettings, siteName: e.target.value})}
                        className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">Email hỗ trợ</label>
                      <input 
                        type="email" 
                        value={localSettings.supportEmail}
                        onChange={(e) => setLocalSettings({...localSettings, supportEmail: e.target.value})}
                        className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                      />
                    </div>
                    <div className="space-y-2 col-span-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">Mô tả SEO</label>
                      <textarea 
                        rows={3} 
                        className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                        value={localSettings.seoDescription}
                        onChange={(e) => setLocalSettings({...localSettings, seoDescription: e.target.value})}
                      />
                    </div>
                  </div>
               </section>
             )}

             {activeTab === 'store' && (
               <section className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
                  <div className="flex items-center space-x-3 pb-6 border-b border-gray-50">
                     <div className="bg-indigo-50 p-2.5 rounded-xl">
                        <Layout className="h-5 w-5 text-indigo-600" />
                     </div>
                     <h2 className="text-xl font-black text-gray-900">Thông tin cửa hàng</h2>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">Địa chỉ cửa hàng</label>
                      <input 
                        type="text" 
                        value={localSettings.storeInfo.address}
                        onChange={(e) => setLocalSettings({...localSettings, storeInfo: {...localSettings.storeInfo, address: e.target.value}})}
                        className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">Số điện thoại</label>
                        <input 
                          type="text" 
                          value={localSettings.storeInfo.phone}
                          onChange={(e) => setLocalSettings({...localSettings, storeInfo: {...localSettings.storeInfo, phone: e.target.value}})}
                          className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">Giờ hoạt động</label>
                        <input 
                          type="text" 
                          value={localSettings.storeInfo.operatingHours}
                          onChange={(e) => setLocalSettings({...localSettings, storeInfo: {...localSettings.storeInfo, operatingHours: e.target.value}})}
                          className="w-full px-6 py-4 bg-gray-50 border border-transparent rounded-[20px] text-sm font-bold focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
                        />
                      </div>
                    </div>
                  </div>
               </section>
             )}

             {activeTab === 'payment' && (
               <section className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
                  <div className="flex items-center space-x-3 pb-6 border-b border-gray-50">
                     <div className="bg-indigo-50 p-2.5 rounded-xl">
                        <CreditCard className="h-5 w-5 text-indigo-600" />
                     </div>
                     <h2 className="text-xl font-black text-gray-900">Phương thức thanh toán</h2>
                  </div>

                  <div className="space-y-6">
                     {[
                       { id: 'stripe' as const, name: 'Thẻ tín dụng (Stripe)', active: localSettings.paymentMethods.stripe, key: 'stripeKey', desc: 'Hỗ trợ thẻ Visa, Mastercard, AMEX' },
                       { id: 'momo' as const, name: 'Ví MoMo', active: localSettings.paymentMethods.momo, key: 'momoMerchantId', desc: 'Chứng thực ví điện tử MoMo Việt Nam' },
                       { id: 'cod' as const, name: 'Thanh toán COD', active: localSettings.paymentMethods.cod, desc: 'Chỉ áp dụng cho sách vật lý' },
                     ].map((method) => (
                       <div key={method.id} className="space-y-4 p-6 bg-gray-50 rounded-[28px] border border-transparent hover:border-indigo-100 transition-all">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-black text-gray-900">{method.name}</p>
                              <p className="text-xs text-gray-500 font-medium">{method.desc}</p>
                            </div>
                            <div 
                              onClick={() => handleTogglePayment(method.id)}
                              className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${method.active ? 'bg-indigo-600' : 'bg-gray-200'}`}
                            >
                              <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${method.active ? 'right-1' : 'left-1'}`} />
                            </div>
                          </div>
                          
                          {method.active && 'key' in method && (
                            <div className="pt-4 border-t border-gray-100 space-y-2">
                               <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest pl-2">Mã định danh (API Key / Merchant ID)</label>
                               <input 
                                 type="password"
                                 value={(localSettings.paymentMethods as any)[method.key]}
                                 onChange={(e) => setLocalSettings({
                                   ...localSettings, 
                                   paymentMethods: {
                                     ...localSettings.paymentMethods, 
                                     [method.key]: e.target.value
                                   }
                                 })}
                                 className="w-full px-4 py-2 bg-white border border-gray-100 rounded-xl text-xs font-mono"
                               />
                            </div>
                          )}
                       </div>
                     ))}
                  </div>
               </section>
             )}

             {activeTab === 'notif' && (
               <section className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
                  <div className="flex items-center space-x-3 pb-6 border-b border-gray-50">
                     <div className="bg-indigo-50 p-2.5 rounded-xl">
                        <Bell className="h-5 w-5 text-indigo-600" />
                     </div>
                     <h2 className="text-xl font-black text-gray-900">Thông báo hệ thống</h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                     {[
                       { id: 'newOrder' as const, name: 'Email khi có đơn hàng mới' },
                       { id: 'newUser' as const, name: 'Email khi có người dùng mới' },
                       { id: 'dailyRevenue' as const, name: 'Báo cáo doanh thu hàng ngày' },
                     ].map((item) => (
                       <div key={item.id} className="flex items-center justify-between p-6 bg-gray-50 rounded-[28px]">
                          <span className="font-bold text-gray-700">{item.name}</span>
                          <input 
                            type="checkbox" 
                            checked={localSettings.notifications[item.id]} 
                            onChange={() => handleToggleNotif(item.id)}
                            className="w-6 h-6 rounded-lg border-gray-300 text-indigo-600 focus:ring-indigo-400 transition-all cursor-pointer" 
                          />
                       </div>
                     ))}
                  </div>
               </section>
             )}

             {activeTab === 'security' && (
               <section className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
                  <div className="flex items-center space-x-3 pb-6 border-b border-gray-50">
                     <div className="bg-indigo-50 p-2.5 rounded-xl">
                        <Shield className="h-5 w-5 text-indigo-600" />
                     </div>
                     <h2 className="text-xl font-black text-gray-900">Bảo mật tài khoản</h2>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[28px]">
                       <div>
                         <p className="font-bold text-gray-900">Yêu cầu xác thực 2 lớp (2FA)</p>
                         <p className="text-xs text-gray-500">Áp dụng cho tất cả tài khoản Admin</p>
                       </div>
                       <input 
                        type="checkbox" 
                        checked={localSettings.security.twoFactorRequired} 
                        onChange={(e) => setLocalSettings({...localSettings, security: {...localSettings.security, twoFactorRequired: e.target.checked}})}
                        className="w-6 h-6 rounded-lg border-gray-300 text-indigo-600" 
                       />
                    </div>

                    <div className="space-y-2 p-6 bg-gray-50 rounded-[28px]">
                       <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">Thời gian hết hạn phiên (Phút)</label>
                       <input 
                        type="number" 
                        value={localSettings.security.sessionTimeout} 
                        onChange={(e) => setLocalSettings({...localSettings, security: {...localSettings.security, sessionTimeout: parseInt(e.target.value)}})}
                        className="w-full px-6 py-4 bg-white border border-gray-100 rounded-[20px] text-sm font-bold"
                       />
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[28px]">
                       <div>
                         <p className="font-bold text-gray-900">Độ phức tạp mật khẩu</p>
                         <p className="text-xs text-gray-500">Yêu cầu chữ hoa, số và ký tự đặc biệt</p>
                       </div>
                       <input 
                        type="checkbox" 
                        checked={localSettings.security.passwordComplexity} 
                        onChange={(e) => setLocalSettings({...localSettings, security: {...localSettings.security, passwordComplexity: e.target.checked}})}
                        className="w-6 h-6 rounded-lg border-gray-300 text-indigo-600" 
                       />
                    </div>
                  </div>
               </section>
             )}

             {activeTab === 'advanced' && (
               <section className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm space-y-8">
                  <div className="flex items-center space-x-3 pb-6 border-b border-gray-50">
                     <div className="bg-indigo-50 p-2.5 rounded-xl">
                        <Database className="h-5 w-5 text-indigo-600" />
                     </div>
                     <h2 className="text-xl font-black text-gray-900">Cấu hình nâng cao</h2>
                  </div>

                  <div className="space-y-6">
                    <div className="space-y-2">
                       <label className="text-xs font-black text-gray-400 uppercase tracking-widest pl-2">Hệ thống API Key</label>
                       <div className="flex space-x-2">
                         <input 
                          type="text" 
                          readOnly
                          value={localSettings.advanced.apiKey}
                          className="flex-1 px-6 py-4 bg-gray-50 border border-gray-100 rounded-[20px] text-sm font-mono text-gray-500"
                         />
                         <button className="px-6 bg-indigo-50 text-indigo-600 rounded-[20px] font-bold text-xs uppercase tracking-widest hover:bg-indigo-100 transition-all">Tạo lại</button>
                       </div>
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[28px]">
                       <div>
                         <p className="font-bold text-gray-900">Chế độ Debug</p>
                         <p className="text-xs text-gray-500">Chỉ bật khi cần kiểm tra lỗi kỹ thuật</p>
                       </div>
                       <input 
                        type="checkbox" 
                        checked={localSettings.advanced.debugMode} 
                        onChange={(e) => setLocalSettings({...localSettings, advanced: {...localSettings.advanced, debugMode: e.target.checked}})}
                        className="w-6 h-6 rounded-lg border-gray-300 text-indigo-600" 
                       />
                    </div>

                    <div className="flex items-center justify-between p-6 bg-gray-50 rounded-[28px]">
                       <div>
                         <p className="font-bold text-gray-900">Tự động Sao lưu dữ liệu</p>
                         <p className="text-xs text-gray-500">Mỗi 24 giờ vào lúc 00:00</p>
                       </div>
                       <input 
                        type="checkbox" 
                        checked={localSettings.advanced.autoBackup} 
                        onChange={(e) => setLocalSettings({...localSettings, advanced: {...localSettings.advanced, autoBackup: e.target.checked}})}
                        className="w-6 h-6 rounded-lg border-gray-300 text-indigo-600" 
                       />
                    </div>

                    <div className="pt-6 border-t border-gray-50">
                       <button className="w-full py-4 text-red-600 font-black uppercase tracking-widest text-xs hover:bg-red-50 rounded-2xl transition-all border border-dashed border-red-200">
                         Xóa toàn bộ Cache hệ thống
                       </button>
                    </div>
                  </div>
               </section>
             )}
           </motion.div>
        </div>
      </div>
    </div>
  );
}
