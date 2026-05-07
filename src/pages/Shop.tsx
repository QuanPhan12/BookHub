/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, Search, ChevronDown, LayoutGrid, List as ListIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

export default function Shop({ 
  onAddToCart,
  products = []
}: { 
  onAddToCart: (product: Product) => void;
  products?: Product[];
}) {
  const [searchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [activeCategory, setActiveCategory] = useState<string>(searchParams.get('category') || 'all');
  const [searchTerm, setSearchTerm] = useState<string>(searchParams.get('search') || '');

  const categories = [
    { id: 'all', name: 'Tất cả' },
    { id: 'van-hoc', name: 'Văn học' },
    { id: 'kinh-te', name: 'Kinh tế' },
    { id: 'ky-nang', name: 'Kỹ năng' },
    { id: 'giao-khoa', name: 'Giáo khoa' },
    { id: 'tai-lieu-so', name: 'Tài liệu số' },
  ];

  const [priceRange, setPriceRange] = useState<number>(2000000);
  const [sortBy, setSortBy] = useState<string>('newest');

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPrice = p.price <= priceRange;
      return matchesCategory && matchesSearch && matchesPrice;
    });

    // Sorting logic
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        // Simplified popular sort (id as proxy for older/established)
        result.sort((a, b) => a.id.localeCompare(b.id));
        break;
      default: // newest
        result.sort((a, b) => b.id.localeCompare(a.id));
    }

    return result;
  }, [activeCategory, searchTerm, priceRange, sortBy, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2 tracking-tight">Cửa hàng</h1>
          <p className="text-gray-500 font-medium font-sans">Khám phá bộ sưu tập sách và tài liệu đặc sắcc</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="relative group">
            <input
              type="text"
              placeholder="Tìm tên sách, tác giả..."
              className="pl-11 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-indigo-50 focus:border-indigo-600 w-full md:w-72 transition-all shadow-sm group-hover:border-gray-200"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <div className="hidden sm:flex bg-gray-50 p-1 rounded-2xl border border-gray-100">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-xl transition-all ${viewMode === 'grid' ? 'bg-white shadow-md text-indigo-600' : 'text-gray-400'}`}
            >
              <LayoutGrid className="h-5 w-5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-xl transition-all ${viewMode === 'list' ? 'bg-white shadow-md text-indigo-600' : 'text-gray-400'}`}
            >
              <ListIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-72 space-y-10">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 flex items-center">
                <Filter className="h-4 w-4 mr-2 text-indigo-600" />
                Thể loại
              </h3>
              {activeCategory !== 'all' && (
                <button 
                  onClick={() => setActiveCategory('all')}
                  className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline"
                >
                  Xóa
                </button>
              )}
            </div>
            <div className="space-y-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`w-full group flex items-center justify-between px-5 py-3 rounded-2xl text-sm font-bold transition-all ${
                    activeCategory === cat.id
                      ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100 translate-x-2'
                      : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-600'
                  }`}
                >
                  <span>{cat.name}</span>
                  {activeCategory === cat.id && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 bg-white rounded-[32px] border border-gray-100 shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400 mb-6 font-sans">Sắp xếp theo</h3>
            <div className="space-y-3">
              {[
                { id: 'newest', name: 'Mới nhất' },
                { id: 'price-low', name: 'Giá: Thấp đến Cao' },
                { id: 'price-high', name: 'Giá: Cao đến Thấp' },
                { id: 'popular', name: 'Phổ biến nhất' },
              ].map((option) => (
                <label key={option.id} className="flex items-center space-x-3 cursor-pointer group">
                  <div className="relative flex items-center">
                    <input 
                      type="radio" 
                      name="sort" 
                      className="sr-only peer"
                      checked={sortBy === option.id}
                      onChange={() => setSortBy(option.id)}
                    />
                    <div className="w-5 h-5 border-2 border-gray-200 rounded-lg peer-checked:border-indigo-600 peer-checked:bg-indigo-600 transition-all" />
                    <div className="absolute inset-0 flex items-center justify-center text-white opacity-0 peer-checked:opacity-100">
                      <div className="w-1.5 h-1.5 bg-white rounded-full" />
                    </div>
                  </div>
                  <span className={`text-sm font-bold transition-colors ${sortBy === option.id ? 'text-gray-900' : 'text-gray-500 group-hover:text-gray-700'}`}>
                    {option.name}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div className="p-6 bg-white rounded-[32px] border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Khoảng giá</h3>
              <span className="text-xs font-black text-indigo-600">{Intl.NumberFormat('vi-VN').format(priceRange)}đ</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="2000000" 
              step="50000"
              value={priceRange}
              onChange={(e) => setPriceRange(parseInt(e.target.value))}
              className="w-full h-1.5 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
            <div className="flex justify-between mt-3 text-[10px] font-black text-gray-300 uppercase tracking-widest">
              <span>0đ</span>
              <span>2.000.000đ</span>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {filteredProducts.length > 0 ? (
              <motion.div 
                key={viewMode + activeCategory + sortBy + searchTerm + priceRange}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className={viewMode === 'grid' 
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" 
                  : "space-y-6"
                }
              >
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24 bg-gray-50/50 rounded-[48px] border-2 border-dashed border-gray-100"
              >
                <div className="bg-white p-6 rounded-[32px] w-24 h-24 flex items-center justify-center mx-auto mb-8 shadow-xl shadow-gray-100">
                  <Search className="h-10 w-10 text-gray-200" />
                </div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">Không có kết quả</h3>
                <p className="text-gray-500 font-medium max-w-xs mx-auto mb-8 leading-relaxed">
                  Chúng tôi không tìm thấy cuốn sách nào khớp với các lựa chọn của bạn. 
                </p>
                <button
                  onClick={() => { setSearchTerm(''); setActiveCategory('all'); setPriceRange(2000000); }}
                  className="bg-indigo-600 text-white px-8 py-3.5 rounded-2xl font-black text-sm shadow-xl shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                >
                  Xóa tất cả bộ lọc
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
