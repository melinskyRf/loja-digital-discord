import React, { createContext, useContext, useState, useEffect } from 'react';

interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  date: string;
  approved: boolean;
}

interface ReviewContextType {
  reviews: Review[];
  addReview: (review: Omit<Review, 'id' | 'date' | 'approved'>) => void;
  getProductReviews: (productId: string) => Review[];
  approveReview: (id: string) => void;
  deleteReview: (id: string) => void;
}

const ReviewContext = createContext<ReviewContextType | undefined>(undefined);

export const useReviews = () => {
  const context = useContext(ReviewContext);
  if (!context) {
    throw new Error('useReviews must be used within a ReviewProvider');
  }
  return context;
};

const defaultReviews: Review[] = [
  {
    id: '1',
    productId: '1',
    userId: 'user-1',
    userName: 'GameMaster2024',
    userAvatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    rating: 5,
    comment: 'Incrível! Funcionou perfeitamente em todos os jogos que testei. Suporte muito rápido também.',
    date: '2024-01-15',
    approved: true
  },
  {
    id: '2',
    productId: '1',
    userId: 'user-2',
    userName: 'ProPlayer99',
    rating: 4,
    comment: 'Muito bom, mas demorou um pouco para configurar. No geral, recomendo!',
    date: '2024-01-12',
    approved: true
  },
  {
    id: '3',
    productId: '2',
    userId: 'user-3',
    userName: 'SniperElite',
    rating: 5,
    comment: 'O melhor ESP que já usei. Interface muito limpa e fácil de usar.',
    date: '2024-01-10',
    approved: true
  }
];

export const ReviewProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [reviews, setReviews] = useState<Review[]>([]);

  useEffect(() => {
    const savedReviews = localStorage.getItem('reviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    } else {
      setReviews(defaultReviews);
      localStorage.setItem('reviews', JSON.stringify(defaultReviews));
    }
  }, []);

  const addReview = (review: Omit<Review, 'id' | 'date' | 'approved'>) => {
    const newReview: Review = {
      ...review,
      id: `review-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      approved: true // Auto-approve for now, admin can manage later
    };
    
    const updatedReviews = [...reviews, newReview];
    setReviews(updatedReviews);
    localStorage.setItem('reviews', JSON.stringify(updatedReviews));
  };

  const getProductReviews = (productId: string) => {
    return reviews.filter(review => review.productId === productId && review.approved);
  };

  const approveReview = (id: string) => {
    const updatedReviews = reviews.map(review => 
      review.id === id ? { ...review, approved: true } : review
    );
    setReviews(updatedReviews);
    localStorage.setItem('reviews', JSON.stringify(updatedReviews));
  };

  const deleteReview = (id: string) => {
    const updatedReviews = reviews.filter(review => review.id !== id);
    setReviews(updatedReviews);
    localStorage.setItem('reviews', JSON.stringify(updatedReviews));
  };

  return (
    <ReviewContext.Provider value={{ 
      reviews, 
      addReview, 
      getProductReviews, 
      approveReview, 
      deleteReview 
    }}>
      {children}
    </ReviewContext.Provider>
  );
};