import { Product } from '../types';
import { X } from 'lucide-react';
import { useState } from 'react';

interface PurchaseModalProps {
  product: Product;
  onClose: () => void;
  onPurchaseComplete: (product: Product) => void;
}

export default function PurchaseModal({ product, onClose, onPurchaseComplete }: PurchaseModalProps) {
  const [purchased, setPurchased] = useState(false);

  const handlePurchase = () => {
    // 실제 구매 로직은 여기에 구현
    setPurchased(true);
    // 채팅에 구매 완료 메시지 추가
    onPurchaseComplete(product);
    setTimeout(() => {
      onClose();
      setPurchased(false);
    }, 2000);
  };

  if (purchased) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl p-8 max-w-md mx-4 text-center">
          <div className="text-6xl mb-4">🎉</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">구매 완료!</h2>
          <p className="text-gray-600">주문이 성공적으로 완료되었습니다.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b flex items-center justify-between p-4">
          <h2 className="text-xl font-bold text-gray-800">구매하기</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>
        
        <div className="p-6">
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <div className="md:w-1/2">
              <img 
                src={product.image} 
                alt={product.name}
                className="w-full rounded-lg"
              />
            </div>
            <div className="md:w-1/2">
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h3>
              <p className="text-gray-600 mb-4">{product.description}</p>
              <div className="text-3xl font-bold text-blue-600 mb-6">
                {product.price.toLocaleString()}원
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    사이즈
                  </label>
                  <select className="w-full border border-gray-300 rounded-lg px-4 py-2">
                    <option>S</option>
                    <option>M</option>
                    <option>L</option>
                    <option>XL</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    수량
                  </label>
                  <input 
                    type="number" 
                    min="1" 
                    defaultValue="1"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2"
                  />
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t pt-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-lg font-semibold">총 결제금액</span>
              <span className="text-2xl font-bold text-blue-600">
                {product.price.toLocaleString()}원
              </span>
            </div>
            <button
              onClick={handlePurchase}
              className="w-full bg-blue-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-blue-600 transition-colors"
            >
              구매하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

