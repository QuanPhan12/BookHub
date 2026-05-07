/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Star, 
  ShoppingCart, 
  BookOpen, 
  ChevronRight, 
  ShieldCheck, 
  Truck, 
  Zap,
  ArrowLeft,
  FileText
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_PRODUCTS } from '../constants';
import { Product } from '../types';
import { formatCurrency } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';

export default function ProductDetail({ onAddToCart, products = [] }: { onAddToCart: (product: Product) => void, products?: Product[] }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Sản phẩm không tồn tại</h2>
        <Link to="/shop" className="text-indigo-600 font-bold border-b-2 border-indigo-600">Trở lại cửa hàng</Link>
      </div>
    );
  }

  const handleReadTrial = () => {
    setIsPreviewOpen(true);
  };

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    // Simulation: if digital, go to reader directly after simulate purchase
    // or just show reader if already purchased. For now, let's just add to cart and go to cart.
    onAddToCart(product);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/shop" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-indigo-600 mb-8 transition-colors group">
        <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Quay lại cửa hàng
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Product Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="relative aspect-[3/4] bg-gray-100 rounded-3xl overflow-hidden shadow-2xl"
        >
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          {product.isDigital && (
            <div className="absolute top-6 left-6 bg-indigo-600/90 backdrop-blur-md text-white text-xs uppercase tracking-widest font-black px-4 py-2 rounded-xl flex items-center space-x-2">
              <Zap className="h-4 w-4" />
              <span>Digital Edition</span>
            </div>
          )}
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col"
        >
          <div className="mb-8">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
              {product.title}
            </h1>
            <p className="text-xl text-gray-500 font-medium mb-6">Tác giả: {product.author}</p>
            
            <div className="flex items-center space-x-6 mb-8">
              <div className="flex items-center space-x-1 text-amber-500">
                <Star className="h-5 w-5 fill-current" />
                <span className="text-lg font-black">{product.rating}</span>
              </div>
              <span className="text-gray-300">|</span>
              <span className="text-gray-500 font-bold">{product.reviews} đánh giá</span>
              <span className="text-gray-300">|</span>
              <span className="text-green-600 font-bold">Còn hàng</span>
            </div>

            <p className="text-3xl font-black text-indigo-600 mb-8">
              {formatCurrency(product.price)}
            </p>

            <div className="prose prose-indigo max-w-none text-gray-600 mb-10 leading-relaxed">
              <p>{product.description}</p>
              <p className="mt-4">
                Cuốn sách này cung cấp những kiến thức chuyên sâu và thực tiễn nhất về {product.title}. 
                Phù hợp cho cả người mới bắt đầu và những người muốn nâng cao kiến thức chuyên môn.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center space-x-4">
                <ShieldCheck className="h-6 w-6 text-gray-400" />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Cam kết</p>
                  <p className="text-sm font-bold text-gray-900">Chính hãng 100%</p>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 flex items-center space-x-4">
                <Truck className="h-6 w-6 text-gray-400" />
                <div>
                  <p className="text-xs font-bold text-gray-400 uppercase">Giao hàng</p>
                  <p className="text-sm font-bold text-gray-900">Toàn quốc nhanh chóng</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onAddToCart(product)}
                className="flex-1 bg-white text-indigo-600 border-2 border-indigo-600 px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-indigo-50 transition-all active:scale-95"
              >
                <ShoppingCart className="h-5 w-5" />
                <span>Thêm vào giỏ</span>
              </button>
              <button
                onClick={handleBuyNow}
                className="flex-1 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 active:scale-95"
              >
                <span>Mua ngay</span>
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {product.isDigital && (
              <button
                onClick={handleReadTrial}
                className="w-full mt-4 bg-amber-50 text-amber-700 border border-amber-100 px-8 py-4 rounded-2xl font-bold flex items-center justify-center space-x-2 hover:bg-amber-100 transition-all"
              >
                <BookOpen className="h-5 w-5" />
                <span>Đọc thử ngay (20%)</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Reader Modal (For trial) */}
      <AnimatePresence>
        {isPreviewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white w-full max-w-4xl h-[80vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
                <div className="flex items-center space-x-4">
                  <div className="bg-indigo-600 p-2 rounded-xl">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-black text-gray-900 line-clamp-1">Đọc thử: {product.title}</h3>
                    <p className="text-xs text-amber-600 font-bold uppercase tracking-wider">Bản xem trước 20%</p>
                  </div>
                </div>
                <button
                  onClick={() => setIsPreviewOpen(false)}
                  className="bg-white p-2 rounded-xl border border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-100 transition-all"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto bg-gray-100 flex flex-col">
                {product.pdfUrl ? (
                  <div className="flex-1 relative">
                    <iframe 
                      src={`${product.pdfUrl}#toolbar=0&navpanes=0`} 
                      className="w-full h-full border-none"
                      title="PDF Preview"
                    />
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-full max-w-sm">
                      <div className="mx-4 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-indigo-100 text-center">
                         <p className="text-gray-900 font-bold mb-4">Bạn đang xem bản PDF đọc thử (20%)</p>
                         <button
                            onClick={() => {
                              setIsPreviewOpen(false);
                              handleBuyNow();
                            }}
                            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                          >
                            Mua trọn bộ để xem đầy đủ
                          </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-12">
                    <div className="max-w-2xl mx-auto bg-white p-12 shadow-sm border border-gray-100 rounded-lg min-h-full font-serif text-lg leading-relaxed text-gray-800">
                      <h1 className="text-3xl font-bold mb-10 text-center text-gray-900 uppercase tracking-tight">
                        {product.title}
                      </h1>
                      <p className="mb-8 font-medium italic text-center text-gray-500">Tác giả: {product.author}</p>
                      <div className="space-y-6">
                        {product.previewContent ? (
                          product.previewContent.split('\n').map((para, i) => (
                            <p key={i}>{para}</p>
                          ))
                        ) : (
                          <p>Nội dung đang được cập nhật...</p>
                        )}
                        <div className="pt-12 mt-12 border-t border-dashed border-gray-200 text-center bg-gray-50 p-8 rounded-2xl">
                          <Zap className="h-10 w-10 text-indigo-400 mx-auto mb-4" />
                          <p className="text-gray-500 font-medium mb-6">
                            Bạn đã đọc hết nội dung đọc thử. 
                            Mua bản đầy đủ để tiếp tục hành trình khám phá!
                          </p>
                          <button
                            onClick={() => {
                              setIsPreviewOpen(false);
                              handleBuyNow();
                            }}
                            className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
                          >
                            Mua bản đầy đủ
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
