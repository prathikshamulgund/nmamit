import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Leaf, Home, PlusCircle, User, ShoppingCart, History, LogOut } from 'lucide-react';

const Layout: React.FC = () => {
  const { state, dispatch } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  const cartItemsCount = state.cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-2xl font-bold text-gray-900">EcoFinds</span>
            </Link>

            {state.isAuthenticated && (
              <div className="flex items-center space-x-4">
                <span className="text-gray-700">Welcome, {state.user?.username}</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-1">
        {/* Sidebar Navigation */}
        {state.isAuthenticated && (
          <nav className="w-64 bg-white shadow-sm min-h-screen">
            <div className="p-4">
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive('/') 
                        ? 'bg-green-50 text-green-700 border-r-2 border-green-600' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <Home className="h-5 w-5" />
                    <span>Browse Products</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/add-product"
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive('/add-product') 
                        ? 'bg-green-50 text-green-700 border-r-2 border-green-600' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <PlusCircle className="h-5 w-5" />
                    <span>Add Product</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/my-listings"
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive('/my-listings') 
                        ? 'bg-green-50 text-green-700 border-r-2 border-green-600' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <User className="h-5 w-5" />
                    <span>My Listings</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/cart"
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive('/cart') 
                        ? 'bg-green-50 text-green-700 border-r-2 border-green-600' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>Cart</span>
                    {cartItemsCount > 0 && (
                      <span className="bg-green-600 text-white text-xs rounded-full px-2 py-1 ml-auto">
                        {cartItemsCount}
                      </span>
                    )}
                  </Link>
                </li>
                <li>
                  <Link
                    to="/purchases"
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive('/purchases') 
                        ? 'bg-green-50 text-green-700 border-r-2 border-green-600' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <History className="h-5 w-5" />
                    <span>Purchase History</span>
                  </Link>
                </li>
                <li>
                  <Link
                    to="/dashboard"
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive('/dashboard') 
                        ? 'bg-green-50 text-green-700 border-r-2 border-green-600' 
                        : 'text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    <User className="h-5 w-5" />
                    <span>Dashboard</span>
                  </Link>
                </li>
              </ul>
            </div>
          </nav>
        )}

        {/* Page Content */}
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;