import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import { Calendar, Package, DollarSign, ShoppingBag } from 'lucide-react';

const Purchases: React.FC = () => {
  const { state } = useApp();

  const userPurchases = state.purchases.filter(purchase => purchase.buyerId === state.user?.id);
  const sortedPurchases = userPurchases.sort((a, b) => 
    new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime()
  );

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Purchase History</h1>
        <p className="text-gray-600">
          View your previous orders ({sortedPurchases.length} {sortedPurchases.length === 1 ? 'purchase' : 'purchases'})
        </p>
      </div>

      {sortedPurchases.length > 0 ? (
        <div className="space-y-6">
          {sortedPurchases.map((purchase) => (
            <div key={purchase.id} className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="bg-green-100 rounded-full p-2">
                    <Package className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">Order #{purchase.id.slice(-8)}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>{new Date(purchase.purchaseDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-4 w-4" />
                        <span>${purchase.totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  Completed
                </span>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center space-x-4">
                  <img
                    src={purchase.product.image || 'https://images.pexels.com/photos/3584564/pexels-photo-3584564.jpeg?auto=compress&cs=tinysrgb&w=200'}
                    alt={purchase.product.title}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <Link
                      to={`/product/${purchase.product.id}`}
                      className="text-lg font-medium text-gray-900 hover:text-green-600 transition-colors"
                    >
                      {purchase.product.title}
                    </Link>
                    <p className="text-sm text-gray-600">{purchase.product.category}</p>
                    <p className="text-sm text-gray-500">Sold by {purchase.product.sellerName}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-gray-900">${purchase.product.price}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="h-10 w-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">No purchases yet</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Start shopping for sustainable second-hand items to contribute to a greener future.
          </p>
          <Link
            to="/"
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center space-x-2"
          >
            <ShoppingBag className="h-5 w-5" />
            <span>Start Shopping</span>
          </Link>
        </div>
      )}
    </div>
  );
};

export default Purchases;