import React, { createContext, useContext, useState, useEffect } from 'react';

interface Purchase {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  plan: string;
  price: number;
  date: string;
  status: 'completed' | 'pending' | 'cancelled';
  paymentMethod: string;
}

interface PurchaseContextType {
  purchases: Purchase[];
  addPurchase: (purchase: Omit<Purchase, 'id' | 'date'>) => void;
  getUserPurchases: (userId: string) => Purchase[];
  getTotalSales: () => number;
  getRecentActivity: () => any[];
}

const PurchaseContext = createContext<PurchaseContextType | undefined>(undefined);

export const usePurchases = () => {
  const context = useContext(PurchaseContext);
  if (!context) {
    throw new Error('usePurchases must be used within a PurchaseProvider');
  }
  return context;
};

const defaultPurchases: Purchase[] = [
  {
    id: '1',
    userId: 'user-1',
    productId: '1',
    productName: 'Elite FPS Aimbot',
    plan: '7 dias',
    price: 29.99,
    date: '2024-01-15',
    status: 'completed',
    paymentMethod: 'PIX'
  },
  {
    id: '2',
    userId: 'user-2',
    productId: '2',
    productName: 'ESP Wallhack Pro',
    plan: '30 dias',
    price: 69.99,
    date: '2024-01-14',
    status: 'completed',
    paymentMethod: 'Cartão de Crédito'
  }
];

export const PurchaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('purchases');
    if (saved) {
      setPurchases(JSON.parse(saved));
    } else {
      setPurchases(defaultPurchases);
      localStorage.setItem('purchases', JSON.stringify(defaultPurchases));
    }
  }, []);

  const addPurchase = (purchase: Omit<Purchase, 'id' | 'date'>) => {
    const newPurchase: Purchase = {
      ...purchase,
      id: `purchase-${Date.now()}`,
      date: new Date().toISOString().split('T')[0]
    };
    
    const updated = [...purchases, newPurchase];
    setPurchases(updated);
    localStorage.setItem('purchases', JSON.stringify(updated));
  };

  const getUserPurchases = (userId: string) => {
    return purchases.filter(purchase => purchase.userId === userId);
  };

  const getTotalSales = () => {
    return purchases.filter(p => p.status === 'completed').length;
  };

  const getRecentActivity = () => {
    return purchases
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 10)
      .map(purchase => ({
        type: 'sale',
        message: `Produto "${purchase.productName}" foi comprado`,
        time: purchase.date
      }));
  };

  return (
    <PurchaseContext.Provider value={{ 
      purchases, 
      addPurchase, 
      getUserPurchases, 
      getTotalSales,
      getRecentActivity
    }}>
      {children}
    </PurchaseContext.Provider>
  );
};