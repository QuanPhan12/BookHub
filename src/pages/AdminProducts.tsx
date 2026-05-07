/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Eye, Filter, X, Zap, Sparkles, FileText, Upload, AlertCircle } from 'lucide-react';
import { formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface AdminProductsProps {
  products: Product[];
  onAdd: (product: Product) => void;
  onUpdate: (product: Product) => void;
  onDelete: (id: string) => void;
}

export default function AdminProducts({ products, onAdd, onUpdate, onDelete }: AdminProductsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    title: '',
    author: '',
    description: '',
    price: 0,
    category: 'sach-giay',
    image: '',
    isDigital: false,
    stock: 0,
    publishedDate: new Date().toISOString().split('T')[0],
    rating: 5,
    reviews: 0,
    pdfUrl: '',
    pdfName: ''
  });

  const [searchCategory, setSearchCategory] = useState('all');
  const [searchStatus, setSearchStatus] = useState('all');

  const handleOpenModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData(product);
    } else {
      setEditingProduct(null);
      setFormData({
        title: '',
        author: '',
        description: '',
        price: 0,
        category: 'van-hoc',
        image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop',
        isDigital: false,
        stock: 0,
        publishedDate: new Date().toISOString().split('T')[0],
        rating: 5,
        reviews: 0
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdate({ ...editingProduct, ...formData } as Product);
    } else {
      onAdd({
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
      } as Product);
    }
    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xoá sản phẩm này?')) {
      onDelete(id);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type === 'application/pdf') {
      const url = URL.createObjectURL(file);
      setFormData(prev => ({
        ...prev,
        pdfUrl: url,
        pdfName: file.name
      }));
    } else if (file) {
      alert('Vui lòng chọn file định dạng PDF');
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = searchCategory === 'all' || p.category === searchCategory;
    const matchesStatus = searchStatus === 'all' || 
                         (searchStatus === 'digital' ? p.isDigital : !p.isDigital);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = [
    { id: 'all', name: 'Tất cả thể loại' },
    { id: 'van-hoc', name: 'Văn học' },
    { id: 'kinh-te', name: 'Kinh tế' },
    { id: 'ky-nang', name: 'Kỹ năng' },
    { id: 'giao-khoa', name: 'Giáo khoa' },
    { id: 'tai-lieu-so', name: 'Tài liệu số' },
  ];

  return (
    <div className="space-y-8">
      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="relative flex-1 w-full md:max-w-md">
            <input
              type="text"
              placeholder="Tìm theo tên sách, tác giả..."
              className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl text-sm font-medium focus:bg-white focus:ring-4 focus:ring-indigo-100 focus:border-indigo-600 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          </div>
          <button 
            onClick={() => handleOpenModal()}
            className="w-full md:w-auto flex items-center justify-center space-x-2 bg-indigo-600 px-8 py-3 rounded-2xl text-sm font-black text-white hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95"
          >
            <Plus className="h-5 w-5" />
            <span>Thêm sản phẩm</span>
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-50">
           <div className="flex items-center space-x-3">
              <Filter className="h-4 w-4 text-gray-400" />
              <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Bộ lọc:</span>
           </div>
           
           <select 
             value={searchCategory}
             onChange={(e) => setSearchCategory(e.target.value)}
             className="bg-gray-50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-600 focus:ring-2 focus:ring-indigo-500"
           >
             {categories.map(cat => (
               <option key={cat.id} value={cat.id}>{cat.name}</option>
             ))}
           </select>

           <select 
             value={searchStatus}
             onChange={(e) => setSearchStatus(e.target.value)}
             className="bg-gray-50 border-none rounded-xl px-4 py-2 text-xs font-bold text-gray-600 focus:ring-2 focus:ring-indigo-500"
           >
             <option value="all">Mọi loại hình</option>
             <option value="digital">Tài liệu số (Digital)</option>
             <option value="physical">Sách giấy (Physical)</option>
           </select>

           {(searchTerm || searchCategory !== 'all' || searchStatus !== 'all') && (
             <button 
               onClick={() => { setSearchTerm(''); setSearchCategory('all'); setSearchStatus('all'); }}
               className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:underline"
             >
               Xóa bộ lọc
             </button>
           )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden min-h-[400px]">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] bg-gray-50/50 border-b border-gray-50">
                <th className="px-8 py-5">Sách & Thông tin</th>
                <th className="px-8 py-5">Tác giả</th>
                <th className="px-8 py-5">Thể loại</th>
                <th className="px-8 py-5">Giá bán</th>
                <th className="px-8 py-5">Kho</th>
                <th className="px-8 py-5 text-right">Hành động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredProducts.length > 0 ? filteredProducts.map((product) => (
                <motion.tr
                  key={product.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="hover:bg-gray-50/50 transition-colors group"
                >
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-6">
                      <div className="relative">
                        <img
                          src={product.image}
                          alt={product.title}
                          className="h-16 w-12 rounded-xl object-cover shadow-lg transition-transform group-hover:scale-105"
                        />
                        <div className={`absolute -top-2 -right-2 p-1 rounded-lg shadow-sm border border-white ${product.isDigital ? 'bg-indigo-600' : 'bg-amber-500'}`}>
                           {product.isDigital ? <Zap className="h-3 w-3 text-white" /> : <Sparkles className="h-3 w-3 text-white" />}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-black text-gray-900 line-clamp-1">{product.title}</p>
                        <div className="flex items-center mt-1.5 space-x-3">
                           <span className={`text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border ${
                             product.isDigital 
                             ? 'text-indigo-600 bg-indigo-50 border-indigo-100' 
                             : 'text-amber-600 bg-amber-50 border-amber-100'
                           }`}>
                             {product.isDigital ? 'Digital' : 'Physical'}
                           </span>
                           <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest italic">ID: {product.id.slice(0, 8)}</span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-gray-900">{product.author}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center">
                      <div className="w-1.5 h-1.5 bg-gray-300 rounded-full mr-2" />
                      {categories.find(c => c.id === product.category)?.name || product.category}
                    </span>
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                       <span className="text-sm font-black text-gray-900">{formatCurrency(product.price)}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 bg-gray-50 rounded-full border border-gray-100">
                       <div className={`h-2 w-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : 'bg-red-500 animate-pulse'}`} />
                       <span className="text-xs font-black text-gray-700">{product.stock}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => handleOpenModal(product)}
                        className="p-3 text-gray-400 hover:text-indigo-600 hover:bg-white border border-transparent hover:border-gray-100 rounded-2xl transition-all shadow-sm"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-3 text-gray-400 hover:text-red-500 hover:bg-white border border-transparent hover:border-gray-100 rounded-2xl transition-all shadow-sm"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-8 py-32 text-center">
                    <div className="flex flex-col items-center">
                      <div className="bg-gray-50 p-6 rounded-[32px] mb-6">
                        <Search className="h-12 w-12 text-gray-200" />
                      </div>
                      <h3 className="text-xl font-black text-gray-900 mb-2">Không tìm thấy sản phẩm</h3>
                      <p className="text-gray-400 font-medium text-sm">Hãy thử thay đổi tiêu chí lọc hoặc thêm sản phẩm mới</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal (Add/Edit) */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
            >
              <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                <div className="flex items-center space-x-3">
                  <div className="bg-indigo-600 p-2 rounded-xl">
                    <Sparkles className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-xl font-black text-gray-900">
                    {editingProduct ? 'Cập nhật sản phẩm' : 'Thêm sản phẩm mới'}
                  </h3>
                </div>
                <button onClick={handleCloseModal} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-xl transition-all">
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tên sản phẩm</label>
                    <input
                      required
                      type="text"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Tác giả</label>
                    <input
                      required
                      type="text"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                      value={formData.author}
                      onChange={(e) => setFormData({...formData, author: e.target.value})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Giá sản phẩm (VNĐ)</label>
                    <input
                      required
                      type="number"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Số lượng tồn kho</label>
                    <input
                      required
                      type="number"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                      value={formData.stock}
                      onChange={(e) => setFormData({...formData, stock: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Thể loại</label>
                    <select
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-bold"
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value as any})}
                    >
                      {categories.filter(c => c.id !== 'all').map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-4 pt-6">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <div className="relative">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          checked={formData.isDigital}
                          onChange={(e) => setFormData({...formData, isDigital: e.target.checked})}
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                      </div>
                      <span className="text-sm font-bold text-gray-700 flex items-center space-x-2">
                        <Zap className={`h-4 w-4 ${formData.isDigital ? 'text-indigo-600' : 'text-gray-400'}`} />
                        <span>Sách kỹ thuật số</span>
                      </span>
                    </label>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Link ảnh bìa</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    value={formData.image}
                    onChange={(e) => setFormData({...formData, image: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Mô tả chi tiết</label>
                  <textarea
                    rows={4}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all"
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                {formData.isDigital && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-top-2">
                    <div className="space-y-2">
                       <label className="text-xs font-bold text-indigo-400 uppercase tracking-widest">Nội dung xem trước (Đọc thử)</label>
                       <textarea
                        rows={3}
                        className="w-full px-4 py-3 bg-indigo-50 border border-indigo-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all font-serif"
                        placeholder="Khoảng 1-2 trang đầu..."
                        value={formData.previewContent}
                        onChange={(e) => setFormData({...formData, previewContent: e.target.value})}
                      />
                    </div>
                    <div className="space-y-3 pt-2">
                       <label className="text-xs font-bold text-indigo-400 uppercase tracking-widest block">Tải nội dung PDF</label>
                       <div className="flex flex-col space-y-4">
                         {formData.pdfName && (
                           <div className="flex items-center justify-between bg-indigo-50 p-4 rounded-2xl border border-indigo-100">
                             <div className="flex items-center space-x-3">
                               <div className="bg-white p-2 rounded-lg shadow-sm">
                                 <FileText className="h-5 w-5 text-indigo-600" />
                               </div>
                               <div className="overflow-hidden">
                                 <p className="text-sm font-bold text-indigo-900 truncate max-w-[200px]">{formData.pdfName}</p>
                                 <p className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">File PDF đã chọn</p>
                               </div>
                             </div>
                             <button 
                               type="button"
                               onClick={() => setFormData(prev => ({ ...prev, pdfUrl: '', pdfName: '' }))}
                               className="p-2 text-indigo-300 hover:text-red-500 hover:bg-white rounded-xl transition-all"
                             >
                               <Trash2 className="h-4 w-4" />
                             </button>
                           </div>
                         )}
                         
                         <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-indigo-200 rounded-3xl cursor-pointer bg-indigo-50/30 hover:bg-indigo-50/50 transition-all group">
                           <div className="flex flex-col items-center justify-center pt-5 pb-6">
                             <Upload className="w-8 h-8 mb-3 text-indigo-400 group-hover:scale-110 transition-transform" />
                             <p className="mb-2 text-sm text-indigo-600 font-bold">Thả file PDF hoặc Click để chọn</p>
                             <p className="text-xs text-indigo-400">Hỗ trợ các file định dạng .pdf</p>
                           </div>
                           <input type="file" className="hidden" accept=".pdf" onChange={handleFileChange} />
                         </label>
                       </div>
                    </div>
                  </div>
                )}

                <div className="pt-6 flex gap-4">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-6 py-4 rounded-2xl text-sm font-bold text-gray-500 border border-gray-100 hover:bg-gray-50 transition-all active:scale-95"
                  >
                    Huỷ bỏ
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-4 rounded-2xl text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95"
                  >
                    {editingProduct ? 'Lưu thay đổi' : 'Xác nhận thêm'}
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
