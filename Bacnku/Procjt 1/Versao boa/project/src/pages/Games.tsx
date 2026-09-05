import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';
import { useStore } from '../contexts/StoreContext';
import { useAuth } from '../contexts/AuthContext';
import { Gamepad2, Users, Star, TrendingUp, Plus, Edit, Trash2, Filter } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const Games = () => {
  const { products } = useProducts();
  const { settings } = useStore();
  const { user } = useAuth();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGame, setSelectedGame] = useState<string>('all');

  // Obter todas as categorias únicas
  const categories = ['all', ...Array.from(new Set(products.map(p => p.category).filter(Boolean)))];
  
  // Obter todos os jogos únicos
  const games = ['all', ...Array.from(new Set(products.map(p => p.game).filter(Boolean)))];

  // Filtrar produtos
  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory;
    const gameMatch = selectedGame === 'all' || product.game === selectedGame;
    return categoryMatch && gameMatch;
  });

  // Agrupar produtos por categoria e jogo
  const groupedProducts = filteredProducts.reduce((acc, product) => {
    const category = product.category || 'Outros';
    const game = product.game || 'Geral';
    
    if (!acc[category]) {
      acc[category] = {};
    }
    if (!acc[category][game]) {
      acc[category][game] = [];
    }
    acc[category][game].push(product);
    return acc;
  }, {} as Record<string, Record<string, any[]>>);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Gamepad2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Todos os Produtos</h1>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Explore nossa coleção completa de produtos organizados por categoria e jogo. 
            Encontre exatamente o que você precisa para dominar seus jogos favoritos.
          </p>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          <div className="card">
            <div className="flex items-center space-x-2 mb-3">
              <Filter className="w-4 h-4 text-primary" />
              <label className="font-medium">Filtrar por Categoria:</label>
            </div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="input-field"
            >
              {categories.map(category => (
                <option key={category} value={category}>
                  {category === 'all' ? 'Todas as Categorias' : category}
                </option>
              ))}
            </select>
          </div>

          <div className="card">
            <div className="flex items-center space-x-2 mb-3">
              <Gamepad2 className="w-4 h-4 text-primary" />
              <label className="font-medium">Filtrar por Jogo:</label>
            </div>
            <select
              value={selectedGame}
              onChange={(e) => setSelectedGame(e.target.value)}
              className="input-field"
            >
              {games.map(game => (
                <option key={game} value={game}>
                  {game === 'all' ? 'Todos os Jogos' : game}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">{categories.length - 1}</div>
            <div className="text-sm text-text-secondary">Categorias</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">{games.length - 1}</div>
            <div className="text-sm text-text-secondary">Jogos</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">{filteredProducts.length}</div>
            <div className="text-sm text-text-secondary">Produtos</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">24/7</div>
            <div className="text-sm text-text-secondary">Suporte</div>
          </div>
        </div>

        {/* Admin Actions */}
        {user?.isAdmin && (
          <div className="card mb-8">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">Ações do Administrador</h3>
              <div className="flex space-x-3">
                <Link to="/admin" className="btn-primary text-sm">
                  <Plus className="w-4 h-4 mr-2" />
                  Adicionar Produto
                </Link>
                <button 
                  onClick={() => {
                    const category = prompt('Nome da nova categoria:');
                    if (category) {
                      // Logic to add category would go here
                      alert(`Categoria "${category}" seria adicionada ao sistema`);
                    }
                  }}
                  className="btn-secondary text-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Nova Categoria
                </button>
                <button 
                  onClick={() => {
                    const game = prompt('Nome do novo jogo:');
                    if (game) {
                      // Logic to add game would go here
                      alert(`Jogo "${game}" seria adicionado ao sistema`);
                    }
                  }}
                  className="btn-accent text-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Novo Jogo
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Products by Category and Game */}
        {Object.keys(groupedProducts).length === 0 ? (
          <div className="text-center py-16">
            <Gamepad2 className="w-16 h-16 text-text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nenhum produto encontrado</h3>
            <p className="text-text-secondary mb-6">
              Tente ajustar os filtros ou adicione novos produtos.
            </p>
            {user?.isAdmin && (
              <Link to="/admin" className="btn-primary">
                Adicionar Primeiro Produto
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedProducts).map(([category, categoryGames]) => (
              <div key={category} className="space-y-8">
                {/* Category Header */}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">{category}</h2>
                    <p className="text-text-secondary">
                      {Object.values(categoryGames).reduce((sum, games) => sum + games.length, 0)} produtos
                    </p>
                  </div>
                  {user?.isAdmin && (
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => {
                          const newName = prompt('Novo nome da categoria:', category);
                          if (newName && newName !== category) {
                            alert(`Categoria "${category}" seria renomeada para "${newName}"`);
                          }
                        }}
                        className="btn-secondary text-sm"
                      >
                        <Edit className="w-4 h-4 mr-2" />
                        Editar
                      </button>
                    </div>
                  )}
                </div>

                {/* Games in Category */}
                {Object.entries(categoryGames).map(([game, gameProducts]) => (
                  <div key={`${category}-${game}`} className="card">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
                          <Gamepad2 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold">{game}</h3>
                          <p className="text-text-secondary">{gameProducts.length} produtos disponíveis</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2 text-sm text-text-secondary">
                          <Users className="w-4 h-4" />
                          <span>{gameProducts.reduce((sum, p) => sum + p.reviewCount, 0)} avaliações</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-text-secondary">
                          <Star className="w-4 h-4" />
                          <span>
                            {gameProducts.length > 0 
                              ? (gameProducts.reduce((sum, p) => sum + p.rating, 0) / gameProducts.length).toFixed(1)
                              : '0.0'
                            }
                          </span>
                        </div>
                        <Link
                          to={`/games/${game.toLowerCase().replace(/\s+/g, '-')}`}
                          className="btn-primary text-sm"
                        >
                          Ver Todos
                        </Link>
                      </div>
                    </div>

                    {/* Products Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                      {gameProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                      ))}
                    </div>

                    {gameProducts.length > 8 && (
                      <div className="text-center mt-6">
                        <Link
                          to={`/games/${game.toLowerCase().replace(/\s+/g, '-')}`}
                          className="text-primary hover:text-primary/80 text-sm"
                        >
                          Ver mais {gameProducts.length - 8} produtos →
                        </Link>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}

        {/* Quick Stats */}
        <div className="mt-16 card">
          <h2 className="text-2xl font-bold mb-6 text-center">Estatísticas Gerais</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {products.reduce((sum, p) => sum + p.reviewCount, 0)}
              </div>
              <div className="text-text-secondary">Total de Avaliações</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {products.length > 0 
                  ? (products.reduce((sum, p) => sum + p.rating, 0) / products.length).toFixed(1)
                  : '0.0'
                }
              </div>
              <div className="text-text-secondary">Avaliação Média</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                R$ {products.length > 0 
                  ? Math.min(...products.flatMap(p => p.plans.map(plan => plan.price))).toFixed(0)
                  : '0'
                }
              </div>
              <div className="text-text-secondary">Preço Mínimo</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <div className="text-text-secondary">Segurança</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Games;