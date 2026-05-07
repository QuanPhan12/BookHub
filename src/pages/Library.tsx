/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Search, 
  Clock, 
  ArrowLeft, 
  FileText,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
  Info,
  Calendar,
  User,
  Star
} from 'lucide-react';
import { Product } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface LibraryProps {
  products: Product[];
}

export default function Library({ products }: LibraryProps) {
  const { user } = useAuth();
  const [selectedBook, setSelectedBook] = useState<Product | null>(null);
  const [isReaderOpen, setIsReaderOpen] = useState(false);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [activeBookForDetail, setActiveBookForDetail] = useState<Product | null>(null);

  // Simulation: Filter digital books as "purchased" library for demo
  const libraryBooks = products.filter(p => p.isDigital);

  if (!user) return null;

  const handleOpenDetail = (book: Product) => {
    setActiveBookForDetail(book);
    setIsDetailOpen(true);
  };

  const handleRead = (book: Product) => {
    setSelectedBook(book);
    setIsReaderOpen(true);
    setIsDetailOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-black text-gray-900 mb-2">Thư viện của tôi</h1>
          <p className="text-gray-500">Tất cả tài liệu số bạn đã mua</p>
        </div>
        <div className="relative">
          <input
            type="text"
            placeholder="Tìm trong thư viện..."
            className="pl-10 pr-4 py-3 bg-white border border-gray-100 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500 w-64 shadow-sm"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {libraryBooks.length > 0 ? libraryBooks.map((book) => (
          <motion.div
            key={book.id}
            whileHover={{ y: -10 }}
            className="bg-white rounded-[32px] border border-gray-100 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all group"
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
              <img
                src={book.image}
                alt={book.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 space-y-3">
                <button
                  onClick={() => handleRead(book)}
                  className="w-full bg-white text-indigo-600 py-3 rounded-2xl font-bold flex items-center justify-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
                >
                  <BookOpen className="h-5 w-5" />
                  <span>Đọc ngay</span>
                </button>
                <button
                  onClick={() => handleOpenDetail(book)}
                  className="w-full bg-indigo-600/90 text-white py-3 rounded-2xl font-bold flex items-center justify-center space-x-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75"
                >
                  <Info className="h-5 w-5" />
                  <span>Chi tiết</span>
                </button>
              </div>
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm p-2 rounded-xl border border-gray-100 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <Bookmark className="h-4 w-4 text-indigo-600" />
              </div>
            </div>
            <div className="p-6">
              <h3 className="font-bold text-gray-900 line-clamp-1 mb-1">{book.title}</h3>
              <p className="text-sm text-gray-500 mb-4">{book.author}</p>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                <div className="h-full bg-indigo-500 w-1/3 rounded-full" />
              </div>
              <div className="flex justify-between items-center text-[10px] uppercase tracking-widest font-bold text-gray-400">
                <div className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>Đã đọc 32%</span>
                </div>
                <span>Hôm qua</span>
              </div>
            </div>
          </motion.div>
        )) : (
          <div className="col-span-full py-20 text-center bg-gray-50 rounded-[40px] border-2 border-dashed border-gray-200">
            <div className="bg-white p-6 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6 shadow-sm">
              <FileText className="h-10 w-10 text-gray-300" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Thư viện chưa có sách</h3>
            <p className="text-gray-500">Hãy khám phá và mua sắm những cuốn sách số mới nhất!</p>
          </div>
        )}
      </div>

      {/* Book Detail Modal */}
      <AnimatePresence>
        {isDetailOpen && activeBookForDetail && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-white w-full max-w-4xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col md:flex-row relative max-h-[90vh]"
            >
              <button 
                onClick={() => setIsDetailOpen(false)}
                className="absolute top-6 right-6 p-2 bg-white/80 backdrop-blur rounded-full shadow-lg z-10 hover:bg-gray-100 transition-all"
              >
                <X className="h-6 w-6 text-gray-900" />
              </button>

              <div className="w-full md:w-2/5 p-10 bg-gray-50/50 flex flex-col items-center">
                <img 
                  src={activeBookForDetail.image} 
                  alt={activeBookForDetail.title} 
                  className="w-full aspect-[3/4] object-cover rounded-3xl shadow-2xl mb-8 transform -rotate-1"
                />
                <button
                  onClick={() => handleRead(activeBookForDetail)}
                  className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all active:scale-95"
                >
                  <BookOpen className="h-6 w-6" />
                  <span>Bắt đầu đọc</span>
                </button>
              </div>

              <div className="flex-1 p-10 md:p-12 overflow-y-auto">
                <div className="space-y-8">
                  <div>
                     <h2 className="text-3xl font-black text-gray-900 mb-2 leading-tight">{activeBookForDetail.title}</h2>
                     <div className="flex items-center space-x-4 text-gray-500 mt-4">
                       <div className="flex items-center space-x-1.5">
                         <User className="h-4 w-4" />
                         <span className="text-sm font-bold">{activeBookForDetail.author}</span>
                       </div>
                       <div className="h-1 w-1 bg-gray-300 rounded-full" />
                       <div className="flex items-center space-x-1.5">
                         <Calendar className="h-4 w-4" />
                         <span className="text-sm font-bold">{activeBookForDetail.publishedDate}</span>
                       </div>
                     </div>
                  </div>

                  <div className="flex items-center space-x-8">
                     <div className="text-center">
                        <div className="flex items-center justify-center space-x-1 text-amber-500 mb-1">
                           <Star className="h-5 w-5 fill-current" />
                           <span className="text-lg font-black">{activeBookForDetail.rating}</span>
                        </div>
                        <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Đánh giá</p>
                     </div>
                     <div className="h-10 w-px bg-gray-100" />
                     <div className="text-center">
                        <div className="text-lg font-black text-gray-900 mb-1">150</div>
                        <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Trang</p>
                     </div>
                     <div className="h-10 w-px bg-gray-100" />
                     <div className="text-center">
                        <div className="text-lg font-black text-indigo-600 mb-1">PDF</div>
                        <p className="text-[10px] uppercase font-black text-gray-400 tracking-widest">Định dạng</p>
                     </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-gray-900 mb-4 uppercase tracking-wider">Mô tả nội dung</h3>
                    <p className="text-gray-600 leading-relaxed text-sm md:text-base italic bg-gray-50 p-6 rounded-3xl border border-gray-100">
                      {activeBookForDetail.description}
                    </p>
                  </div>

                  <div className="pt-4 grid grid-cols-2 gap-4">
                     <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                        <p className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-1">Trạng thái</p>
                        <p className="text-sm font-bold text-indigo-900">Đã sở hữu</p>
                     </div>
                     <div className="p-4 bg-green-50 border border-green-100 rounded-2xl">
                        <p className="text-xs font-black text-green-400 uppercase tracking-widest mb-1">Cập nhật</p>
                        <p className="text-sm font-bold text-green-900 font-mono">v1.2.0</p>
                     </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Full Screen Reader Modal */}
      <AnimatePresence>
        {isReaderOpen && selectedBook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-white flex flex-col"
          >
            {/* Reader Controls */}
            <div className="h-16 border-b border-gray-100 px-6 flex justify-between items-center bg-white">
              <div className="flex items-center space-x-6">
                <button
                  onClick={() => setIsReaderOpen(false)}
                  className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                <div className="h-8 w-px bg-gray-100 mx-2" />
                <div className="flex items-center space-x-4">
                  <div className="bg-indigo-600 p-2 rounded-lg">
                    <FileText className="h-4 w-4 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 line-clamp-1">{selectedBook.title}</h3>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                  <Bookmark className="h-5 w-5" />
                </button>
                <button className="p-2.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all">
                  <Maximize2 className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Reader Viewport */}
            <div className="flex-1 overflow-y-auto bg-gray-50 flex justify-center py-12 px-4 scrollbar-hide">
              {selectedBook.pdfUrl ? (
                <div className="w-full h-full max-w-5xl bg-white shadow-2xl rounded-xl overflow-hidden border border-gray-200">
                  <iframe 
                    src={selectedBook.pdfUrl} 
                    className="w-full h-full border-none"
                    title={`Reading: ${selectedBook.title}`}
                  />
                </div>
              ) : (
                <div className="w-full max-w-3xl bg-white min-h-screen shadow-lg rounded-sm p-16 md:p-24 font-serif leading-loose text-gray-800 text-xl border border-gray-100">
                  <div className="mb-20 text-center">
                     <h1 className="text-4xl font-bold mb-4">{selectedBook.title}</h1>
                     <p className="text-gray-400 italic">Bản quyền thuộc về {selectedBook.author}</p>
                  </div>
                  <div className="space-y-8 hyphens-auto">
                      {selectedBook.content ? (
                        selectedBook.content.split('...').map((chunk, i) => (
                          <p key={i} className="mb-6">{chunk.trim()}</p>
                        ))
                      ) : (
                        <p className="text-center text-gray-400 py-20">Nội dung đang được cập nhật cho thư viện của bạn...</p>
                      )}
                  </div>
                </div>
              )}
            </div>

            {/* Reader Navigation Footer */}
            <div className="h-16 border-t border-gray-100 px-6 flex justify-between items-center bg-white">
              <div className="flex-1 flex justify-center items-center space-x-12">
                <button className="flex items-center space-x-2 text-gray-400 hover:text-indigo-600 font-bold transition-all">
                  <ChevronLeft className="h-5 w-5" />
                  <span>Trang trước</span>
                </button>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest px-4 py-1.5 bg-gray-50 rounded-full">
                  Trang 1 / 150
                </div>
                <button className="flex items-center space-x-2 text-gray-400 hover:text-indigo-600 font-bold transition-all">
                  <span>Trang sau</span>
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
