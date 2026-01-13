export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: string;
  images: string[];
  features: string[];
  rating?: number;
  reviews?: number;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Fone de Ouvido Premium Wireless',
    description: 'Fones de ouvido sem fio com cancelamento de ruído ativo, design ergonômico e até 30 horas de bateria. Perfeito para trabalho, estudo e entretenimento.',
    price: 599.90,
    stock: 45,
    category: 'Eletrônicos',
    images: ['/products/headphone-1.jpg'],
    features: [
      'Cancelamento de ruído ativo',
      'Bateria de 30 horas',
      'Bluetooth 5.2',
      'Controles touch',
      'Microfone embutido'
    ],
    rating: 4.8,
    reviews: 127
  },
  {
    id: '2',
    name: 'Smartwatch Fitness Pro',
    description: 'Relógio inteligente com monitoramento completo de saúde, GPS integrado e resistência à água. Acompanhe seus treinos e saúde 24/7.',
    price: 899.90,
    stock: 32,
    category: 'Eletrônicos',
    images: ['/products/smartwatch-1.jpg'],
    features: [
      'Monitor cardíaco 24/7',
      'GPS integrado',
      'À prova d\'água (5ATM)',
      'Bateria de 7 dias',
      '50+ modos esportivos'
    ],
    rating: 4.6,
    reviews: 89
  },
  {
    id: '3',
    name: 'Mochila Tech Urbana',
    description: 'Mochila moderna com compartimento para notebook até 15.6", porta USB e design anti-furto. Ideal para trabalho e viagens.',
    price: 249.90,
    stock: 78,
    category: 'Acessórios',
    images: ['/products/backpack-1.jpg'],
    features: [
      'Compartimento notebook 15.6"',
      'Porta USB externa',
      'Material impermeável',
      'Design anti-furto',
      'Alças ergonômicas'
    ],
    rating: 4.7,
    reviews: 203
  },
  {
    id: '4',
    name: 'Garrafa Térmica Inteligente',
    description: 'Garrafa térmica de aço inoxidável com display LED de temperatura. Mantém bebidas geladas por 24h ou quentes por 12h.',
    price: 179.90,
    stock: 156,
    category: 'Casa & Lifestyle',
    images: ['/products/bottle-1.jpg'],
    features: [
      'Display LED de temperatura',
      'Aço inoxidável premium',
      'Isolamento a vácuo',
      'Capacidade 500ml',
      'Livre de BPA'
    ],
    rating: 4.9,
    reviews: 312
  },
  {
    id: '5',
    name: 'Mouse Gamer RGB Pro',
    description: 'Mouse gamer de alta precisão com sensor óptico de 16000 DPI, iluminação RGB customizável e 8 botões programáveis.',
    price: 329.90,
    stock: 0,
    category: 'Eletrônicos',
    images: ['/products/mouse-1.jpg'],
    features: [
      'Sensor 16000 DPI',
      '8 botões programáveis',
      'RGB customizável',
      'Design ergonômico',
      'Cabo trançado'
    ],
    rating: 4.5,
    reviews: 145
  },
  {
    id: '6',
    name: 'Luminária LED Inteligente',
    description: 'Luminária de mesa com controle WiFi, 16 milhões de cores e compatibilidade com assistentes de voz. Crie o ambiente perfeito.',
    price: 199.90,
    stock: 64,
    category: 'Casa & Lifestyle',
    images: ['/products/lamp-1.jpg'],
    features: [
      '16 milhões de cores',
      'Controle por aplicativo',
      'Assistentes de voz',
      'Temporizador',
      'Modos pré-definidos'
    ],
    rating: 4.4,
    reviews: 76
  },
  {
    id: '7',
    name: 'Teclado Mecânico RGB',
    description: 'Teclado mecânico com switches premium, iluminação RGB por tecla e construção em alumínio. Para gamers e profissionais exigentes.',
    price: 749.90,
    stock: 23,
    category: 'Eletrônicos',
    images: ['/products/keyboard-1.jpg'],
    features: [
      'Switches mecânicos premium',
      'RGB por tecla',
      'Estrutura de alumínio',
      'Anti-ghosting completo',
      'Cabo removível USB-C'
    ],
    rating: 4.8,
    reviews: 167
  },
  {
    id: '8',
    name: 'Óculos de Sol Polarizado',
    description: 'Óculos de sol com lentes polarizadas UV400, armação leve em acetato e design atemporal. Proteção e estilo.',
    price: 289.90,
    stock: 91,
    category: 'Acessórios',
    images: ['/products/sunglasses-1.jpg'],
    features: [
      'Lentes polarizadas UV400',
      'Armação em acetato',
      'Dobradiças de metal',
      'Estojo incluído',
      'Garantia de 2 anos'
    ],
    rating: 4.6,
    reviews: 134
  }
];

// Helper functions
export const getAllProducts = (): Product[] => {
  return products;
};

export const getProductById = (id: string): Product | undefined => {
  return products.find(product => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter(product => product.category === category);
};

export const getFeaturedProducts = (limit: number = 4): Product[] => {
  return products
    .filter(p => p.stock > 0)
    .sort((a, b) => (b.rating || 0) - (a.rating || 0))
    .slice(0, limit);
};

export const getCategories = (): string[] => {
  return [...new Set(products.map(p => p.category))];
};

export const searchProducts = (query: string): Product[] => {
  const lowerQuery = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(lowerQuery) ||
    product.description.toLowerCase().includes(lowerQuery) ||
    product.category.toLowerCase().includes(lowerQuery)
  );
};
