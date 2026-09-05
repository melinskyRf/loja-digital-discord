import React from 'react';
import { useStore } from '../contexts/StoreContext';
import { Shield, Zap, Users, Award, MessageCircle, Send, Instagram } from 'lucide-react';

const About = () => {
  const { settings } = useStore();

  const stats = [
    { number: `${settings.totalSales}+`, label: 'Produtos Vendidos' },
    { number: `${settings.totalUsers}+`, label: 'Clientes Satisfeitos' },
    { number: `${settings.uptime}%`, label: 'Uptime' },
    { number: '24/7', label: 'Suporte' }
  ];

  const getIconComponent = (iconName: string) => {
    const icons: Record<string, any> = {
      Shield, Zap, Users, Award, MessageCircle, Send, Instagram
    };
    return icons[iconName] || Shield;
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Sobre a <span className="gradient-text">GameStore</span>
          </h1>
          <p className="text-xl text-text-secondary leading-relaxed">
            Somos a principal plataforma de produtos digitais para gamers no Brasil. 
            Nossa missão é fornecer ferramentas premium que elevem sua experiência de jogo 
            para o próximo nível, sempre com segurança e confiabilidade.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-text-secondary">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Nossa História</h2>
          </div>
          
          <div className="prose prose-lg max-w-none text-text-secondary">
            <p className="text-xl leading-relaxed mb-6">
              A GameStore nasceu em 2020 da paixão de um grupo de gamers que enfrentavam 
              as mesmas dificuldades que você: encontrar ferramentas confiáveis e seguras 
              para melhorar a experiência de jogo.
            </p>
            
            <p className="text-lg leading-relaxed mb-6">
              Cansados de produtos de baixa qualidade e suporte inexistente, decidimos 
              criar nossa própria plataforma. Começamos pequenos, com apenas alguns produtos, 
              mas sempre com o compromisso de oferecer apenas o melhor.
            </p>
            
            <p className="text-lg leading-relaxed">
              Hoje, somos a plataforma de confiança de milhares de gamers em todo o Brasil. 
              Nossa equipe trabalha 24/7 para garantir que você tenha acesso aos melhores 
              produtos, com a segurança e suporte que você merece.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Por que Escolher a GameStore?</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Não somos apenas mais uma loja. Somos uma comunidade de gamers 
              criada por gamers, focada em qualidade e confiabilidade.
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
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-text-secondary">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nossa Equipe</h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Conheça as pessoas por trás da GameStore. Uma equipe apaixonada 
              por jogos e dedicada ao seu sucesso.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {settings.teamMembers.map((member) => (
              <div key={member.id} className="card text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-text-secondary text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Entre em Contato</h2>
          <p className="text-text-secondary text-lg mb-8">
            Tem alguma dúvida ou sugestão? Nossa equipe está sempre disponível 
            para ajudar você através dos nossos canais oficiais.
          </p>
          
          <div className="flex justify-center space-x-6">
            {settings.contactMethods.map((contact) => {
              const IconComponent = getIconComponent(contact.icon);
              return (
                <a
                  key={contact.id}
                  href={contact.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card hover:border-primary/50 transition-all duration-200 group"
                >
                  <IconComponent className="w-8 h-8 text-primary mx-auto mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-medium">{contact.name}</span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;