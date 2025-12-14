import { Product } from '../types';
import { ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import PurchaseModal from './PurchaseModal';

interface ProductCardProps {
  product: Product;
  onPurchaseComplete: (product: Product) => void;
}

export default function ProductCard({ product, onPurchaseComplete }: ProductCardProps) {
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);

  return (
    <>
      <div 
        onClick={() => setShowPurchaseModal(true)}
        className="bg-white rounded-lg shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition-shadow"
      >
        <div className="aspect-square bg-gray-200 overflow-hidden">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-gray-800 mb-1">{product.name}</h3>
          <p className="text-sm text-gray-600 mb-2">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-blue-600">
              {product.price.toLocaleString()}원
            </span>
            <button className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm">
              <ShoppingBag size={16} />
              구매하기
            </button>
          </div>
        </div>
      </div>
      
      {showPurchaseModal && (
        <PurchaseModal 
          product={product} 
          onClose={() => setShowPurchaseModal(false)}
          onPurchaseComplete={onPurchaseComplete}
        />
      )}
    </>
  );
}

