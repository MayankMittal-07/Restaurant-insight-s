import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { BookingProvider } from './context/BookingContext';
import { AuthProvider } from './context/AuthContext';
import { OrderProvider } from './context/OrderContext';
import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';
import AdminRoute from './components/AdminRoute';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Reservation from './pages/Reservation';
import Dashboard from './pages/admin/Dashboard';
import Checkout from './pages/Checkout';
import MyBookings from './pages/MyBookings';
import Signup from './pages/Signup';
import Login from './pages/Login';
import UserProfile from './pages/UserProfile';
import ForgotPassword from './pages/ForgotPassword';

// Placeholder Pages for secondary admin routes
const AdminPlaceholder = ({ title }) => (
  <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-100 min-h-[50vh] flex flex-col items-center justify-center">
    <h2 className="text-2xl font-bold text-slate-800 mb-2">{title}</h2>
    <p className="text-slate-500">Detailed analytics view coming soon.</p>
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <OrderProvider>
          <CartProvider>
            <BookingProvider>
              <Routes>
                {/* Public Routes */}
                <Route element={<PublicLayout />}>
                  <Route path="/" element={<Home />} />
                  <Route path="/menu" element={<Menu />} />
                  <Route path="/reservation" element={<Reservation />} />
                  <Route path="/checkout" element={<Checkout />} />
                  <Route path="/my-bookings" element={<MyBookings />} />
                  <Route path="/about" element={<div className="container mx-auto px-4 py-20 text-center"><h1 className="text-4xl font-bold text-slate-800">Our Story</h1><p className="mt-4 text-slate-600">Established in 2024, Azure Bites brings the ocean to your plate.</p></div>} />

                  {/* Auth Routes */}
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/profile" element={<UserProfile />} />
                </Route>

                {/* Admin Routes - Protected */}
                <Route path="/admin" element={
                  <AdminRoute>
                    <AdminLayout />
                  </AdminRoute>
                }>
                  <Route index element={<Navigate to="dashboard" replace />} />
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="sales" element={<AdminPlaceholder title="Sales Analytics" />} />
                  <Route path="customers" element={<AdminPlaceholder title="Customer Insights" />} />
                  <Route path="menu" element={<AdminPlaceholder title="Menu Performance" />} />
                  <Route path="orders" element={<AdminPlaceholder title="Live Orders" />} />
                </Route>
              </Routes>
            </BookingProvider>
          </CartProvider>
        </OrderProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
