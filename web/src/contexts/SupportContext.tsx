import React, { createContext, useContext, useState, useEffect } from 'react';

interface SupportTicket {
  id: string;
  userId: string;
  userName: string;
  subject: string;
  message: string;
  status: 'open' | 'in-progress' | 'closed';
  priority: 'low' | 'medium' | 'high';
  date: string;
  responses: {
    id: string;
    message: string;
    isAdmin: boolean;
    date: string;
  }[];
}

interface SupportContextType {
  tickets: SupportTicket[];
  createTicket: (ticket: Omit<SupportTicket, 'id' | 'date' | 'responses'>) => void;
  getUserTickets: (userId: string) => SupportTicket[];
  updateTicketStatus: (id: string, status: SupportTicket['status']) => void;
  addResponse: (ticketId: string, message: string, isAdmin: boolean) => void;
}

const SupportContext = createContext<SupportContextType | undefined>(undefined);

export const useSupport = () => {
  const context = useContext(SupportContext);
  if (!context) {
    throw new Error('useSupport must be used within a SupportProvider');
  }
  return context;
};

export const SupportProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tickets, setTickets] = useState<SupportTicket[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('supportTickets');
    if (saved) {
      setTickets(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('supportTickets', JSON.stringify(tickets));
  }, [tickets]);

  const createTicket = (ticket: Omit<SupportTicket, 'id' | 'date' | 'responses'>) => {
    const newTicket: SupportTicket = {
      ...ticket,
      id: `ticket-${Date.now()}`,
      date: new Date().toISOString(),
      responses: []
    };
    
    setTickets(prev => [...prev, newTicket]);
  };

  const getUserTickets = (userId: string) => {
    return tickets.filter(ticket => ticket.userId === userId);
  };

  const updateTicketStatus = (id: string, status: SupportTicket['status']) => {
    setTickets(prev => prev.map(ticket => 
      ticket.id === id ? { ...ticket, status } : ticket
    ));
  };

  const addResponse = (ticketId: string, message: string, isAdmin: boolean) => {
    setTickets(prev => prev.map(ticket => 
      ticket.id === ticketId 
        ? {
            ...ticket,
            responses: [...ticket.responses, {
              id: `response-${Date.now()}`,
              message,
              isAdmin,
              date: new Date().toISOString()
            }]
          }
        : ticket
    ));
  };

  return (
    <SupportContext.Provider value={{ 
      tickets, 
      createTicket, 
      getUserTickets, 
      updateTicketStatus, 
      addResponse 
    }}>
      {children}
    </SupportContext.Provider>
  );
};