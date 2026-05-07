/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, FileText, Book } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { formatCurrency } from '../lib/utils';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  key?: string | number;
}

export default function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300"
    >
      <Link to={`/product/${product.id}`} className="block relative aspect-[3/4] overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.isDigital ? (
          <div className="absolute top-3 left-3 bg-indigo-600/90 backdrop-blur-sm text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md flex items-center space-x-1">
            <FileText className="h-3 w-3" />
            <span>Digital</span>
          </div>
        ) : (
          <div className="absolute top-3 left-3 bg-amber-500/90 backdrop-blur-sm text-white text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md flex items-center space-x-1">
            <Book className="h-3 w-3" />
            <span>Physical</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-white text-gray-900 px-4 py-2 rounded-full text-sm font-semibold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            Xem chi tiết
          </span>
        </div>
      </Link>

      <div className="p-5">
        <div className="flex items-center space-x-1 text-amber-500 mb-2">
          <Star className="h-3.5 w-3.5 fill-current" />
          <span className="text-xs font-semibold">{product.rating}</span>
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-bold text-gray-900 line-clamp-1 group-hover:text-indigo-600 transition-colors">
            {product.title}
          </h3>
        </Link>
        <p className="text-sm text-gray-500 mb-4 line-clamp-1">{product.author}</p>
        
        <div className="flex items-center justify-between mt-auto">
          <span className="text-indigo-600 font-bold">
            {formatCurrency(product.price)}
          </span>
          <button
            onClick={() => onAddToCart(product)}
            className="bg-indigo-50 p-2.5 rounded-xl text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all duration-300 active:scale-95"
            title="Thêm vào giỏ hàng"
          >
            <ShoppingCart className="h-5 w-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
