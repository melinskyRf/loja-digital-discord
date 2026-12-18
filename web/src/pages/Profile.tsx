import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { usePurchases } from '../contexts/PurchaseContext';
import { useReviews } from '../contexts/ReviewContext';
import { useTranslation } from '../contexts/TranslationContext';
import { User, Mail, Camera, Save, Key, ShoppingBag, Star, MessageSquare } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { getUserPurchases } = usePurchases();
  const { reviews } = useReviews();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    avatar: user?.avatar || ''
  });
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  const userPurchases = user ? getUserPurchases(user.id) : [];
  const userReviews = user ? reviews.filter(review => review.userId === user.id) : [];

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Acesso Negado</h2>
          <p className="text-text-secondary mb-4">Você precisa estar logado para acessar esta página.</p>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
    toast.success('Perfil atualizado com sucesso!');
  };

  const handlePasswordChange = () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('As senhas não coincidem!');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('A nova senha deve ter pelo menos 6 caracteres!');
      return;
    }

    // In a real app, you'd verify the current password
    // For demo purposes, we'll just update it
    toast.success('Senha alterada com sucesso!');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setShowPasswordForm(false);
  };

  const tabs = [
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'purchases', label: t('history.title'), icon: ShoppingBag },
    { id: 'reviews', label: t('reviews.title'), icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold">{t('header.profile')}</h1>
          <p className="text-text-secondary mt-2">Gerencie suas informações pessoais</p>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-surface p-1 rounded-lg">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors flex-1 justify-center ${
                activeTab === tab.id
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Profile Info */}
          <div className="lg:col-span-2">
            <div className="card">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Informações Pessoais</h2>
                <button
                  onClick={() => setIsEditing(!isEditing)}
                  className="btn-secondary text-sm px-4 py-2"
                >
                  {isEditing ? 'Cancelar' : 'Editar'}
                </button>
              </div>

              {/* Avatar */}
              <div className="flex items-center space-x-6 mb-6">
                <div className="relative">
                  {formData.avatar ? (
                    <img
                      src={formData.avatar}
                      alt="Avatar"
                      className="w-20 h-20 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                      <User className="w-10 h-10 text-white" />
                    </div>
                  )}
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 bg-primary text-white p-2 rounded-full hover:bg-primary/90 transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{user.name}</h3>
                  <p className="text-text-secondary">{user.email}</p>
                  <p className="text-sm text-text-secondary mt-1">
                    Membro desde {new Date(user.createdAt).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Nome</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    disabled={!isEditing}
                    className="input-field disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={!isEditing}
                    className="input-field disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">URL do Avatar</label>
                  <input
                    type="url"
                    value={formData.avatar}
                    onChange={(e) => setFormData({ ...formData, avatar: e.target.value })}
                    disabled={!isEditing}
                    className="input-field disabled:opacity-50"
                    placeholder="https://exemplo.com/avatar.jpg"
                  />
                </div>

                {isEditing && (
                  <button
                    onClick={handleSave}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <Save className="w-4 h-4" />
                    <span>Salvar Alterações</span>
                  </button>
                )}
              </div>
            </div>

            {/* Password Section */}
            <div className="card mt-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">Segurança</h2>
                <button
                  onClick={() => setShowPasswordForm(!showPasswordForm)}
                  className="btn-neon text-sm px-4 py-2 flex items-center space-x-2"
                >
                  <Key className="w-4 h-4" />
                  <span>Alterar Senha</span>
                </button>
              </div>

              {showPasswordForm && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Senha Atual</label>
                    <input
                      type="password"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="input-field"
                      placeholder="Digite sua senha atual"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Nova Senha</label>
                    <input
                      type="password"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      className="input-field"
                      placeholder="Digite sua nova senha"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-2">Confirmar Nova Senha</label>
                    <input
                      type="password"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="input-field"
                      placeholder="Confirme sua nova senha"
                    />
                  </div>

                  <div className="flex space-x-3">
                    <button
                      onClick={handlePasswordChange}
                      className="btn-primary"
                    >
                      Alterar Senha
                    </button>
                    <button
                      onClick={() => setShowPasswordForm(false)}
                      className="btn-secondary"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Account Status */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Status da Conta</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Status</span>
                  <span className="bg-success text-white text-xs px-2 py-1 rounded-full">
                    Ativo
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Tipo</span>
                  <span className="text-sm font-medium">
                    {user.isAdmin ? 'Administrador' : 'Usuário'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-text-secondary">Compras</span>
                  <span className="text-sm font-medium">0</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Ações Rápidas</h3>
              <div className="space-y-2">
                <button className="w-full text-left p-2 rounded hover:bg-surface-hover transition-colors">
                  Histórico de Compras
                </button>
                <button className="w-full text-left p-2 rounded hover:bg-surface-hover transition-colors">
                  Minhas Avaliações
                </button>
                <button className="w-full text-left p-2 rounded hover:bg-surface-hover transition-colors">
                  Suporte
                </button>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* Purchases Tab */}
        {activeTab === 'purchases' && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-6">{t('history.title')}</h2>
              
              {userPurchases.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingBag className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{t('history.empty')}</h3>
                  <p className="text-text-secondary mb-6">
                    Explore nossos produtos e faça sua primeira compra!
                  </p>
                  <a href="/" className="btn-primary">
                    Explorar Produtos
                  </a>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4">{t('history.date')}</th>
                        <th className="text-left py-3 px-4">{t('history.product')}</th>
                        <th className="text-left py-3 px-4">Plano</th>
                        <th className="text-left py-3 px-4">{t('history.amount')}</th>
                        <th className="text-left py-3 px-4">{t('history.status')}</th>
                        <th className="text-left py-3 px-4">Ações</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userPurchases.map((purchase) => (
                        <tr key={purchase.id} className="border-b border-border/50">
                          <td className="py-3 px-4">
                            {new Date(purchase.date).toLocaleDateString('pt-BR')}
                          </td>
                          <td className="py-3 px-4 font-medium">{purchase.productName}</td>
                          <td className="py-3 px-4">{purchase.plan}</td>
                          <td className="py-3 px-4 text-primary font-semibold">
                            R$ {purchase.price.toFixed(2)}
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-1 rounded-full text-xs ${
                              purchase.status === 'completed' 
                                ? 'bg-success/20 text-success'
                                : purchase.status === 'pending'
                                ? 'bg-warning/20 text-warning'
                                : 'bg-error/20 text-error'
                            }`}>
                              {purchase.status === 'completed' ? 'Concluído' : 
                               purchase.status === 'pending' ? 'Pendente' : 'Cancelado'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            {purchase.status === 'completed' && (
                              <button className="text-primary hover:text-primary/80 text-sm">
                                Baixar
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="card">
              <h2 className="text-xl font-semibold mb-6">{t('reviews.title')}</h2>
              
              {userReviews.length === 0 ? (
                <div className="text-center py-12">
                  <Star className="w-16 h-16 text-text-secondary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{t('reviews.empty')}</h3>
                  <p className="text-text-secondary mb-6">
                    Compre produtos e deixe suas avaliações para ajudar outros usuários!
                  </p>
                  <a href="/" className="btn-primary">
                    Explorar Produtos
                  </a>
                </div>
              ) : (
                <div className="space-y-4">
                  {userReviews.map((review) => (
                    <div key={review.id} className="border border-border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">Produto avaliado</h4>
                          <p className="text-sm text-text-secondary">
                            {new Date(review.date).toLocaleDateString('pt-BR')}
                          </p>
                        </div>
                        <div className="flex items-center space-x-1">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? 'text-warning fill-current'
                                  : 'text-border'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      
                      <p className="text-text-secondary mb-3">{review.comment}</p>
                      
                      <div className="flex items-center justify-between">
                        <span className={`text-xs px-2 py-1 rounded-full ${
                          review.approved 
                            ? 'bg-success/20 text-success' 
                            : 'bg-warning/20 text-warning'
                        }`}>
                          {review.approved ? 'Aprovada' : 'Aguardando aprovação'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;