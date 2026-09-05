import React, { createContext, useContext, useState, useEffect } from 'react';

interface StoreSettings {
  storeName: string;
  storeEmail: string;
  storeLogo: string;
  onlineUsers: number;
  recentSales: number;
  isAutoStats: boolean;
  totalSales: number;
  totalUsers: number;
  satisfaction: number;
  uptime: number;
  whyChooseItems: {
    id: string;
    icon: string;
    title: string;
    description: string;
  }[];
  teamMembers: {
    id: string;
    name: string;
    role: string;
    image: string;
    description: string;
  }[];
  contactMethods: {
    id: string;
    name: string;
    icon: string;
    url: string;
    description: string;
  }[];
  testimonials: {
    id: string;
    name: string;
    avatar: string;
    rating: number;
    comment: string;
    verified: boolean;
  }[];
}

interface StoreContextType {
  settings: StoreSettings;
  updateSettings: (settings: Partial<StoreSettings>) => void;
  incrementSales: () => void;
  updateOnlineUsers: (count: number) => void;
  addWhyChooseItem: (item: Omit<StoreSettings['whyChooseItems'][0], 'id'>) => void;
  updateWhyChooseItem: (id: string, item: Partial<StoreSettings['whyChooseItems'][0]>) => void;
  deleteWhyChooseItem: (id: string) => void;
  addTeamMember: (member: Omit<StoreSettings['teamMembers'][0], 'id'>) => void;
  updateTeamMember: (id: string, member: Partial<StoreSettings['teamMembers'][0]>) => void;
  deleteTeamMember: (id: string) => void;
  addContactMethod: (contact: Omit<StoreSettings['contactMethods'][0], 'id'>) => void;
  updateContactMethod: (id: string, contact: Partial<StoreSettings['contactMethods'][0]>) => void;
  deleteContactMethod: (id: string) => void;
  addTestimonial: (testimonial: Omit<StoreSettings['testimonials'][0], 'id'>) => void;
  updateTestimonial: (id: string, testimonial: Partial<StoreSettings['testimonials'][0]>) => void;
  deleteTestimonial: (id: string) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<StoreSettings>(() => {
    const defaultSettings: StoreSettings = {
      storeName: 'GameStore',
      storeEmail: 'contato@gamestore.com',
      storeLogo: '',
      onlineUsers: 247,
      recentSales: 12,
      isAutoStats: true,
      totalSales: 1247,
      totalUsers: 523,
      satisfaction: 98,
      uptime: 99.9,
      whyChooseItems: [
        {
          id: '1',
          icon: 'Shield',
          title: 'Segurança Garantida',
          description: 'Produtos 100% seguros e indetectáveis com atualizações constantes.'
        },
        {
          id: '2',
          icon: 'Zap',
          title: 'Entrega Instantânea',
          description: 'Receba seus produtos imediatamente após a confirmação do pagamento.'
        },
        {
          id: '3',
          icon: 'Users',
          title: 'Suporte 24/7',
          description: 'Nossa equipe está sempre disponível para ajudar você.'
        },
        {
          id: '4',
          icon: 'Award',
          title: 'Qualidade Premium',
          description: 'Apenas os melhores cheats e ferramentas do mercado.'
        }
      ],
      teamMembers: [
        {
          id: '1',
          name: 'Alex Silva',
          role: 'CEO & Fundador',
          image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg',
          description: 'Gamer desde os 8 anos, Alex fundou a GameStore com a missão de democratizar o acesso a ferramentas premium para gamers.'
        },
        {
          id: '2',
          name: 'Maria Santos',
          role: 'CTO',
          image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg',
          description: 'Especialista em segurança cibernética com mais de 10 anos de experiência em desenvolvimento de software.'
        },
        {
          id: '3',
          name: 'Carlos Lima',
          role: 'Head of Support',
          image: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg',
          description: 'Responsável por manter nosso suporte 24/7 funcionando perfeitamente e garantir a satisfação dos clientes.'
        }
      ],
      contactMethods: [
        {
          id: '1',
          name: 'Discord',
          icon: 'MessageCircle',
          url: 'https://discord.gg/gamestore',
          description: 'Chat em tempo real'
        },
        {
          id: '2',
          name: 'Telegram',
          icon: 'Send',
          url: 'https://t.me/gamestore',
          description: 'Suporte rápido'
        },
        {
          id: '3',
          name: 'Instagram',
          icon: 'Instagram',
          url: 'https://instagram.com/gamestore',
          description: 'Novidades e updates'
        }
      ],
      testimonials: [
        {
          id: '1',
          name: 'ProGamer_2024',
          avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
          rating: 5,
          comment: 'Melhor loja de cheats que já encontrei! Produtos de qualidade e suporte excelente.',
          verified: true
        },
        {
          id: '2',
          name: 'ElitePlayer',
          avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
          rating: 5,
          comment: 'Uso há 6 meses e nunca tive problemas. Atualizações rápidas e cheats sempre funcionando.',
          verified: true
        },
        {
          id: '3',
          name: 'GameMaster99',
          avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg',
          rating: 4,
          comment: 'Produtos top! Preços justos e entrega imediata. Recomendo para todos os gamers.',
          verified: true
        }
      ]
    };

    try {
      const saved = localStorage.getItem('storeSettings');
      if (saved) {
        const parsedSettings = JSON.parse(saved);
        // Merge saved settings with default settings to ensure all properties exist
        return {
          ...defaultSettings,
          ...parsedSettings,
          whyChooseItems: parsedSettings.whyChooseItems || defaultSettings.whyChooseItems,
          teamMembers: parsedSettings.teamMembers || defaultSettings.teamMembers,
          contactMethods: parsedSettings.contactMethods || defaultSettings.contactMethods,
          testimonials: parsedSettings.testimonials || defaultSettings.testimonials
        };
      }
    } catch (error) {
      console.warn('Failed to parse stored settings, using defaults:', error);
    }

    return defaultSettings;
  });

  useEffect(() => {
    localStorage.setItem('storeSettings', JSON.stringify(settings));
  }, [settings]);

  // Auto increment stats if enabled
  useEffect(() => {
    if (!settings.isAutoStats) return;

    const interval = setInterval(() => {
      setSettings(prev => ({
        ...prev,
        onlineUsers: prev.onlineUsers + Math.floor(Math.random() * 3) - 1,
        recentSales: Math.random() > 0.7 ? prev.recentSales + 1 : prev.recentSales
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, [settings.isAutoStats]);

  const updateSettings = (newSettings: Partial<StoreSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const incrementSales = () => {
    setSettings(prev => ({ ...prev, recentSales: prev.recentSales + 1 }));
  };

  const updateOnlineUsers = (count: number) => {
    setSettings(prev => ({ ...prev, onlineUsers: count }));
  };

  const addWhyChooseItem = (item: Omit<StoreSettings['whyChooseItems'][0], 'id'>) => {
    const newItem = { ...item, id: `why-${Date.now()}` };
    setSettings(prev => ({
      ...prev,
      whyChooseItems: [...prev.whyChooseItems, newItem]
    }));
  };

  const updateWhyChooseItem = (id: string, item: Partial<StoreSettings['whyChooseItems'][0]>) => {
    setSettings(prev => ({
      ...prev,
      whyChooseItems: prev.whyChooseItems.map(i => i.id === id ? { ...i, ...item } : i)
    }));
  };

  const deleteWhyChooseItem = (id: string) => {
    setSettings(prev => ({
      ...prev,
      whyChooseItems: prev.whyChooseItems.filter(i => i.id !== id)
    }));
  };

  const addTeamMember = (member: Omit<StoreSettings['teamMembers'][0], 'id'>) => {
    const newMember = { ...member, id: `team-${Date.now()}` };
    setSettings(prev => ({
      ...prev,
      teamMembers: [...prev.teamMembers, newMember]
    }));
  };

  const updateTeamMember = (id: string, member: Partial<StoreSettings['teamMembers'][0]>) => {
    setSettings(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.map(m => m.id === id ? { ...m, ...member } : m)
    }));
  };

  const deleteTeamMember = (id: string) => {
    setSettings(prev => ({
      ...prev,
      teamMembers: prev.teamMembers.filter(m => m.id !== id)
    }));
  };

  const addContactMethod = (contact: Omit<StoreSettings['contactMethods'][0], 'id'>) => {
    const newContact = { ...contact, id: `contact-${Date.now()}` };
    setSettings(prev => ({
      ...prev,
      contactMethods: [...prev.contactMethods, newContact]
    }));
  };

  const updateContactMethod = (id: string, contact: Partial<StoreSettings['contactMethods'][0]>) => {
    setSettings(prev => ({
      ...prev,
      contactMethods: prev.contactMethods.map(c => c.id === id ? { ...c, ...contact } : c)
    }));
  };

  const deleteContactMethod = (id: string) => {
    setSettings(prev => ({
      ...prev,
      contactMethods: prev.contactMethods.filter(c => c.id !== id)
    }));
  };

  const addTestimonial = (testimonial: Omit<StoreSettings['testimonials'][0], 'id'>) => {
    const newTestimonial = { ...testimonial, id: `testimonial-${Date.now()}` };
    setSettings(prev => ({
      ...prev,
      testimonials: [...prev.testimonials, newTestimonial]
    }));
  };

  const updateTestimonial = (id: string, testimonial: Partial<StoreSettings['testimonials'][0]>) => {
    setSettings(prev => ({
      ...prev,
      testimonials: prev.testimonials.map(t => t.id === id ? { ...t, ...testimonial } : t)
    }));
  };

  const deleteTestimonial = (id: string) => {
    setSettings(prev => ({
      ...prev,
      testimonials: prev.testimonials.filter(t => t.id !== id)
    }));
  };

  return (
    <StoreContext.Provider value={{ 
      settings, 
      updateSettings, 
      incrementSales, 
      updateOnlineUsers,
      addWhyChooseItem,
      updateWhyChooseItem,
      deleteWhyChooseItem,
      addTeamMember,
      updateTeamMember,
      deleteTeamMember,
      addContactMethod,
      updateContactMethod,
      deleteContactMethod,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial
    }}>
      {children}
    </StoreContext.Provider>
  );
};