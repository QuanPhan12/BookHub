/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AlertTriangle, Hammer, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen bg-indigo-600 flex items-center justify-center p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[48px] p-12 shadow-2xl"
      >
        <div className="bg-amber-100 w-24 h-24 rounded-[32px] flex items-center justify-center mx-auto mb-8">
           <Hammer className="h-12 w-12 text-amber-600 animate-bounce" />
        </div>
        
        <h1 className="text-3xl font-black text-gray-900 mb-4">Hệ thống đang bảo trì</h1>
        <p className="text-gray-500 font-medium leading-relaxed mb-8">
          Chúng tôi đang nâng cấp hệ thống để mang lại trải nghiệm tốt nhất cho bạn. 
          Vui lòng quay lại sau ít phút.
        </p>

        <div className="space-y-4">
           <div className="flex items-center justify-center space-x-2 text-indigo-600 bg-indigo-50 py-3 rounded-2xl border border-indigo-100">
              <Clock className="h-5 w-5" />
              <span className="font-bold">Dự kiến hoàn thành: 15 phút</span>
           </div>
           
           <div className="flex items-center justify-center space-x-2 text-gray-400">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-widest">Admin Access Restricted</span>
           </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100">
           <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">BookHub Support Team</p>
        </div>
      </motion.div>
    </div>
  );
}
