import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'pt' | 'en' | 'es' | 'fr' | 'de';

interface TranslationContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  pt: {
    // Header
    'header.home': 'Início',
    'header.about': 'Sobre',
    'header.admin': 'Admin',
    'header.profile': 'Meu Perfil',
    'header.logout': 'Sair',
    'header.login': 'Entrar',
    'header.register': 'Cadastrar',
    
    // Home
    'home.title': 'GameStore',
    'home.subtitle': 'Domine Seus Jogos',
    'home.description': 'A maior loja de produtos digitais para gamers. Cheats premium, ferramentas avançadas e suporte profissional.',
    'home.viewProducts': 'Ver Produtos',
    'home.learnMore': 'Saiba Mais',
    'home.featuredProducts': 'Produtos em Destaque',
    'home.whyChoose': 'Por que Escolher a GameStore?',
    'home.testimonials': 'O que Nossos Clientes Dizem',
    'home.readyToDominate': 'Pronto para Dominar Seus Jogos?',
    
    // Products
    'product.addToCart': 'Adicionar ao Carrinho',
    'product.buyNow': 'Comprar Agora',
    'product.selectPlan': 'Selecione um plano primeiro!',
    'product.addedToCart': 'adicionado ao carrinho!',
    'product.reviews': 'Avaliações',
    'product.leaveReview': 'Deixe sua Avaliação',
    
    // Cart
    'cart.title': 'Carrinho de Compras',
    'cart.empty': 'Seu carrinho está vazio',
    'cart.checkout': 'Finalizar Compra',
    'cart.continueShopping': 'Continuar Comprando',
    
    // Common
    'common.loading': 'Carregando...',
    'common.save': 'Salvar',
    'common.cancel': 'Cancelar',
    'common.edit': 'Editar',
    'common.delete': 'Excluir',
    'common.confirm': 'Confirmar',
    'common.close': 'Fechar',
    
    // Support
    'support.title': 'Suporte ao Cliente',
    'support.description': 'Nossa equipe está aqui para ajudar você 24/7',
    'support.createTicket': 'Criar Ticket',
    'support.myTickets': 'Meus Tickets',
    'support.faq': 'Perguntas Frequentes',
    
    // Purchase History
    'history.title': 'Histórico de Compras',
    'history.empty': 'Você ainda não fez nenhuma compra',
    'history.date': 'Data',
    'history.product': 'Produto',
    'history.amount': 'Valor',
    'history.status': 'Status',
    
    // Reviews
    'reviews.title': 'Minhas Avaliações',
    'reviews.empty': 'Você ainda não fez nenhuma avaliação',
    'reviews.rating': 'Nota',
    'reviews.comment': 'Comentário',
    'reviews.date': 'Data'
  },
  en: {
    // Header
    'header.home': 'Home',
    'header.about': 'About',
    'header.admin': 'Admin',
    'header.profile': 'My Profile',
    'header.logout': 'Logout',
    'header.login': 'Login',
    'header.register': 'Register',
    
    // Home
    'home.title': 'GameStore',
    'home.subtitle': 'Master Your Games',
    'home.description': 'The largest digital products store for gamers. Premium cheats, advanced tools and professional support.',
    'home.viewProducts': 'View Products',
    'home.learnMore': 'Learn More',
    'home.featuredProducts': 'Featured Products',
    'home.whyChoose': 'Why Choose GameStore?',
    'home.testimonials': 'What Our Customers Say',
    'home.readyToDominate': 'Ready to Dominate Your Games?',
    
    // Products
    'product.addToCart': 'Add to Cart',
    'product.buyNow': 'Buy Now',
    'product.selectPlan': 'Select a plan first!',
    'product.addedToCart': 'added to cart!',
    'product.reviews': 'Reviews',
    'product.leaveReview': 'Leave Your Review',
    
    // Cart
    'cart.title': 'Shopping Cart',
    'cart.empty': 'Your cart is empty',
    'cart.checkout': 'Checkout',
    'cart.continueShopping': 'Continue Shopping',
    
    // Common
    'common.loading': 'Loading...',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.confirm': 'Confirm',
    'common.close': 'Close',
    
    // Support
    'support.title': 'Customer Support',
    'support.description': 'Our team is here to help you 24/7',
    'support.createTicket': 'Create Ticket',
    'support.myTickets': 'My Tickets',
    'support.faq': 'FAQ',
    
    // Purchase History
    'history.title': 'Purchase History',
    'history.empty': 'You haven\'t made any purchases yet',
    'history.date': 'Date',
    'history.product': 'Product',
    'history.amount': 'Amount',
    'history.status': 'Status',
    
    // Reviews
    'reviews.title': 'My Reviews',
    'reviews.empty': 'You haven\'t made any reviews yet',
    'reviews.rating': 'Rating',
    'reviews.comment': 'Comment',
    'reviews.date': 'Date'
  },
  es: {
    // Header
    'header.home': 'Inicio',
    'header.about': 'Acerca',
    'header.admin': 'Admin',
    'header.profile': 'Mi Perfil',
    'header.logout': 'Salir',
    'header.login': 'Iniciar Sesión',
    'header.register': 'Registrarse',
    
    // Home
    'home.title': 'GameStore',
    'home.subtitle': 'Domina Tus Juegos',
    'home.description': 'La tienda más grande de productos digitales para gamers. Cheats premium, herramientas avanzadas y soporte profesional.',
    'home.viewProducts': 'Ver Productos',
    'home.learnMore': 'Saber Más',
    'home.featuredProducts': 'Productos Destacados',
    'home.whyChoose': '¿Por qué Elegir GameStore?',
    'home.testimonials': 'Lo que Dicen Nuestros Clientes',
    'home.readyToDominate': '¿Listo para Dominar Tus Juegos?',
    
    // Products
    'product.addToCart': 'Añadir al Carrito',
    'product.buyNow': 'Comprar Ahora',
    'product.selectPlan': '¡Selecciona un plan primero!',
    'product.addedToCart': 'añadido al carrito!',
    'product.reviews': 'Reseñas',
    'product.leaveReview': 'Deja tu Reseña',
    
    // Cart
    'cart.title': 'Carrito de Compras',
    'cart.empty': 'Tu carrito está vacío',
    'cart.checkout': 'Finalizar Compra',
    'cart.continueShopping': 'Seguir Comprando',
    
    // Common
    'common.loading': 'Cargando...',
    'common.save': 'Guardar',
    'common.cancel': 'Cancelar',
    'common.edit': 'Editar',
    'common.delete': 'Eliminar',
    'common.confirm': 'Confirmar',
    'common.close': 'Cerrar',
    
    // Support
    'support.title': 'Soporte al Cliente',
    'support.description': 'Nuestro equipo está aquí para ayudarte 24/7',
    'support.createTicket': 'Crear Ticket',
    'support.myTickets': 'Mis Tickets',
    'support.faq': 'Preguntas Frecuentes',
    
    // Purchase History
    'history.title': 'Historial de Compras',
    'history.empty': 'Aún no has hecho ninguna compra',
    'history.date': 'Fecha',
    'history.product': 'Producto',
    'history.amount': 'Cantidad',
    'history.status': 'Estado',
    
    // Reviews
    'reviews.title': 'Mis Reseñas',
    'reviews.empty': 'Aún no has hecho ninguna reseña',
    'reviews.rating': 'Calificación',
    'reviews.comment': 'Comentario',
    'reviews.date': 'Fecha'
  },
  fr: {
    // Header
    'header.home': 'Accueil',
    'header.about': 'À Propos',
    'header.admin': 'Admin',
    'header.profile': 'Mon Profil',
    'header.logout': 'Déconnexion',
    'header.login': 'Connexion',
    'header.register': 'S\'inscrire',
    
    // Home
    'home.title': 'GameStore',
    'home.subtitle': 'Maîtrisez Vos Jeux',
    'home.description': 'Le plus grand magasin de produits numériques pour gamers. Cheats premium, outils avancés et support professionnel.',
    'home.viewProducts': 'Voir Produits',
    'home.learnMore': 'En Savoir Plus',
    'home.featuredProducts': 'Produits en Vedette',
    'home.whyChoose': 'Pourquoi Choisir GameStore?',
    'home.testimonials': 'Ce que Disent Nos Clients',
    'home.readyToDominate': 'Prêt à Dominer Vos Jeux?',
    
    // Products
    'product.addToCart': 'Ajouter au Panier',
    'product.buyNow': 'Acheter Maintenant',
    'product.selectPlan': 'Sélectionnez d\'abord un plan!',
    'product.addedToCart': 'ajouté au panier!',
    'product.reviews': 'Avis',
    'product.leaveReview': 'Laissez Votre Avis',
    
    // Cart
    'cart.title': 'Panier d\'Achat',
    'cart.empty': 'Votre panier est vide',
    'cart.checkout': 'Commander',
    'cart.continueShopping': 'Continuer les Achats',
    
    // Common
    'common.loading': 'Chargement...',
    'common.save': 'Sauvegarder',
    'common.cancel': 'Annuler',
    'common.edit': 'Modifier',
    'common.delete': 'Supprimer',
    'common.confirm': 'Confirmer',
    'common.close': 'Fermer',
    
    // Support
    'support.title': 'Support Client',
    'support.description': 'Notre équipe est là pour vous aider 24/7',
    'support.createTicket': 'Créer un Ticket',
    'support.myTickets': 'Mes Tickets',
    'support.faq': 'FAQ',
    
    // Purchase History
    'history.title': 'Historique d\'Achat',
    'history.empty': 'Vous n\'avez encore fait aucun achat',
    'history.date': 'Date',
    'history.product': 'Produit',
    'history.amount': 'Montant',
    'history.status': 'Statut',
    
    // Reviews
    'reviews.title': 'Mes Avis',
    'reviews.empty': 'Vous n\'avez encore fait aucun avis',
    'reviews.rating': 'Note',
    'reviews.comment': 'Commentaire',
    'reviews.date': 'Date'
  },
  de: {
    // Header
    'header.home': 'Startseite',
    'header.about': 'Über Uns',
    'header.admin': 'Admin',
    'header.profile': 'Mein Profil',
    'header.logout': 'Abmelden',
    'header.login': 'Anmelden',
    'header.register': 'Registrieren',
    
    // Home
    'home.title': 'GameStore',
    'home.subtitle': 'Beherrsche Deine Spiele',
    'home.description': 'Der größte Shop für digitale Produkte für Gamer. Premium-Cheats, erweiterte Tools und professioneller Support.',
    'home.viewProducts': 'Produkte Ansehen',
    'home.learnMore': 'Mehr Erfahren',
    'home.featuredProducts': 'Empfohlene Produkte',
    'home.whyChoose': 'Warum GameStore Wählen?',
    'home.testimonials': 'Was Unsere Kunden Sagen',
    'home.readyToDominate': 'Bereit, Deine Spiele zu Beherrschen?',
    
    // Products
    'product.addToCart': 'In den Warenkorb',
    'product.buyNow': 'Jetzt Kaufen',
    'product.selectPlan': 'Wählen Sie zuerst einen Plan!',
    'product.addedToCart': 'zum Warenkorb hinzugefügt!',
    'product.reviews': 'Bewertungen',
    'product.leaveReview': 'Ihre Bewertung Hinterlassen',
    
    // Cart
    'cart.title': 'Warenkorb',
    'cart.empty': 'Ihr Warenkorb ist leer',
    'cart.checkout': 'Zur Kasse',
    'cart.continueShopping': 'Weiter Einkaufen',
    
    // Common
    'common.loading': 'Laden...',
    'common.save': 'Speichern',
    'common.cancel': 'Abbrechen',
    'common.edit': 'Bearbeiten',
    'common.delete': 'Löschen',
    'common.confirm': 'Bestätigen',
    'common.close': 'Schließen',
    
    // Support
    'support.title': 'Kundensupport',
    'support.description': 'Unser Team ist 24/7 für Sie da',
    'support.createTicket': 'Ticket Erstellen',
    'support.myTickets': 'Meine Tickets',
    'support.faq': 'FAQ',
    
    // Purchase History
    'history.title': 'Kaufhistorie',
    'history.empty': 'Sie haben noch keine Käufe getätigt',
    'history.date': 'Datum',
    'history.product': 'Produkt',
    'history.amount': 'Betrag',
    'history.status': 'Status',
    
    // Reviews
    'reviews.title': 'Meine Bewertungen',
    'reviews.empty': 'Sie haben noch keine Bewertungen abgegeben',
    'reviews.rating': 'Bewertung',
    'reviews.comment': 'Kommentar',
    'reviews.date': 'Datum'
  }
};

const TranslationContext = createContext<TranslationContextType | undefined>(undefined);

export const useTranslation = () => {
  const context = useContext(TranslationContext);
  if (!context) {
    throw new Error('useTranslation must be used within a TranslationProvider');
  }
  return context;
};

export const TranslationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'pt';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <TranslationContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </TranslationContext.Provider>
  );
};