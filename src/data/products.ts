import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: '세련된 블라우스',
    price: 89000,
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400&h=400&fit=crop',
    description: '데이트에 완벽한 세련된 블라우스',
    url: 'https://example.com/product/1'
  },
  {
    id: '2',
    name: '우아한 원피스',
    price: 129000,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&h=400&fit=crop',
    description: '소개팅에 어울리는 우아한 원피스',
    url: 'https://example.com/product/2'
  },
  {
    id: '3',
    name: '트렌디한 니트',
    price: 99000,
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=400&fit=crop',
    description: '편안하면서도 스타일리시한 니트',
    url: 'https://example.com/product/3'
  },
  {
    id: '4',
    name: '클래식한 셔츠',
    price: 79000,
    image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=400&fit=crop',
    description: '깔끔하고 클래식한 셔츠',
    url: 'https://example.com/product/4'
  },
  {
    id: '5',
    name: '세미포멀 재킷',
    price: 159000,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop',
    description: '포멀한 자리에 완벽한 재킷',
    url: 'https://example.com/product/5'
  },
  {
    id: '6',
    name: '스타일리시한 스커트',
    price: 109000,
    image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=400&h=400&fit=crop',
    description: '데이트룩에 완벽한 스커트',
    url: 'https://example.com/product/6'
  }
];

export function getRecommendedProducts(keyword: string): Product[] {
  const lowerKeyword = keyword.toLowerCase();
  
  // 키워드 기반 추천 로직
  if (lowerKeyword.includes('소개팅') || lowerKeyword.includes('데이트') || lowerKeyword.includes('옷')) {
    // 소개팅/데이트 관련 키워드면 여러 옷 추천
    return products.slice(0, 4);
  }
  
  if (lowerKeyword.includes('블라우스') || lowerKeyword.includes('셔츠')) {
    return products.filter(p => p.name.includes('블라우스') || p.name.includes('셔츠'));
  }
  
  if (lowerKeyword.includes('원피스')) {
    return products.filter(p => p.name.includes('원피스'));
  }
  
  if (lowerKeyword.includes('니트')) {
    return products.filter(p => p.name.includes('니트'));
  }
  
  // 기본적으로 3개 추천
  return products.slice(0, 3);
}

