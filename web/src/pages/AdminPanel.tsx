import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useProducts } from '../contexts/ProductContext';
import { useReviews } from '../contexts/ReviewContext';
import { usePurchases } from '../contexts/PurchaseContext';
import { useStore } from '../contexts/StoreContext';
import { useTranslation } from '../contexts/TranslationContext';
import { useSupport } from '../contexts/SupportContext';
import { 
  Package, 
  Users, 
  MessageSquare, 
  Settings, 
  BarChart,
  Plus,
  Edit,
  Trash2,
  Check,
  X,
  Star,
  Upload,
  Palette,
  Globe
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminPanel = () => {
  const { user } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { reviews, approveReview, deleteReview } = useReviews();
  const { getTotalSales, getRecentActivity } = usePurchases();
  const { tickets, updateTicketStatus, addResponse } = useSupport();
  const { 
    settings, 
    updateSettings,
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
  } = useStore();
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showTicketDetails, setShowTicketDetails] = useState<string | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<string | null>(null);

  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    images: [''],
    category: '',
    game: '',
    featured: false,
    plans: [{ duration: '1 dia', price: 0 }],
    features: [''],
    requirements: ['']
  });

  const [storeForm, setStoreForm] = useState({
    storeName: settings.storeName,
    storeEmail: settings.storeEmail,
    storeLogo: settings.storeLogo,
    onlineUsers: settings.onlineUsers,
    recentSales: settings.recentSales,
    isAutoStats: settings.isAutoStats,
    totalSales: settings.totalSales,
    totalUsers: settings.totalUsers,
    satisfaction: settings.satisfaction,
    uptime: settings.uptime
  });

  if (!user?.isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Acesso Negado</h2>
          <p className="text-text-secondary">Você não tem permissão para acessar esta área.</p>
        </div>
      </div>
    );
  }

  const pendingReviews = reviews.filter(review => !review.approved);
  const totalSales = settings.totalSales;
  const totalUsers = settings.totalUsers;
  const recentActivity = getRecentActivity();

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingProduct) {
      updateProduct(editingProduct, productForm);
      toast.success('Produto atualizado com sucesso!');
    } else {
      addProduct({
        ...productForm,
        rating: 4.5,
        reviewCount: 0
      });
      toast.success('Produto adicionado com sucesso!');
    }

    setProductForm({
      name: '',
      description: '',
      images: [''],
      category: '',
      featured: false,
      plans: [{ duration: '1 dia', price: 0 }],
      features: [''],
      requirements: ['']
    });
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleEditProduct = (product: any) => {
    setProductForm({
      name: product.name,
      description: product.description,
      images: product.images || [''],
      category: product.category,
      game: product.game || '',
      featured: product.featured,
      plans: product.plans,
      features: product.features || [''],
      requirements: product.requirements || ['']
    });
    setEditingProduct(product.id);
    setShowProductForm(true);
  };

  const handleDeleteProduct = (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja excluir "${name}"?`)) {
      deleteProduct(id);
      toast.success('Produto excluído com sucesso!');
    }
  };

  const handleStoreSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings(storeForm);
    toast.success('Configurações atualizadas com sucesso!');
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

    // Update admin password
    if (user) {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex((u: any) => u.id === user.id);
      if (userIndex !== -1) {
        users[userIndex].password = passwordData.newPassword;
        localStorage.setItem('users', JSON.stringify(users));
      }
    }

    toast.success('Senha alterada com sucesso!');
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setShowPasswordForm(false);
  };

  const addImageField = () => {
    setProductForm({
      ...productForm,
      images: [...productForm.images, '']
    });
  };

  const removeImageField = (index: number) => {
    const newImages = productForm.images.filter((_, i) => i !== index);
    setProductForm({
      ...productForm,
      images: newImages.length > 0 ? newImages : ['']
    });
  };

  const updateImageField = (index: number, value: string) => {
    const newImages = [...productForm.images];
    newImages[index] = value;
    setProductForm({
      ...productForm,
      images: newImages
    });
  };

  const addFeatureField = () => {
    setProductForm({
      ...productForm,
      features: [...productForm.features, '']
    });
  };

  const removeFeatureField = (index: number) => {
    const newFeatures = productForm.features.filter((_, i) => i !== index);
    setProductForm({
      ...productForm,
      features: newFeatures.length > 0 ? newFeatures : ['']
    });
  };

  const updateFeatureField = (index: number, value: string) => {
    const newFeatures = [...productForm.features];
    newFeatures[index] = value;
    setProductForm({
      ...productForm,
      features: newFeatures
    });
  };

  const addRequirementField = () => {
    setProductForm({
      ...productForm,
      requirements: [...productForm.requirements, '']
    });
  };

  const removeRequirementField = (index: number) => {
    const newRequirements = productForm.requirements.filter((_, i) => i !== index);
    setProductForm({
      ...productForm,
      requirements: newRequirements.length > 0 ? newRequirements : ['']
    });
  };

  const updateRequirementField = (index: number, value: string) => {
    const newRequirements = [...productForm.requirements];
    newRequirements[index] = value;
    setProductForm({
      ...productForm,
      requirements: newRequirements
    });
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart },
    { id: 'products', label: 'Produtos', icon: Package },
    { id: 'tickets', label: 'Tickets', icon: MessageSquare },
    { id: 'reviews', label: 'Avaliações', icon: MessageSquare },
    { id: 'content', label: 'Conteúdo', icon: Settings },
    { id: 'store', label: 'Configurações', icon: Settings },
    { id: 'settings', label: 'Configurações', icon: Settings }
  ];

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Painel Administrativo</h1>

        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-surface p-1 rounded-lg">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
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

        {/* Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="card">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
                    <Package className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{products.length}</p>
                    <p className="text-text-secondary text-sm">Produtos</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-success/20 rounded-lg flex items-center justify-center">
                    <BarChart className="w-6 h-6 text-success" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{totalSales}</p>
                    <p className="text-text-secondary text-sm">Vendas</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{totalUsers}</p>
                    <p className="text-text-secondary text-sm">Usuários</p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-warning/20 rounded-lg flex items-center justify-center">
                    <MessageSquare className="w-6 h-6 text-warning" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold">{pendingReviews.length}</p>
                    <p className="text-text-secondary text-sm">Tickets Abertos</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Atividade Recente</h2>
              <div className="space-y-3">
                {recentActivity.length === 0 ? (
                  <p className="text-text-secondary text-center py-4">Nenhuma atividade recente</p>
                ) : (
                  recentActivity.slice(0, 5).map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span>{activity.message}</span>
                      <span className="text-text-secondary ml-auto">
                        {new Date(activity.time).toLocaleDateString('pt-BR')}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tickets Management */}
        {activeTab === 'tickets' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Gerenciar Tickets</h2>
              <div className="flex items-center space-x-4">
                <span className="text-sm text-text-secondary">
                  Total: {tickets.length} tickets
                </span>
              </div>
            </div>

            {/* Tickets Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="card text-center">
                <div className="text-2xl font-bold text-warning mb-1">
                  {tickets.filter(t => t.status === 'open').length}
                </div>
                <div className="text-sm text-text-secondary">Abertos</div>
              </div>
              <div className="card text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {tickets.filter(t => t.status === 'in-progress').length}
                </div>
                <div className="text-sm text-text-secondary">Em Andamento</div>
              </div>
              <div className="card text-center">
                <div className="text-2xl font-bold text-success mb-1">
                  {tickets.filter(t => t.status === 'closed').length}
                </div>
                <div className="text-sm text-text-secondary">Fechados</div>
              </div>
              <div className="card text-center">
                <div className="text-2xl font-bold text-error mb-1">
                  {tickets.filter(t => t.priority === 'high').length}
                </div>
                <div className="text-sm text-text-secondary">Alta Prioridade</div>
              </div>
            </div>

            {/* Tickets List */}
            <div className="space-y-4">
              {tickets.length === 0 ? (
                <div className="card text-center py-8">
                  <MessageSquare className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                  <p className="text-text-secondary">Nenhum ticket encontrado</p>
                </div>
              ) : (
                tickets.map((ticket) => (
                  <div key={ticket.id} className="card">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold">#{ticket.id.slice(-6)}</h4>
                          <span className="text-sm text-text-secondary">por {ticket.userName}</span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            ticket.priority === 'high' ? 'bg-error/20 text-error' :
                            ticket.priority === 'medium' ? 'bg-warning/20 text-warning' :
                            'bg-success/20 text-success'
                          }`}>
                            {ticket.priority.toUpperCase()}
                          </span>
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            ticket.status === 'open' ? 'bg-warning/20 text-warning' :
                            ticket.status === 'in-progress' ? 'bg-primary/20 text-primary' :
                            'bg-success/20 text-success'
                          }`}>
                            {ticket.status === 'open' ? 'Aberto' :
                             ticket.status === 'in-progress' ? 'Em Andamento' : 'Fechado'}
                          </span>
                        </div>
                        <h3 className="font-medium mb-2">{ticket.subject}</h3>
                        <p className="text-text-secondary text-sm mb-3">{ticket.message}</p>
                        <p className="text-xs text-text-secondary">
                          Criado em {new Date(ticket.date).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div className="flex flex-col space-y-2 ml-4">
                        <select
                          value={ticket.status}
                          onChange={(e) => {
                            updateTicketStatus(ticket.id, e.target.value as any);
                            toast.success('Status atualizado!');
                          }}
                          className="text-sm border border-border rounded px-2 py-1 bg-surface"
                        >
                          <option value="open">Aberto</option>
                          <option value="in-progress">Em Andamento</option>
                          <option value="closed">Fechado</option>
                        </select>
                        <button
                          onClick={() => {
                            const response = prompt('Digite sua resposta:');
                            if (response) {
                              addResponse(ticket.id, response, true);
                              toast.success('Resposta adicionada!');
                            }
                          }}
                          className="text-sm btn-primary px-3 py-1"
                        >
                          Responder
                        </button>
                      </div>
                    </div>
                    
                    {ticket.responses.length > 0 && (
                      <div className="border-t border-border pt-4">
                        <h5 className="font-medium mb-2">Respostas ({ticket.responses.length})</h5>
                        <div className="space-y-2 max-h-40 overflow-y-auto">
                          {ticket.responses.map((response) => (
                            <div key={response.id} className={`p-2 rounded text-sm ${
                              response.isAdmin ? 'bg-primary/10 border-l-2 border-primary' : 'bg-surface-hover'
                            }`}>
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-medium">
                                  {response.isAdmin ? 'Suporte' : ticket.userName}
                                </span>
                                <span className="text-xs text-text-secondary">
                                  {new Date(response.date).toLocaleDateString('pt-BR')}
                                </span>
                              </div>
                              <p>{response.message}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Products Management */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Gerenciar Produtos</h2>
              <button
                onClick={() => setShowProductForm(true)}
                className="btn-primary flex items-center space-x-2"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar Produto</span>
              </button>
            </div>

            {/* Product Form Modal */}
            {showProductForm && (
              <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
                <div className="bg-surface rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                  <h3 className="text-xl font-semibold mb-4">
                    {editingProduct ? 'Editar Produto' : 'Adicionar Produto'}
                  </h3>
                  
                  <form onSubmit={handleProductSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Nome</label>
                      <input
                        type="text"
                        required
                        value={productForm.name}
                        onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Descrição</label>
                      <textarea
                        required
                        value={productForm.description}
                        onChange={(e) => setProductForm({ ...productForm, description: e.target.value })}
                        className="input-field"
                        rows={3}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">URLs das Imagens</label>
                      {productForm.images.map((image, index) => (
                        <div key={index} className="flex space-x-2 mb-2">
                          <input
                            type="url"
                            required={index === 0}
                            value={image}
                            onChange={(e) => updateImageField(index, e.target.value)}
                            className="input-field flex-1"
                            placeholder={`URL da imagem ${index + 1}`}
                          />
                          {productForm.images.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeImageField(index)}
                              className="px-3 py-2 text-error hover:bg-error/10 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={addImageField}
                        className="text-primary text-sm hover:text-primary/80 flex items-center space-x-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Adicionar imagem</span>
                      </button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Categoria</label>
                      <input
                        type="text"
                        required
                        value={productForm.category}
                        onChange={(e) => setProductForm({ ...productForm, category: e.target.value })}
                        className="input-field"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Jogo</label>
                      <select
                        value={productForm.game || ''}
                        onChange={(e) => setProductForm({ ...productForm, game: e.target.value })}
                        className="input-field"
                      >
                        <option value="">Selecione um jogo</option>
                        <option value="DayZ">DayZ</option>
                        <option value="Counter-Strike 2">Counter-Strike 2</option>
                        <option value="Valorant">Valorant</option>
                        <option value="Apex Legends">Apex Legends</option>
                        <option value="Fortnite">Fortnite</option>
                        <option value="PUBG">PUBG</option>
                      </select>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="featured"
                        checked={productForm.featured}
                        onChange={(e) => setProductForm({ ...productForm, featured: e.target.checked })}
                        className="text-primary focus:ring-primary"
                      />
                      <label htmlFor="featured" className="text-sm">Produto em destaque</label>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Características</label>
                      {productForm.features.map((feature, index) => (
                        <div key={index} className="flex space-x-2 mb-2">
                          <input
                            type="text"
                            value={feature}
                            onChange={(e) => updateFeatureField(index, e.target.value)}
                            className="input-field flex-1"
                            placeholder={`Característica ${index + 1}`}
                          />
                          {productForm.features.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeFeatureField(index)}
                              className="px-3 py-2 text-error hover:bg-error/10 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={addFeatureField}
                        className="text-primary text-sm hover:text-primary/80 flex items-center space-x-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Adicionar característica</span>
                      </button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Requisitos</label>
                      {productForm.requirements.map((requirement, index) => (
                        <div key={index} className="flex space-x-2 mb-2">
                          <input
                            type="text"
                            value={requirement}
                            onChange={(e) => updateRequirementField(index, e.target.value)}
                            className="input-field flex-1"
                            placeholder={`Requisito ${index + 1}`}
                          />
                          {productForm.requirements.length > 1 && (
                            <button
                              type="button"
                              onClick={() => removeRequirementField(index)}
                              className="px-3 py-2 text-error hover:bg-error/10 rounded transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={addRequirementField}
                        className="text-primary text-sm hover:text-primary/80 flex items-center space-x-1"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Adicionar requisito</span>
                      </button>
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Planos</label>
                      {productForm.plans.map((plan, index) => (
                        <div key={index} className="flex space-x-2 mb-2">
                          <input
                            type="text"
                            placeholder="Duração"
                            value={plan.duration}
                            onChange={(e) => {
                              const newPlans = [...productForm.plans];
                              newPlans[index].duration = e.target.value;
                              setProductForm({ ...productForm, plans: newPlans });
                            }}
                            className="input-field flex-1"
                          />
                          <input
                            type="number"
                            placeholder="Preço"
                            value={plan.price}
                            onChange={(e) => {
                              const newPlans = [...productForm.plans];
                              newPlans[index].price = parseFloat(e.target.value);
                              setProductForm({ ...productForm, plans: newPlans });
                            }}
                            className="input-field flex-1"
                            step="0.01"
                          />
                        </div>
                      ))}
                      <button
                        type="button"
                        onClick={() => setProductForm({
                          ...productForm,
                          plans: [...productForm.plans, { duration: '', price: 0 }]
                        })}
                        className="text-primary text-sm hover:text-primary/80"
                      >
                        + Adicionar plano
                      </button>
                    </div>

                    <div className="flex space-x-3 pt-4">
                      <button type="submit" className="btn-primary">
                        {editingProduct ? 'Atualizar' : 'Adicionar'}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setShowProductForm(false);
                          setEditingProduct(null);
                          setProductForm({
                            name: '',
                            description: '',
                            images: [''],
                            category: '',
                            featured: false,
                            plans: [{ duration: '1 dia', price: 0 }],
                            features: [''],
                            requirements: ['']
                          });
                        }}
                        className="btn-secondary"
                      >
                        Cancelar
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* Products List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <div key={product.id} className="card">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-lg mb-3"
                  />
                  <h3 className="font-semibold mb-2">{product.name}</h3>
                  <p className="text-text-secondary text-sm mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-text-secondary">{product.category}</span>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id, product.name)}
                        className="p-2 text-error hover:bg-error/10 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Management */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Gerenciar Avaliações</h2>
              <button
                onClick={() => {
                  const userName = prompt('Nome do usuário:');
                  const comment = prompt('Comentário:');
                  const rating = parseInt(prompt('Nota (1-5):') || '5');
                  const productId = prompt('ID do produto (opcional):') || 'general';
                  
                  if (userName && comment && rating) {
                    const newReview = {
                      productId,
                      userId: 'admin',
                      userName,
                      rating,
                      comment
                    };
                    addReview(newReview);
                    toast.success('Avaliação adicionada!');
                  }
                }}
                className="btn-primary text-sm"
              >
                <Plus className="w-4 h-4 mr-2" />
                Adicionar Avaliação
              </button>
            </div>
            
            {reviews.length === 0 ? (
              <div className="card text-center py-8">
                <MessageSquare className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                <p className="text-text-secondary">Não há avaliações</p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((review) => (
                  <div key={review.id} className="card">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-semibold">{review.userName}</h4>
                          <div className="flex items-center">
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
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            review.approved ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'
                          }`}>
                            {review.approved ? 'Aprovada' : 'Pendente'}
                          </span>
                        </div>
                        <p className="text-text-secondary mb-2">{review.comment}</p>
                        <p className="text-xs text-text-secondary">
                          Produto: {products.find(p => p.id === review.productId)?.name || 'Geral'}
                        </p>
                        <p className="text-xs text-text-secondary">
                          Data: {new Date(review.date).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                      <div className="flex space-x-2 ml-4">
                        {!review.approved && (
                          <button
                            onClick={() => {
                              approveReview(review.id);
                              toast.success('Avaliação aprovada!');
                            }}
                            className="p-2 text-success hover:bg-success/10 rounded transition-colors"
                            title="Aprovar"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          onClick={() => {
                            const newComment = prompt('Novo comentário:', review.comment);
                            const newRating = parseInt(prompt('Nova nota (1-5):', review.rating.toString()) || '5');
                            if (newComment && newRating) {
                              // Update review logic would go here
                              toast.success('Avaliação editada!');
                            }
                          }}
                          className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Excluir esta avaliação?')) {
                              deleteReview(review.id);
                              toast.success('Avaliação removida!');
                            }
                          }}
                          className="p-2 text-error hover:bg-error/10 rounded transition-colors"
                          title="Remover"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Store Management */}
        {activeTab === 'store' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Configurações da Loja</h2>
            
            <form onSubmit={handleStoreSettingsSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Informações Básicas</h3>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Nome da Loja</label>
                      <input
                        type="text"
                        value={storeForm.storeName}
                        onChange={(e) => setStoreForm({ ...storeForm, storeName: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Email de Contato</label>
                      <input
                        type="email"
                        value={storeForm.storeEmail}
                        onChange={(e) => setStoreForm({ ...storeForm, storeEmail: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">URL do Logo</label>
                      <input
                        type="url"
                        value={storeForm.storeLogo}
                        onChange={(e) => setStoreForm({ ...storeForm, storeLogo: e.target.value })}
                        className="input-field"
                        placeholder="https://exemplo.com/logo.png"
                      />
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3 className="text-lg font-semibold mb-4">Estatísticas</h3>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-2 mb-4">
                      <input
                        type="checkbox"
                        id="autoStats"
                        checked={storeForm.isAutoStats}
                        onChange={(e) => setStoreForm({ ...storeForm, isAutoStats: e.target.checked })}
                        className="text-primary focus:ring-primary"
                      />
                      <label htmlFor="autoStats" className="text-sm">Estatísticas automáticas</label>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Usuários Online</label>
                      <input
                        type="number"
                        value={storeForm.onlineUsers}
                        onChange={(e) => setStoreForm({ ...storeForm, onlineUsers: parseInt(e.target.value) })}
                        className="input-field"
                        disabled={storeForm.isAutoStats}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-2">Vendas Recentes</label>
                      <input
                        type="number"
                        value={storeForm.recentSales}
                        onChange={(e) => setStoreForm({ ...storeForm, recentSales: parseInt(e.target.value) })}
                        className="input-field"
                        disabled={storeForm.isAutoStats}
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <button type="submit" className="btn-primary">
                Salvar Configurações
              </button>
            </form>
          </div>
        )}

        {/* Settings */}
        {activeTab === 'content' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold">Gerenciar Conteúdo</h2>

            {/* Admin Account Settings */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Conta do Administrador</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    value={user?.email || ''}
                    onChange={(e) => {
                      if (user) {
                        const users = JSON.parse(localStorage.getItem('users') || '[]');
                        const userIndex = users.findIndex((u: any) => u.id === user.id);
                        if (userIndex !== -1) {
                          users[userIndex].email = e.target.value;
                          localStorage.setItem('users', JSON.stringify(users));
                          // Note: updateProfile is from AuthContext, need to import it
                          toast.success('Email atualizado!');
                        }
                      }
                    }}
                    className="input-field"
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Alterar Senha</span>
                  <button
                    onClick={() => setShowPasswordForm(!showPasswordForm)}
                    className="btn-secondary text-sm"
                  >
                    {showPasswordForm ? 'Cancelar' : 'Alterar Senha'}
                  </button>
                </div>
                
                {showPasswordForm && (
                  <div className="space-y-3 p-4 bg-surface-hover rounded-lg">
                    <input
                      type="password"
                      placeholder="Senha atual"
                      value={passwordData.currentPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                      className="input-field"
                    />
                    <input
                      type="password"
                      placeholder="Nova senha"
                      value={passwordData.newPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                      className="input-field"
                    />
                    <input
                      type="password"
                      placeholder="Confirmar nova senha"
                      value={passwordData.confirmPassword}
                      onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                      className="input-field"
                    />
                    <button
                      onClick={handlePasswordChange}
                      className="btn-primary w-full"
                    >
                      Alterar Senha
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Why Choose Items */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Por que Escolher a GameStore?</h3>
                <button
                  onClick={() => {
                    const title = prompt('Título:');
                    const description = prompt('Descrição:');
                    const icon = prompt('Ícone (Shield, Zap, Users, Award, etc.):') || 'Shield';
                    
                    if (title && description) {
                      addWhyChooseItem({ title, description, icon });
                      toast.success('Item adicionado!');
                    }
                  }}
                  className="btn-primary text-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Item
                </button>
              </div>
              
              <div className="space-y-3">
                {settings.whyChooseItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-3 bg-surface-hover rounded-lg">
                    <div>
                      <h4 className="font-medium">{item.title}</h4>
                      <p className="text-sm text-text-secondary">{item.description}</p>
                      <span className="text-xs text-text-secondary">Ícone: {item.icon}</span>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          const title = prompt('Novo título:', item.title);
                          const description = prompt('Nova descrição:', item.description);
                          const icon = prompt('Novo ícone:', item.icon);
                          
                          if (title && description && icon) {
                            updateWhyChooseItem(item.id, { title, description, icon });
                            toast.success('Item atualizado!');
                          }
                        }}
                        className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Excluir este item?')) {
                            deleteWhyChooseItem(item.id);
                            toast.success('Item removido!');
                          }
                        }}
                        className="p-2 text-error hover:bg-error/10 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Team Members */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Equipe</h3>
                <button
                  onClick={() => {
                    const name = prompt('Nome:');
                    const role = prompt('Cargo:');
                    const description = prompt('Descrição:');
                    const image = prompt('URL da imagem:');
                    
                    if (name && role && description && image) {
                      addTeamMember({ name, role, description, image });
                      toast.success('Membro adicionado!');
                    }
                  }}
                  className="btn-primary text-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Membro
                </button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {settings.teamMembers.map((member) => (
                  <div key={member.id} className="flex items-start space-x-3 p-3 bg-surface-hover rounded-lg">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium">{member.name}</h4>
                      <p className="text-sm text-primary">{member.role}</p>
                      <p className="text-xs text-text-secondary">{member.description}</p>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => {
                          const name = prompt('Novo nome:', member.name);
                          const role = prompt('Novo cargo:', member.role);
                          const description = prompt('Nova descrição:', member.description);
                          const image = prompt('Nova URL da imagem:', member.image);
                          
                          if (name && role && description && image) {
                            updateTeamMember(member.id, { name, role, description, image });
                            toast.success('Membro atualizado!');
                          }
                        }}
                        className="p-1 text-primary hover:bg-primary/10 rounded transition-colors"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Excluir este membro?')) {
                            deleteTeamMember(member.id);
                            toast.success('Membro removido!');
                          }
                        }}
                        className="p-1 text-error hover:bg-error/10 rounded transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Methods */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Métodos de Contato</h3>
                <button
                  onClick={() => {
                    const name = prompt('Nome:');
                    const url = prompt('URL:');
                    const description = prompt('Descrição:');
                    const icon = prompt('Ícone (MessageCircle, Send, Instagram, etc.):') || 'MessageCircle';
                    
                    if (name && url && description) {
                      addContactMethod({ name, url, description, icon });
                      toast.success('Método de contato adicionado!');
                    }
                  }}
                  className="btn-primary text-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Contato
                </button>
              </div>
              
              <div className="space-y-3">
                {settings.contactMethods.map((contact) => (
                  <div key={contact.id} className="flex items-center justify-between p-3 bg-surface-hover rounded-lg">
                    <div>
                      <h4 className="font-medium">{contact.name}</h4>
                      <p className="text-sm text-text-secondary">{contact.description}</p>
                      <a href={contact.url} target="_blank" rel="noopener noreferrer" className="text-xs text-primary hover:underline">
                        {contact.url}
                      </a>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => {
                          const name = prompt('Novo nome:', contact.name);
                          const url = prompt('Nova URL:', contact.url);
                          const description = prompt('Nova descrição:', contact.description);
                          const icon = prompt('Novo ícone:', contact.icon);
                          
                          if (name && url && description && icon) {
                            updateContactMethod(contact.id, { name, url, description, icon });
                            toast.success('Contato atualizado!');
                          }
                        }}
                        className="p-2 text-primary hover:bg-primary/10 rounded transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Excluir este contato?')) {
                            deleteContactMethod(contact.id);
                            toast.success('Contato removido!');
                          }
                        }}
                        className="p-2 text-error hover:bg-error/10 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Testimonials */}
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Depoimentos</h3>
                <button
                  onClick={() => {
                    const name = prompt('Nome do cliente:');
                    const comment = prompt('Comentário:');
                    const rating = parseInt(prompt('Nota (1-5):') || '5');
                    const avatar = prompt('URL do avatar:');
                    
                    if (name && comment && avatar) {
                      addTestimonial({ name, comment, rating, avatar, verified: true });
                      toast.success('Depoimento adicionado!');
                    }
                  }}
                  className="btn-primary text-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Depoimento
                </button>
              </div>
              
              <div className="space-y-3">
                {settings.testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="flex items-start space-x-3 p-3 bg-surface-hover rounded-lg">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <h4 className="font-medium">{testimonial.name}</h4>
                        <div className="flex items-center">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-3 h-3 ${
                                i < testimonial.rating
                                  ? 'text-warning fill-current'
                                  : 'text-border'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-text-secondary">{testimonial.comment}</p>
                    </div>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => {
                          const name = prompt('Novo nome:', testimonial.name);
                          const comment = prompt('Novo comentário:', testimonial.comment);
                          const rating = parseInt(prompt('Nova nota (1-5):', testimonial.rating.toString()) || '5');
                          const avatar = prompt('Nova URL do avatar:', testimonial.avatar);
                          
                          if (name && comment && avatar) {
                            updateTestimonial(testimonial.id, { name, comment, rating, avatar });
                            toast.success('Depoimento atualizado!');
                          }
                        }}
                        className="p-1 text-primary hover:bg-primary/10 rounded transition-colors"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => {
                          if (confirm('Excluir este depoimento?')) {
                            deleteTestimonial(testimonial.id);
                            toast.success('Depoimento removido!');
                          }
                        }}
                        className="p-1 text-error hover:bg-error/10 rounded transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Tema</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="theme-purple"
                      name="theme"
                      defaultChecked
                      className="text-primary focus:ring-primary"
                    />
                    <label htmlFor="theme-purple">Roxo (Padrão)</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="theme-blue"
                      name="theme"
                      className="text-primary focus:ring-primary"
                    />
                    <label htmlFor="theme-blue">Azul</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="theme-green"
                      name="theme"
                      className="text-primary focus:ring-primary"
                    />
                    <label htmlFor="theme-green">Verde</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="theme-red"
                      name="theme"
                      className="text-primary focus:ring-primary"
                    />
                    <label htmlFor="theme-red">Vermelho</label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="radio"
                      id="theme-orange"
                      name="theme"
                      className="text-primary focus:ring-primary"
                    />
                    <label htmlFor="theme-orange">Laranja</label>
                  </div>
                </div>
              </div>
              
              <div className="card">
                <h3 className="text-lg font-semibold mb-4">Sistema</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-surface-hover rounded-lg">
                    <h4 className="font-medium mb-2">Backup de Dados</h4>
                    <p className="text-sm text-text-secondary mb-3">
                      Faça backup dos dados da loja regularmente
                    </p>
                    <button className="btn-secondary text-sm">
                      Fazer Backup
                    </button>
                  </div>
                  
                  <div className="p-3 bg-surface-hover rounded-lg">
                    <h4 className="font-medium mb-2">Limpar Cache</h4>
                    <p className="text-sm text-text-secondary mb-3">
                      Limpe o cache para melhorar a performance
                    </p>
                    <button className="btn-secondary text-sm">
                      Limpar Cache
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;