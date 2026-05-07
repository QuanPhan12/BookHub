/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, BookOpen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <div className="bg-indigo-600 p-1.5 rounded-lg">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">BookHub</span>
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Nền tảng cung cấp sách giấy và tài liệu số hàng đầu Việt Nam. Khám phá tri thức mọi lúc, mọi nơi.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-indigo-400 transition-colors"><Facebook className="h-5 w-5" /></a>
              <a href="#" className="hover:text-indigo-400 transition-colors"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="hover:text-indigo-400 transition-colors"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="hover:text-indigo-400 transition-colors"><Youtube className="h-5 w-5" /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Khám phá</h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/shop" className="hover:text-indigo-400 transition-colors">Tất cả sách</Link></li>
              <li><Link to="/shop?category=sach-giay" className="hover:text-indigo-400 transition-colors">Sách giấy</Link></li>
              <li><Link to="/shop?category=tai-lieu-so" className="hover:text-indigo-400 transition-colors">Tài liệu số</Link></li>
              <li><Link to="/featured" className="hover:text-indigo-400 transition-colors">Sách nổi bật</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-6">Hỗ trợ</h3>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Điều khoản dịch vụ</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Chính sách bảo mật</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Chính sách hoàn tiền</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Liên hệ</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6">Đăng ký nhận tin</h3>
            <p className="text-sm mb-4">Nhận thông báo về sách mới và các ưu đãi đặc biệt.</p>
            <form className="flex">
              <input
                type="email"
                placeholder="Email của bạn"
                className="bg-gray-800 border-none rounded-l-lg px-4 py-2 w-full text-sm focus:ring-1 focus:ring-indigo-500"
              />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-r-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
                Gửi
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-xs uppercase tracking-widest opacity-50">
            © 2024 BookHub. All rights reserved.
          </p>
          <div className="flex space-x-6 text-xs uppercase tracking-widest opacity-50">
            <a href="#" className="hover:opacity-100 transition-opacity">Visa</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Mastercard</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Momo</a>
            <a href="#" className="hover:opacity-100 transition-opacity">Chuyển khoản</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
