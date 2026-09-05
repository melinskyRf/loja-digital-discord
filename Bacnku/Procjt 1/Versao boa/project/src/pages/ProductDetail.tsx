import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';
import { useCart } from '../contexts/CartContext';
import { useReviews } from '../contexts/ReviewContext';
import { useAuth } from '../contexts/AuthContext';
import { Star, ShoppingCart, ArrowLeft, Shield, Clock, Award, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import ReviewForm from '../components/ReviewForm';
import ReviewList from '../components/ReviewList';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { getProduct } = useProducts();
  const { addToCart } = useCart();
  const { getProductReviews } = useReviews();
  const { user } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<string>('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const product = id ? getProduct(id) : null;
  const reviews = id ? getProductReviews(id) : [];

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Produto não encontrado</h2>
          <Link to="/" className="btn-primary">
            Voltar ao Início
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (!selectedPlan) {
      toast.error('Selecione um plano primeiro!');
      return;
    }

    const plan = product.plans.find(p => p.duration === selectedPlan);
    if (plan) {
      addToCart({
        productId: product.id,
        name: product.name,
        price: plan.price,
        plan: plan.duration
      });
      toast.success('Produto adicionado ao carrinho!');
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // Redirect to checkout would go here
  };

  const nextImage = () => {
    if (product) {
      setCurrentImageIndex((prev) => 
        prev === product.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (product) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? product.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 mb-8">
          <Link to="/" className="flex items-center space-x-2 text-text-secondary hover:text-primary transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar</span>
          </Link>
          <span className="text-text-secondary">/</span>
          <span className="text-text">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Product Image */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="relative rounded-xl overflow-hidden group">
              <img
                src={product.images[currentImageIndex]}
                alt={product.name}
                className="w-full h-96 object-cover"
              />
              
              {/* Image Navigation */}
              {product.images.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  
                  {/* Image Indicators */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                    {product.images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
              
              <div className="absolute top-4 left-4">
                <span className="bg-primary text-white px-3 py-1 rounded-full text-sm">
                  {product.category}
                </span>
              </div>
              {product.featured && (
                <div className="absolute top-4 right-4">
                  <span className="bg-accent text-white px-3 py-1 rounded-full text-sm">
                    Destaque
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail Images */}
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`relative rounded-lg overflow-hidden border-2 transition-colors ${
                      index === currentImageIndex ? 'border-primary' : 'border-transparent'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-20 object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Product Features */}
            <div className="grid grid-cols-3 gap-4">
              <div className="card text-center">
                <Shield className="w-8 h-8 text-primary mx-auto mb-2" />
                <span className="text-sm text-text-secondary">Seguro</span>
              </div>
              <div className="card text-center">
                <Clock className="w-8 h-8 text-primary mx-auto mb-2" />
                <span className="text-sm text-text-secondary">Instantâneo</span>
              </div>
              <div className="card text-center">
                <Award className="w-8 h-8 text-primary mx-auto mb-2" />
                <span className="text-sm text-text-secondary">Premium</span>
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
              
              {/* Rating */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-warning fill-current'
                          : 'text-border'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-text-secondary">
                  {product.rating} ({product.reviewCount} avaliações)
                </span>
              </div>
            </div>

            <p className="text-text-secondary text-lg leading-relaxed">
              {product.description}
            </p>

            {/* Features */}
            {product.features && product.features.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Características:</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Requirements */}
            {product.requirements && product.requirements.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Requisitos:</h3>
                <ul className="space-y-2">
                  {product.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-accent rounded-full"></div>
                      <span className="text-text-secondary">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Plans */}
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Escolha seu plano:</h3>
              <div className="grid gap-3">
                {product.plans.map((plan, index) => (
                  <div
                    key={index}
                    className={`p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 ${
                      selectedPlan === plan.duration
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                    }`}
                    onClick={() => setSelectedPlan(plan.duration)}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <span className="font-medium">{plan.duration}</span>
                        {index === 1 && (
                          <span className="ml-2 bg-accent text-white text-xs px-2 py-1 rounded-full">
                            Popular
                          </span>
                        )}
                      </div>
                      <span className="text-xl font-bold text-primary">
                        R$ {plan.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                onClick={handleAddToCart}
                className="w-full btn-secondary flex items-center justify-center space-x-2"
                disabled={!selectedPlan}
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Adicionar ao Carrinho</span>
              </button>
              
              <button
                onClick={handleBuyNow}
                className="w-full btn-primary"
                disabled={!selectedPlan}
              >
                Comprar Agora
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-border">
              <div className="text-center">
                <div className="text-2xl font-bold text-success">24/7</div>
                <div className="text-sm text-text-secondary">Suporte</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-success">100%</div>
                <div className="text-sm text-text-secondary">Seguro</div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="space-y-8">
          {/* Add Review */}
          {user && (
            <div>
              <h3 className="text-2xl font-bold mb-6">Deixe sua Avaliação</h3>
              <ReviewForm productId={product.id} />
            </div>
          )}

          {/* Reviews List */}
          <div>
            <h3 className="text-2xl font-bold mb-6">
              Avaliações ({reviews.length})
            </h3>
            <ReviewList reviews={reviews} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;