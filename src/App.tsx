import { useState, useRef, useEffect } from 'react';
import { Message, Product } from './types';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { getRecommendedProducts } from './data/products';
import { Sparkles } from 'lucide-react';

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: '안녕하세요! 쇼핑 도우미입니다. 무엇을 도와드릴까요? 😊',
      sender: 'assistant',
      timestamp: new Date(),
    }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (text: string) => {
    // 사용자 메시지 추가
    const userMessage: Message = {
      id: Date.now().toString(),
      text,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // AI 응답 시뮬레이션 (약간의 딜레이)
    setTimeout(() => {
      const recommendedProducts = getRecommendedProducts(text);
      
      let responseText = '';
      if (recommendedProducts.length > 0) {
        responseText = '좋은 선택이에요! 이런 옷들은 어떠세요? 추천해드릴게요! 👗✨';
      } else {
        responseText = '더 구체적으로 말씀해주시면 더 정확한 추천을 드릴 수 있어요!';
      }

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: responseText,
        sender: 'assistant',
        timestamp: new Date(),
        products: recommendedProducts,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    }, 800);
  };

  const handlePurchaseComplete = (product: Product) => {
    // 구매 완료 메시지 추가
    const purchaseMessage: Message = {
      id: Date.now().toString(),
      text: `🎉 "${product.name}" 구매가 완료되었습니다!\n주문이 성공적으로 처리되었어요. 곧 배송 준비를 시작할게요!`,
      sender: 'assistant',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, purchaseMessage]);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* 헤더 */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 p-2 rounded-lg">
              <Sparkles className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">쇼핑 채팅 에이전트</h1>
              <p className="text-sm text-gray-500">당신의 스타일링 파트너</p>
            </div>
          </div>
        </div>
      </header>

      {/* 채팅 영역 */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-6">
          {messages.map((message) => (
            <ChatMessage 
              key={message.id} 
              message={message} 
              onPurchaseComplete={handlePurchaseComplete}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* 입력 영역 */}
      <ChatInput onSendMessage={handleSendMessage} />
    </div>
  );
}

export default App;

