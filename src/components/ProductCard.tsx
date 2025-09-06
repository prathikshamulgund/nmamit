import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { ShoppingCart, Edit, Trash2 } from 'lucide-react';
import { useApp } from '../contexts/AppContext';

interface ProductCardProps {
  product: Product;
  showActions?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ 
  product, 
  showActions = false, 
  onEdit, 
  onDelete 
}) => {
  const { state, dispatch } = useApp();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch({ type: 'ADD_TO_CART', payload: product.id });
  };

  const isOwnProduct = state.user?.id === product.sellerId;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-w-16 aspect-h-12 bg-gray-200">
          <img
            src={product.image || 'https://images.pexels.com/photos/3584564/pexels-photo-3584564.jpeg?auto=compress&cs=tinysrgb&w=400'}
            alt={product.title}
            className="w-full h-48 object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-gray-900 truncate">{product.title}</h3>
          <p className="text-sm text-gray-600 mb-2 truncate">{product.category}</p>
          <p className="text-xl font-bold text-green-600">${product.price}</p>
          <p className="text-sm text-gray-500 mt-1">by {product.sellerName}</p>
        </div>
      </Link>
      
      <div className="px-4 pb-4">
        {showActions && isOwnProduct ? (
          <div className="flex space-x-2">
            <button
              onClick={onEdit}
              className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-md hover:bg-blue-700 transition-colors flex items-center justify-center space-x-1"
            >
              <Edit className="h-4 w-4" />
              <span>Edit</span>
            </button>
            <button
              onClick={onDelete}
              className="flex-1 bg-red-600 text-white px-3 py-2 rounded-md hover:bg-red-700 transition-colors flex items-center justify-center space-x-1"
            >
              <Trash2 className="h-4 w-4" />
              <span>Delete</span>
            </button>
          </div>
        ) : (
          !isOwnProduct && product.status === 'available' && (
            <button
              onClick={handleAddToCart}
              className="w-full bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart</span>
            </button>
          )
        )}
      </div>
    </div>
  );
};

export default ProductCard;