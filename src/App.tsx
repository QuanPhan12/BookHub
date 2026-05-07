/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, ReactNode } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPassword from './pages/ForgotPassword';
import ProfilePage from './pages/ProfilePage';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminLayout from './components/AdminLayout';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminProfile from './pages/AdminProfile';
import AdminSettings from './pages/AdminSettings';
import ProductDetail from './pages/ProductDetail';
import Library from './pages/Library';
import AdminOrders from './pages/AdminOrders';
import AdminUsers from './pages/AdminUsers';
import MaintenancePage from './pages/MaintenancePage';
import { Product, CartItem, Order, User, SystemSettings } from './types';
import { MOCK_PRODUCTS as INITIAL_PRODUCTS } from './constants';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Protected Route Component
function ProtectedRoute({ children, role, settings }: { children: ReactNode; role?: 'user' | 'admin', settings?: SystemSettings }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }

  // Check Maintenance Mode
  if (settings?.maintenanceMode && user?.role !== 'admin') {
    return <MaintenancePage />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (role && user.role !== role) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function MainLayout({ 
  children, 
  cartCount,
  settings
}: { 
  children: ReactNode; 
  cartCount: number;
  settings: SystemSettings;
}) {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isAuthRoute = ['/login', '/register', '/forgot-password'].includes(location.pathname);

  // Still allow admin to access site even during maintenance
  const { user } = useAuth();
  if (settings.maintenanceMode && !isAdminRoute && !isAuthRoute && user?.role !== 'admin') {
     return <MaintenancePage />;
  }

  if (isAdminRoute) return <>{children}</>;

  return (
    <div className="flex flex-col min-h-screen">
      {!isAuthRoute && <Header cartCount={cartCount} />}
      <main className="flex-1">
        {children}
      </main>
      {!isAuthRoute && <Footer />}
    </div>
  );
}

export default function App() {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('bookhub_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('bookhub_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('bookhub_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [allUsers, setAllUsers] = useState<User[]>(() => {
    const pool = localStorage.getItem('bookhub_users_pool');
    return pool ? JSON.parse(pool) : [
      { id: 'admin-1', email: 'admin@bookhub.com', name: 'Quản trị viên', role: 'admin', joinedAt: '2024-01-01T00:00:00Z' }
    ];
  });

  // Sync with pool whenever something updates
  useEffect(() => {
    const handleStorageChange = () => {
      const pool = localStorage.getItem('bookhub_users_pool');
      if (pool) setAllUsers(JSON.parse(pool));
      
      const savedOrders = localStorage.getItem('bookhub_orders');
      if (savedOrders) setOrders(JSON.parse(savedOrders));
    };
    window.addEventListener('storage', handleStorageChange);
    // Also poll every 2 seconds for local tab changes not caught by 'storage' event
    const interval = setInterval(handleStorageChange, 2000);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, []);

  const [settings, setSettings] = useState<SystemSettings>(() => {
    const saved = localStorage.getItem('bookhub_settings');
    if (saved) return JSON.parse(saved);
    return {
      siteName: 'BookHub - Digital Library',
      supportEmail: 'support@bookhub.com',
      seoDescription: 'Nền tảng mua sắm và đọc sách kỹ thuật số hàng đầu Việt Nam',
      maintenanceMode: false,
      storeInfo: {
        address: '123 Đường Sách, Quận 1, TP. HCM',
        phone: '0123 456 789',
        operatingHours: '08:00 - 22:00'
      },
      paymentMethods: {
        stripe: true,
        momo: true,
        cod: false,
        stripeKey: 'pk_test_********************',
        momoMerchantId: 'MOMO123456789'
      },
      notifications: {
        newOrder: true,
        newUser: true,
        dailyRevenue: false
      },
      security: {
        twoFactorRequired: true,
        sessionTimeout: 30,
        passwordComplexity: true
      },
      advanced: {
        apiKey: 'bh_live_****************',
        debugMode: false,
        autoBackup: true
      }
    };
  });

  useEffect(() => {
    localStorage.setItem('bookhub_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('bookhub_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bookhub_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('bookhub_all_users', JSON.stringify(allUsers));
  }, [allUsers]);

  useEffect(() => {
    localStorage.setItem('bookhub_settings', JSON.stringify(settings));
    document.title = settings.siteName;
  }, [settings]);

  // Product Management Actions
  const handleAddProduct = (newProduct: Product) => {
    setProducts(prev => [...prev, newProduct]);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleAddToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateCartQuantity = (id: string, delta: number) => {
    setCart((prevCart) => {
      return prevCart.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(1, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      });
    });
  };

  const handleRemoveFromCart = (id: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddOrder = (order: Order) => {
    setOrders(prev => [order, ...prev]);
  };

  const handleUpdateOrder = (updatedOrder: Order) => {
    setOrders(prev => prev.map(o => o.id === updatedOrder.id ? updatedOrder : o));
  };

  const handleRegisterUser = (user: User) => {
    setAllUsers(prev => {
      if (prev.find(u => u.email === user.email)) return prev;
      return [...prev, user];
    });
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <AuthProvider>
      <BrowserRouter>
        <ScrollToTop />
        <MainLayout cartCount={cartCount} settings={settings}>
          <Routes>
            <Route path="/" element={<Home onAddToCart={handleAddToCart} products={products} />} />
            <Route path="/shop" element={<Shop onAddToCart={handleAddToCart} products={products} />} />
            <Route path="/product/:id" element={<ProductDetail onAddToCart={handleAddToCart} products={products} />} />
            
            <Route 
              path="/cart" 
              element={
                <Cart 
                  cart={cart} 
                  onUpdateQuantity={handleUpdateCartQuantity} 
                  onRemove={handleRemoveFromCart} 
                />
              } 
            />
            
            <Route 
              path="/checkout" 
              element={
                <ProtectedRoute settings={settings}>
                  <Checkout 
                    cart={cart} 
                    onClearCart={handleClearCart} 
                    onAddOrder={handleAddOrder}
                    settings={settings}
                  />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/library" 
              element={
                <ProtectedRoute settings={settings}>
                  <Library products={products} />
                </ProtectedRoute>
              } 
            />
            
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route 
              path="/profile" 
              element={
                <ProtectedRoute settings={settings}>
                  <ProfilePage />
                </ProtectedRoute>
              } 
            />
            
            {/* Admin Routes */}
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout><AdminDashboard orders={orders} users={allUsers} /></AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/products" 
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout>
                    <AdminProducts 
                      products={products} 
                      onAdd={handleAddProduct}
                      onUpdate={handleUpdateProduct}
                      onDelete={handleDeleteProduct}
                    />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/profile" 
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout>
                    <AdminProfile />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/orders" 
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout>
                    <AdminOrders orders={orders} onUpdateOrder={handleUpdateOrder} />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/users" 
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout>
                    <AdminUsers users={allUsers} />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/settings" 
              element={
                <ProtectedRoute role="admin">
                  <AdminLayout>
                    <AdminSettings settings={settings} onUpdateSettings={setSettings} />
                  </AdminLayout>
                </ProtectedRoute>
              } 
            />
            
            {/* Fallback */}
            <Route path="*" element={<div className="min-h-[60vh] flex items-center justify-center p-20 text-center">
              <div>
                 <h1 className="text-6xl font-black text-indigo-600 mb-4">404</h1>
                 <h2 className="text-2xl font-bold text-gray-900 mb-6">Trang không tồn tại</h2>
                 <button onClick={() => window.history.back()} className="text-indigo-600 font-bold border-b-2 border-indigo-600">Quay lại</button>
              </div>
            </div>} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </AuthProvider>
  );
}


