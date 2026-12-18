import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSupport } from '../contexts/SupportContext';
import { useTranslation } from '../contexts/TranslationContext';
import { HelpCircle, Plus, MessageCircle, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const Support = () => {
  const { user } = useAuth();
  const { tickets, createTicket, getUserTickets } = useSupport();
  const { t } = useTranslation();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    priority: 'medium' as 'low' | 'medium' | 'high'
  });

  const userTickets = user ? getUserTickets(user.id) : [];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast.error('Você precisa estar logado para criar um ticket!');
      return;
    }

    createTicket({
      userId: user.id,
      userName: user.name,
      subject: formData.subject,
      message: formData.message,
      priority: formData.priority,
      status: 'open'
    });

    toast.success('Ticket criado com sucesso!');
    setFormData({ subject: '', message: '', priority: 'medium' });
    setShowCreateForm(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'open':
        return <AlertCircle className="w-4 h-4 text-warning" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-primary" />;
      case 'closed':
        return <CheckCircle className="w-4 h-4 text-success" />;
      default:
        return <HelpCircle className="w-4 h-4 text-text-secondary" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-text-secondary';
    }
  };

  const faqItems = [
    {
      question: 'Como faço para baixar meu produto após a compra?',
      answer: 'Após a confirmação do pagamento, você receberá um email com o link de download e as instruções de instalação.'
    },
    {
      question: 'Os produtos são seguros de usar?',
      answer: 'Sim, todos nossos produtos passam por rigorosos testes de segurança e são atualizados constantemente para garantir máxima proteção.'
    },
    {
      question: 'Posso usar o produto em múltiplos computadores?',
      answer: 'Isso depende do plano escolhido. Verifique os detalhes do produto para saber quantas ativações estão incluídas.'
    },
    {
      question: 'Como funciona o suporte técnico?',
      answer: 'Oferecemos suporte 24/7 através de tickets. Nossa equipe responde em até 2 horas durante horário comercial.'
    }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold mb-4">{t('support.title')}</h1>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {t('support.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Support Actions */}
          <div className="lg:col-span-1 space-y-6">
            {user && (
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Ações Rápidas</h3>
                <div className="space-y-3">
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>{t('support.createTicket')}</span>
                  </button>
                  
                  <div className="text-center text-sm text-text-secondary">
                    <p>Tempo médio de resposta: <strong>2 horas</strong></p>
                  </div>
                </div>
              </div>
            )}

            {/* Contact Info */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Outros Canais</h3>
              <div className="space-y-3">
                <a
                  href="https://discord.gg/gamestore"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-surface-hover transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-primary" />
                  <div>
                    <div className="font-medium">Discord</div>
                    <div className="text-sm text-text-secondary">Chat em tempo real</div>
                  </div>
                </a>
                
                <a
                  href="mailto:suporte@gamestore.com"
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-surface-hover transition-colors"
                >
                  <div className="w-5 h-5 bg-primary rounded flex items-center justify-center">
                    <span className="text-white text-xs">@</span>
                  </div>
                  <div>
                    <div className="font-medium">Email</div>
                    <div className="text-sm text-text-secondary">suporte@gamestore.com</div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Create Ticket Form */}
            {showCreateForm && user && (
              <div className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">{t('support.createTicket')}</h3>
                  <button
                    onClick={() => setShowCreateForm(false)}
                    className="text-text-secondary hover:text-text"
                  >
                    ✕
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Assunto</label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="input-field"
                      placeholder="Descreva brevemente o problema"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Prioridade</label>
                    <select
                      value={formData.priority}
                      onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                      className="input-field"
                    >
                      <option value="low">Baixa</option>
                      <option value="medium">Média</option>
                      <option value="high">Alta</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Mensagem</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="input-field resize-none"
                      placeholder="Descreva detalhadamente o problema ou dúvida"
                    />
                  </div>

                  <div className="flex space-x-3">
                    <button type="submit" className="btn-primary">
                      Criar Ticket
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCreateForm(false)}
                      className="btn-secondary"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* User Tickets */}
            {user && (
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">{t('support.myTickets')}</h3>
                
                {userTickets.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                    <p className="text-text-secondary">Você ainda não criou nenhum ticket</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {userTickets.map((ticket) => (
                      <div key={ticket.id} className="border border-border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold">{ticket.subject}</h4>
                            <p className="text-sm text-text-secondary">
                              {new Date(ticket.date).toLocaleDateString('pt-BR')}
                            </p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span className={`text-xs px-2 py-1 rounded-full ${getPriorityColor(ticket.priority)}`}>
                              {ticket.priority.toUpperCase()}
                            </span>
                            <div className="flex items-center space-x-1">
                              {getStatusIcon(ticket.status)}
                              <span className="text-sm capitalize">{ticket.status}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-text-secondary text-sm">{ticket.message}</p>
                        {ticket.responses.length > 0 && (
                          <div className="mt-3 text-sm text-success">
                            {ticket.responses.length} resposta(s)
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* FAQ */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">{t('support.faq')}</h3>
              
              <div className="space-y-4">
                {faqItems.map((item, index) => (
                  <details key={index} className="group">
                    <summary className="flex items-center justify-between cursor-pointer p-3 rounded-lg hover:bg-surface-hover transition-colors">
                      <span className="font-medium">{item.question}</span>
                      <span className="text-primary group-open:rotate-180 transition-transform">▼</span>
                    </summary>
                    <div className="mt-2 p-3 text-text-secondary">
                      {item.answer}
                    </div>
                  </details>
                ))}
              </div>
            </div>

            {/* Login Prompt */}
            {!user && (
              <div className="card text-center">
                <HelpCircle className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Precisa de Ajuda?</h3>
                <p className="text-text-secondary mb-4">
                  Faça login para criar tickets de suporte e acompanhar suas solicitações.
                </p>
                <div className="flex justify-center space-x-3">
                  <a href="/login" className="btn-primary">
                    Fazer Login
                  </a>
                  <a href="/register" className="btn-secondary">
                    Criar Conta
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;