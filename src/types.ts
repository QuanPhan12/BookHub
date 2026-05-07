/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  category: 'sach-giay' | 'tai-lieu-so';
  image: string;
  isDigital: boolean;
  stock: number;
  publishedDate: string;
  rating: number;
  reviews: number;
  content?: string;
  previewContent?: string;
  pdfUrl?: string;
  pdfName?: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  avatar?: string;
  password?: string;
  phone?: string;
  address?: string;
  bio?: string;
  joinedAt?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  createdAt: string;
  customerName: string;
  customerEmail: string;
}

export interface SystemSettings {
  siteName: string;
  supportEmail: string;
  seoDescription: string;
  maintenanceMode: boolean;
  storeInfo: {
    address: string;
    phone: string;
    operatingHours: string;
  };
  paymentMethods: {
    stripe: boolean;
    momo: boolean;
    cod: boolean;
    stripeKey: string;
    momoMerchantId: string;
  };
  notifications: {
    newOrder: boolean;
    newUser: boolean;
    dailyRevenue: boolean;
  };
  security: {
    twoFactorRequired: boolean;
    sessionTimeout: number;
    passwordComplexity: boolean;
  };
  advanced: {
    apiKey: string;
    debugMode: boolean;
    autoBackup: boolean;
  };
}
