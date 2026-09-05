import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import toast from 'react-hot-toast';

interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  plans: { duration: string; price: number }[];
  category: string;
  featured: boolean;
  rating: number;
  reviewCount: number;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const minPrice = Math.min(...product.plans.map(plan => plan.price));

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const cheapestPlan = product.plans.find(plan => plan.price === minPrice);
    if (cheapestPlan) {
      addToCart({
        productId: product.id,
        name: product.name,
        price: cheapestPlan.price,
        plan: cheapestPlan.duration
      });
      toast.success(`${product.name} adicionado ao carrinho!`);
    }
  };

  return (
    <div className="card card-hover group">
      <Link to={`/product/${product.id}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden rounded-lg mb-4">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <span className="bg-primary text-white text-xs px-2 py-1 rounded-full">
              {product.category}
            </span>
          </div>

          {/* Featured Badge */}
          {product.featured && (
            <div className="absolute top-3 right-3">
              <span className="bg-accent text-white text-xs px-2 py-1 rounded-full">
                Destaque
              </span>
            </div>
          )}

          {/* Quick Add Button */}
          <button
            onClick={handleQuickAdd}
            className="absolute bottom-3 right-3 bg-primary hover:bg-primary/90 text-white p-2 rounded-full transition-all duration-200 opacity-0 group-hover:opacity-100 hover:scale-110"
            title="Adicionar ao carrinho"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div>
          <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          
          <p className="text-text-secondary text-sm mb-3 line-clamp-2">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center space-x-2 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.floor(product.rating)
                      ? 'text-warning fill-current'
                      : 'text-border'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-text-secondary">
              {product.rating} ({product.reviewCount})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-text-secondary">A partir de</span>
              <div className="text-xl font-bold text-primary">
                R$ {minPrice.toFixed(2)}
              </div>
            </div>
            <div className="text-right">
              <span className="text-xs text-text-secondary">
                {product.plans.length} planos
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;