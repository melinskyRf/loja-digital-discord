import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';
import { ArrowLeft, Gamepad2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';

const GameProducts = () => {
  const { gameId } = useParams<{ gameId: string }>();
  const { products } = useProducts();

  // Converter slug para nome do jogo
  const gameNameMap: Record<string, string> = {
    'dayz': 'DayZ',
    'counter-strike-2': 'Counter-Strike 2',
    'valorant': 'Valorant',
    'apex-legends': 'Apex Legends',
    'fortnite': 'Fortnite',
    'pubg': 'PUBG'
  };

  const gameName = gameId ? gameNameMap[gameId] || gameId : '';
  const gameProducts = products.filter(product => 
    product.game === gameName || 
    (gameName === 'DayZ' && !product.game) // Para compatibilidade com produtos existentes
  );

  if (!gameId || !gameName) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Jogo não encontrado</h2>
          <Link to="/games" className="btn-primary">
            Voltar aos Jogos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 mb-8">
          <Link to="/games" className="flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Jogos</span>
          </Link>
          <span className="text-text-secondary">/</span>
          <span className="text-text">{gameName}</span>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Gamepad2 className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Cheats para {gameName}</h1>
          <p className="text-text-secondary max-w-2xl mx-auto">
            Descubra nossa coleção premium de cheats para {gameName}. 
            Produtos seguros, atualizados e com suporte 24/7.
          </p>
        </div>

        {/* Products */}
        {gameProducts.length === 0 ? (
          <div className="text-center py-16">
            <Gamepad2 className="w-16 h-16 text-text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Em breve para {gameName}</h3>
            <p className="text-text-secondary mb-6">
              Estamos trabalhando para trazer os melhores cheats para este jogo. 
              Entre em contato para ser notificado quando estiverem disponíveis!
            </p>
            <div className="flex justify-center space-x-4">
              <Link to="/support" className="btn-primary">
                Solicitar Notificação
              </Link>
              <Link to="/games" className="btn-secondary">
                Ver Outros Jogos
              </Link>
            </div>
          </div>
        ) : (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
              <div className="card text-center">
                <div className="text-2xl font-bold text-primary mb-1">{gameProducts.length}</div>
                <div className="text-sm text-text-secondary">Produtos</div>
              </div>
              <div className="card text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {Math.min(...gameProducts.flatMap(p => p.plans.map(plan => plan.price))).toFixed(0)}
                </div>
                <div className="text-sm text-text-secondary">Preço mínimo (R$)</div>
              </div>
              <div className="card text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {(gameProducts.reduce((sum, p) => sum + p.rating, 0) / gameProducts.length).toFixed(1)}
                </div>
                <div className="text-sm text-text-secondary">Avaliação média</div>
              </div>
              <div className="card text-center">
                <div className="text-2xl font-bold text-primary mb-1">
                  {gameProducts.reduce((sum, p) => sum + p.reviewCount, 0)}
                </div>
                <div className="text-sm text-text-secondary">Total de avaliações</div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {gameProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </>
        )}

        {/* Game Info */}
        <div className="mt-16 card">
          <h2 className="text-2xl font-bold mb-4">Sobre os Cheats para {gameName}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">Recursos Disponíveis</h3>
              <ul className="space-y-2 text-text-secondary">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Aimbot inteligente e suave</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>ESP/Wallhack customizável</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Triggerbot configurável</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                  <span>Interface intuitiva</span>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Garantias</h3>
              <ul className="space-y-2 text-text-secondary">
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>Atualizações automáticas</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>Suporte técnico 24/7</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>Proteção anti-detecção</span>
                </li>
                <li className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span>Reembolso em caso de ban</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameProducts;