import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { ShoppingCart, Trash2, Plus, Minus } from 'lucide-react';

const Cart: React.FC = () => {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();

  const cartProducts = state.cart
    .map(cartItem => {
      const product = state.products.find(p => p.id === cartItem.productId);
      return product ? { ...product, quantity: cartItem.quantity } : null;
    })
    .filter(Boolean);

  const total = cartProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);

  const handleRemoveFromCart = (productId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: productId });
  };

  const handleCheckout = () => {
    if (cartProducts.length === 0) return;

    // Create purchases for each item in cart
    cartProducts.forEach(product => {
      const purchase = {
        id: Date.now().toString() + Math.random().toString(),
        productId: product.id,
        product: product,
        buyerId: state.user!.id,
        purchaseDate: new Date().toISOString(),
        totalAmount: product.price * product.quantity,
      };
      dispatch({ type: 'ADD_PURCHASE', payload: purchase });
      
      // Mark product as sold
      dispatch({ 
        type: 'UPDATE_PRODUCT', 
        payload: { ...product, status: 'sold' }
      });
    });

    dispatch({ type: 'CLEAR_CART' });
    alert('Purchase successful! Check your purchase history.');
    navigate('/purchases');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Shopping Cart</h1>
        <p className="text-gray-600">
          {cartProducts.length} {cartProducts.length === 1 ? 'item' : 'items'} in your cart
        </p>
      </div>

      {cartProducts.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center space-x-4">
                  <Link to={`/product/${product.id}`} className="flex-shrink-0">
                    <img
                      src={product.image || 'https://images.pexels.com/photos/3584564/pexels-photo-3584564.jpeg?auto=compress&cs=tinysrgb&w=200'}
                      alt={product.title}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                  </Link>
                  
                  <div className="flex-1">
                    <Link to={`/product/${product.id}`} className="hover:text-green-600">
                      <h3 className="text-lg font-semibold text-gray-900">{product.title}</h3>
                    </Link>
                    <p className="text-sm text-gray-600">{product.category}</p>
                    <p className="text-sm text-gray-500">by {product.sellerName}</p>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-lg font-semibold text-gray-900">${product.price}</p>
                      <p className="text-sm text-gray-500">Qty: {product.quantity}</p>
                    </div>
                    
                    <button
                      onClick={() => handleRemoveFromCart(product.id)}
                      className="text-red-500 hover:text-red-700 transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-semibold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
                <div className="border-t border-gray-200 pt-3">
                  <div className="flex justify-between">
                    <span className="text-lg font-semibold">Total</span>
                    <span className="text-lg font-bold text-green-600">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              
              <button
                onClick={handleCheckout}
                className="w-full bg-green-600 text-white py-3 px-4 rounded-lg hover:bg-green-700 transition-colors font-semibold"
              >
                Proceed to Checkout
              </button>
              
              <Link
                to="/"
                className="block w-full text-center mt-3 text-green-600 hover:text-green-700 transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="h-10 w-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">Your cart is empty</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Discover amazing second-hand finds and start building a more sustainable future.
          </p>
          <Link
            to="/"
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center space-x-2"
          >
            <ShoppingCart className="h-5 w-5" />
            <span>Start Shopping</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Cart;