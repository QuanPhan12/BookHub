/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ArrowRight, Sparkles, BookOpen, Truck, ShieldCheck, Zap } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

export default function Home({ 
  onAddToCart,
  products = []
}: { 
  onAddToCart: (product: Product) => void;
  products?: Product[];
}) {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] flex items-center overflow-hidden bg-gray-50">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[60%] bg-indigo-100 rounded-full blur-3xl opacity-50 animate-pulse" />
          <div className="absolute bottom-[-10%] left-[-5%] w-[30%] h-[50%] bg-amber-50 rounded-full blur-3xl opacity-50" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center space-x-2 bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Nền tảng tri thức số 1</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-6 tracking-tight">
              Khám phá <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 transition-all duration-300">
                Thế giới Tri thức
              </span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              Hàng ngàn cuốn sách giấy, tài liệu số và giáo trình chuyên sâu đang chờ đón bạn. 
              Trải nghiệm mua sắm an toàn, nhanh chóng và hiện đại.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-700 transition-all flex items-center space-x-2 group shadow-xl shadow-indigo-500/25"
              >
                <span>Mua sắm ngay</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/shop?category=tai-lieu-so"
                className="bg-white text-gray-900 border border-gray-200 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all"
              >
                Tài liệu số
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="hidden lg:block relative"
          >
            <div className="relative z-10 aspect-[4/5] max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=800&auto=format&fit=crop"
                alt="Book Collection"
                className="w-full h-full object-cover rounded-3xl shadow-2xl skew-x-[-2deg] skew-y-[1deg]"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl border border-gray-100 flex items-center space-x-4 animate-bounce-slow">
                <div className="bg-green-100 p-3 rounded-xl">
                  <Zap className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Giao hàng nhanh</p>
                  <p className="text-sm font-black text-gray-900">Chỉ trong 24h</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: BookOpen, title: 'Đa dạng thể loại', desc: 'Hơn 10.000+ đầu sách từ các NXB uy tín.' },
              { icon: Zap, title: 'Tài liệu số tức thì', desc: 'Thanh toán và tải xuống tài liệu ngay lập tức.' },
              { icon: Truck, title: 'Miễn phí vận chuyển', desc: 'Áp dụng cho đơn hàng từ 300k trên toàn quốc.' },
              { icon: ShieldCheck, title: 'Thanh toán an toàn', desc: 'Bảo mật thông tin và đa dạng phương thức.' },
            ].map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center p-6"
              >
                <div className="bg-indigo-50 p-4 rounded-2xl mb-6">
                  <f.icon className="h-8 w-8 text-indigo-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                <p className="text-sm text-gray-500">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-2">Sách Nổi Bật</h2>
              <p className="text-gray-500">Những cuốn sách được yêu thích nhất trong tuần</p>
            </div>
            <Link to="/shop" className="text-indigo-600 font-bold flex items-center space-x-2 group">
              <span>Xem tất cả</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-indigo-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white opacity-5 skew-x-[-20deg] transform translate-x-1/2" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-indigo-500/30 backdrop-blur-md border border-indigo-400/30 p-12 rounded-3xl text-center">
            <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
              Bắt đầu hành trình tri thức của bạn ngay hôm nay
            </h2>
            <p className="text-indigo-100 text-lg mb-10 max-w-2xl mx-auto">
              Đăng ký để nhận ưu đãi lên đến 20% cho đơn hàng đầu tiên của bạn.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-indigo-600 px-10 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all shadow-xl shadow-black/10">
                Đăng ký ngay
              </button>
              <button className="bg-indigo-700 text-white border border-indigo-400 px-10 py-4 rounded-2xl font-bold hover:bg-indigo-800 transition-all">
                Tìm hiểu thêm
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
