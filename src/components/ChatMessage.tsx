import { Message, Product } from '../types';
import ProductCard from './ProductCard';

interface ChatMessageProps {
  message: Message;
  onPurchaseComplete: (product: Product) => void;
}

export default function ChatMessage({ message, onPurchaseComplete }: ChatMessageProps) {
  const isUser = message.sender === 'user';
  
  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`max-w-[80%] ${isUser ? 'order-2' : 'order-1'}`}>
        <div className={`rounded-2xl px-4 py-3 ${
          isUser 
            ? 'bg-blue-500 text-white' 
            : 'bg-gray-100 text-gray-800'
        }`}>
          <p className="text-sm whitespace-pre-wrap">{message.text}</p>
        </div>
        {message.products && message.products.length > 0 && (
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {message.products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onPurchaseComplete={onPurchaseComplete}
              />
            ))}
          </div>
        )}
        <span className="text-xs text-gray-500 mt-1 block">
          {message.timestamp.toLocaleTimeString('ko-KR', { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </span>
      </div>
    </div>
  );
}

