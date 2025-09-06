import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './contexts/AppContext';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Home from './pages/Home';
import AddProduct from './pages/AddProduct';
import EditProduct from './pages/EditProduct';
import MyListings from './pages/MyListings';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Purchases from './pages/Purchases';
import Dashboard from './pages/Dashboard';

// Demo data component
const DemoDataLoader: React.FC = () => {
  const { state, dispatch } = useApp();

  useEffect(() => {
    // Only add demo data if no products exist
    if (state.products.length === 0) {
      const demoProducts = [
        {
          id: '1',
          title: 'Vintage Leather Jacket',
          description: 'Classic brown leather jacket in excellent condition. Perfect for fall and winter.',
          category: 'Clothing',
          price: 85,
          image: 'https://images.pexels.com/photos/1124468/pexels-photo-1124468.jpeg?auto=compress&cs=tinysrgb&w=400',
          sellerId: 'demo-seller-1',
          sellerName: 'vintage_collector',
          createdAt: new Date('2024-01-15').toISOString(),
          status: 'available' as const,
        },
        {
          id: '2',
          title: 'MacBook Air 2020',
          description: 'Well-maintained MacBook Air with M1 chip. Comes with original charger and box.',
          category: 'Electronics',
          price: 750,
          image: 'https://images.pexels.com/photos/205421/pexels-photo-205421.jpeg?auto=compress&cs=tinysrgb&w=400',
          sellerId: 'demo-seller-2',
          sellerName: 'tech_guru',
          createdAt: new Date('2024-01-20').toISOString(),
          status: 'available' as const,
        },
        {
          id: '3',
          title: 'Antique Wooden Coffee Table',
          description: 'Beautiful handcrafted wooden coffee table with intricate carvings. Minor wear adds character.',
          category: 'Furniture',
          price: 120,
          image: 'https://images.pexels.com/photos/1350789/pexels-photo-1350789.jpeg?auto=compress&cs=tinysrgb&w=400',
          sellerId: 'demo-seller-3',
          sellerName: 'furniture_lover',
          createdAt: new Date('2024-01-18').toISOString(),
          status: 'available' as const,
        },
        {
          id: '4',
          title: 'Set of Classic Books',
          description: 'Collection of 12 classic literature books in good condition. Perfect for book lovers.',
          category: 'Books',
          price: 35,
          image: 'https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=400',
          sellerId: 'demo-seller-4',
          sellerName: 'book_worm',
          createdAt: new Date('2024-01-22').toISOString(),
          status: 'available' as const,
        },
        {
          id: '5',
          title: 'Professional Camera Lens',
          description: '50mm Canon lens in pristine condition. Barely used, perfect for portrait photography.',
          category: 'Electronics',
          price: 200,
          image: 'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=400',
          sellerId: 'demo-seller-5',
          sellerName: 'photo_pro',
          createdAt: new Date('2024-01-25').toISOString(),
          status: 'available' as const,
        },
        {
          id: '6',
          title: 'Garden Tool Set',
          description: 'Complete gardening tool set with shovel, rake, and pruning shears. Great for spring gardening.',
          category: 'Home & Garden',
          price: 45,
          image: 'https://images.pexels.com/photos/4505171/pexels-photo-4505171.jpeg?auto=compress&cs=tinysrgb&w=400',
          sellerId: 'demo-seller-6',
          sellerName: 'green_thumb',
          createdAt: new Date('2024-01-28').toISOString(),
          status: 'available' as const,
        },
      ];

      dispatch({ type: 'SET_PRODUCTS', payload: demoProducts });
    }
  }, [state.products.length, dispatch]);

  return null;
};

const AppRoutes: React.FC = () => {
  const { state } = useApp();

  return (
    <Router>
      <DemoDataLoader />
      <Routes>
        <Route path="/login" element={
          state.isAuthenticated ? <Navigate to="/" replace /> : <Login />
        } />
        <Route path="/register" element={
          state.isAuthenticated ? <Navigate to="/" replace /> : <Register />
        } />
        <Route path="/" element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }>
          <Route index element={<Home />} />
          <Route path="add-product" element={<AddProduct />} />
          <Route path="edit-product/:id" element={<EditProduct />} />
          <Route path="my-listings" element={<MyListings />} />
          <Route path="product/:id" element={<ProductDetail />} />
          <Route path="cart" element={<Cart />} />
          <Route path="purchases" element={<Purchases />} />
          <Route path="dashboard" element={<Dashboard />} />
        </Route>
      </Routes>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppRoutes />
    </AppProvider>
  );
};

export default App;