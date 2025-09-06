import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../contexts/AppContext';
import ProductCard from '../components/ProductCard';
import { PlusCircle, Package } from 'lucide-react';

const MyListings: React.FC = () => {
  const { state, dispatch } = useApp();
  const navigate = useNavigate();
  const [productToDelete, setProductToDelete] = useState<string | null>(null);

  const myProducts = state.products.filter(product => product.sellerId === state.user?.id);

  const handleEdit = (productId: string) => {
    navigate(`/edit-product/${productId}`);
  };

  const handleDelete = (productId: string) => {
    if (window.confirm('Are you sure you want to delete this product listing?')) {
      dispatch({ type: 'DELETE_PRODUCT', payload: productId });
      setProductToDelete(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Listings</h1>
          <p className="text-gray-600">
            Manage your product listings ({myProducts.length} {myProducts.length === 1 ? 'item' : 'items'})
          </p>
        </div>
        <button
          onClick={() => navigate('/add-product')}
          className="mt-4 sm:mt-0 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2"
        >
          <PlusCircle className="h-5 w-5" />
          <span>Add New Product</span>
        </button>
      </div>

      {myProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {myProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showActions={true}
              onEdit={() => handleEdit(product.id)}
              onDelete={() => handleDelete(product.id)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <div className="bg-gray-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
            <Package className="h-10 w-10 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">No listings yet</h3>
          <p className="text-gray-600 mb-8 max-w-md mx-auto">
            Start selling your items on EcoFinds. Create your first product listing and contribute to a more sustainable world.
          </p>
          <button
            onClick={() => navigate('/add-product')}
            className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors inline-flex items-center space-x-2"
          >
            <PlusCircle className="h-5 w-5" />
            <span>Create Your First Listing</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default MyListings;