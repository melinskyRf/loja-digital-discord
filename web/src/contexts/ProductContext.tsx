import React, { createContext, useContext, useState, useEffect } from 'react';

interface ProductPlan {
  duration: string;
  price: number;
}

interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  plans: ProductPlan[];
  category: string;
  game?: string;
  featured: boolean;
  rating: number;
  reviewCount: number;
  features: string[];
  requirements: string[];
}

interface ProductContextType {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  getProduct: (id: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Elite FPS Aimbot',
    description: 'O melhor aimbot para jogos FPS. Precisão perfeita, detecção impossível e suporte 24/7.',
    images: [
      'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/194511/pexels-photo-194511.jpeg'
    ],
    plans: [
      { duration: '1 dia', price: 9.99 },
      { duration: '7 dias', price: 29.99 },
      { duration: '30 dias', price: 89.99 }
    ],
    category: 'FPS',
    game: 'DayZ',
    featured: true,
    rating: 4.8,
    reviewCount: 247,
    features: [
      'Aimbot inteligente com suavização',
      'Múltiplos jogos suportados',
      'Interface customizável',
      'Atualizações automáticas',
      'Suporte 24/7'
    ],
    requirements: [
      'Windows 10/11',
      '4GB RAM mínimo',
      'Placa de vídeo dedicada',
      'Conexão com internet'
    ]
  },
  {
    id: '2',
    name: 'ESP Wallhack Pro',
    description: 'Veja através das paredes com nosso ESP premium. Interface customizável e múltiplos games.',
    images: [
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg',
      'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg'
    ],
    plans: [
      { duration: '1 dia', price: 7.99 },
      { duration: '7 dias', price: 24.99 },
      { duration: '30 dias', price: 69.99 }
    ],
    category: 'ESP',
    game: 'DayZ',
    featured: true,
    rating: 4.6,
    reviewCount: 189,
    features: [
      'ESP através de paredes',
      'Informações de jogadores',
      'Distância e vida',
      'Cores customizáveis',
      'Filtros avançados'
    ],
    requirements: [
      'Windows 10/11',
      '2GB RAM mínimo',
      'DirectX 11',
      'Conexão com internet'
    ]
  },
  {
    id: '3',
    name: 'Triggerbot Supreme',
    description: 'Disparo automático instantâneo. Configurações avançadas para máxima eficiência.',
    images: [
      'https://images.pexels.com/photos/194511/pexels-photo-194511.jpeg',
      'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg'
    ],
    plans: [
      { duration: '1 dia', price: 5.99 },
      { duration: '7 dias', price: 19.99 },
      { duration: '30 dias', price: 54.99 }
    ],
    category: 'Trigger',
    game: 'Counter-Strike 2',
    featured: false,
    rating: 4.7,
    reviewCount: 156,
    features: [
      'Disparo automático',
      'Delay configurável',
      'Múltiplas armas',
      'Hotkeys personalizadas'
    ],
    requirements: [
      'Windows 10/11',
      '1GB RAM mínimo',
      'Conexão com internet'
    ]
  },
  {
    id: '4',
    name: 'Multi-Game Cheat Pack',
    description: 'Pacote completo com cheats para os principais jogos do mercado. Atualizações constantes.',
    images: [
      'https://images.pexels.com/photos/777001/pexels-photo-777001.jpeg',
      'https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg',
      'https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg',
      'https://images.pexels.com/photos/194511/pexels-photo-194511.jpeg'
    ],
    plans: [
      { duration: '7 dias', price: 49.99 },
      { duration: '30 dias', price: 149.99 },
      { duration: '90 dias', price: 399.99 }
    ],
    category: 'Pack',
    game: 'Valorant',
    featured: true,
    rating: 4.9,
    reviewCount: 342,
    features: [
      'Cheats para 10+ jogos',
      'Aimbot + ESP + Trigger',
      'Atualizações semanais',
      'Suporte prioritário',
      'Interface unificada'
    ],
    requirements: [
      'Windows 10/11',
      '8GB RAM mínimo',
      'Placa de vídeo dedicada',
      'SSD recomendado',
      'Conexão estável'
    ]
  }
];

export const ProductProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('products');
    if (savedProducts) {
      const parsedProducts = JSON.parse(savedProducts);
      // Sanitize products to ensure images is always a valid array
      const sanitizedProducts = parsedProducts.map((product: Product) => ({
        ...product,
        images: Array.isArray(product.images) && product.images.length > 0 
          ? product.images 
          : ['https://via.placeholder.com/600x400?text=No+Image']
      }));
      setProducts(sanitizedProducts);
    } else {
      setProducts(defaultProducts);
      localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
  }, []);

  const addProduct = (product: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...product,
      id: `product-${Date.now()}`
    };
    
    const updatedProducts = [...products, newProduct];
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const updateProduct = (id: string, updatedProduct: Partial<Product>) => {
    const updatedProducts = products.map(product => 
      product.id === id ? { ...product, ...updatedProduct } : product
    );
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const deleteProduct = (id: string) => {
    const updatedProducts = products.filter(product => product.id !== id);
    setProducts(updatedProducts);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const getProduct = (id: string) => {
    return products.find(product => product.id === id);
  };

  return (
    <ProductContext.Provider value={{ 
      products, 
      addProduct, 
      updateProduct, 
      deleteProduct, 
      getProduct 
    }}>
      {children}
    </ProductContext.Provider>
  );
};