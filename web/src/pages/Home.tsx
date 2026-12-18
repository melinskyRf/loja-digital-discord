import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';
import { useStore } from '../contexts/StoreContext';
import { useTranslation } from '../contexts/TranslationContext';
import { Star, ShoppingCart, Users, Award, Shield, Zap, TrendingUp, MessageCircle, Send, Instagram } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import StatsCounter from '../components/StatsCounter';
import TestimonialCard from '../components/TestimonialCard';

const Home = () => {
  const { products } = useProducts();
  const { settings } = useStore();
  const { t } = useTranslation();

  const featuredProducts = products.filter(product => product.featured);
  
  const getIconComponent = (iconName: string) => {
    const icons: Record<string, any> = {
      Shield, Zap, Users, Award, MessageCircle, Send, Instagram
    };
    return icons[iconName] || Shield;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10"></div>
        <div className="relative max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
            <span className="gradient-text">{settings.storeName}</span>
            <br />
            <span className="text-text">{t('home.subtitle')}</span>
          </h1>
          <p className="text-xl text-text-secondary mb-8 max-w-3xl mx-auto animate-fade-in">
            {t('home.description')}
          </p>
          
          {/* Real-time Stats */}
          <div className="flex justify-center items-center space-x-8 mb-8 animate-fade-in">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
              <span className="text-sm text-text-secondary">{settings.onlineUsers} usuários online</span>
            </div>
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-4 h-4 text-accent" />
              <span className="text-sm text-text-secondary">{settings.recentSales} vendas nas últimas 24h</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
            <Link to="/products" className="btn-primary">
              {t('home.viewProducts')}
            </Link>
            <Link to="/about" className="btn-neon">
              {t('home.learnMore')}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatsCounter 
              end={settings.totalSales} 
              suffix="+" 
              label="Vendas Realizadas" 
              icon={ShoppingCart}
            />
            <StatsCounter 
              end={settings.totalUsers} 
              suffix="+" 
              label="Clientes Ativos" 
              icon={Users}
            />
            <StatsCounter 
              end={settings.satisfaction} 
              suffix="%" 
              label="Satisfação" 
              icon={Award}
            />
            <StatsCounter 
              end={settings.uptime} 
              suffix="/7" 
              label="Suporte Online" 
              icon={Shield}
            />
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="produtos" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.featuredProducts')}</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Descubra nossa seleção premium de cheats e ferramentas para os jogos mais populares.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          {products.length > featuredProducts.length && (
            <div className="text-center mt-12">
              <Link to="/products" className="btn-secondary">
                Ver Todos os Produtos
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.whyChoose')}</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Somos líderes no mercado de produtos digitais para gamers, oferecendo qualidade e confiabilidade.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {settings.whyChooseItems.map((item) => {
              const IconComponent = getIconComponent(item.icon);
              return (
                <div key={item.id} className="card text-center group">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 group-hover:animate-glow">
                    <IconComponent className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-text-secondary">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('home.testimonials')}</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Milhares de gamers confiam em nossos produtos. Veja alguns depoimentos reais.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {settings.testimonials.map(testimonial => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('home.readyToDominate')}
          </h2>
          <p className="text-xl text-text-secondary mb-8">
            Junte-se a milhares de gamers que já escolheram a {settings.storeName}. 
            Comece sua jornada para a vitória hoje mesmo!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="btn-primary text-lg px-8 py-4">
              {t('home.viewProducts')}
            </Link>
            <Link to="/register" className="btn-neon text-lg px-8 py-4">
              Criar Conta Grátis
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;